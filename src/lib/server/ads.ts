import 'server-only';
import { z } from 'zod';
import { AD_COLORS, adImageFields, adTemplates, NO_LOGO, type TemplateId } from '@/lib/brand-kit';
import { retryPolicy } from '@/lib/domain/pricing';
import type { QuoteTask } from '@/lib/domain/schema';
import type { Ctx } from './auth';
import { assertPublicUrl } from './brand-fetch';
import { getDb, type Queryable } from './db';
import { HttpError } from './errors';
import { assertCapacity, requirePricing } from './jobs';
import { sniffImage } from './media';
import { providerFor } from './providers';
import type { ProviderTask } from './providers/types';
import { createProject, reserveCredits } from './repo';
import { getStorage } from './storage';

/**
 * Ad studio HD renders. A quote fixes everything that will be rendered: the template, every variable and the
 * brand's images, which are fetched from the brand's public site, checked and stored here before the price is
 * shown. Approving the quote reserves credits and queues one job whose attempts render one ad each, through the
 * same runner, retry and settlement path as every other job.
 */
export const AD_SECONDS = 15;
const MAX_IMAGE_BYTES = 8_000_000, MAX_IMAGE_PIXELS = 4096, FETCH_TIMEOUT_MS = 10_000;
const LOCAL_ASSET = /^assets\/[A-Za-z0-9_-]{1,60}\.(webp|png|jpg|jpeg|svg)$/;
const HEX = /^#[0-9a-f]{6}$/i;

const templateIds = adTemplates.map(t => t.id) as [TemplateId, ...TemplateId[]];
export const adQuoteInput = z.object({
  brandName: z.string().trim().min(1).max(60),
  ads: z.array(z.object({ template: z.enum(templateIds), variables: z.record(z.string().regex(/^[A-Za-z0-9]{1,30}$/), z.string().max(2048)) })).min(1).max(4),
});
export const adJobInput = z.object({ quoteId: z.uuid(), idempotencyKey: z.string().min(8).max(100) });

type AdSpec = { template: TemplateId; variables: Record<string, string>; images: Record<string, string> };
type AdQuoteTask = QuoteTask & { ad: AdSpec };
export type AdQuote = { id: string; credits: number; perAd: number; seconds: number; illustrative: boolean; expiresAt: number; notes: string[]; ads: { template: TemplateId; name: string }[] };

/** Keeps only the variables the template declares, checking lengths and colours here so a bad value fails before any credits are held. */
function cleanVariables(template: TemplateId, raw: Record<string, string>) {
  const t = adTemplates.find(x => x.id === template)!;
  const text: Record<string, string> = {}, images: Record<string, string> = {};
  for (const f of t.fields) {
    const v = (raw[f.id] ?? '').replace(/[\u0000-\u001f]/g, ' ').trim();
    if (!v && !f.optional) throw new HttpError(422, `${t.name}: ${f.label} is empty.`, 'rejected');
    if (v.length > f.max) throw new HttpError(422, `${t.name}: ${f.label} is longer than ${f.max} characters.`, 'rejected');
    text[f.id] = v;
  }
  for (const c of AD_COLORS) {
    if (raw[c] === undefined) continue;
    if (!HEX.test(raw[c])) throw new HttpError(422, `${t.name}: ${c} must be a #RRGGBB colour.`, 'rejected');
    text[c] = raw[c].toLowerCase();
  }
  for (const f of adImageFields(template)) {
    const v = (raw[f] ?? '').trim();
    if (!v) continue;
    if (!LOCAL_ASSET.test(v) && !/^https:\/\//i.test(v)) throw new HttpError(422, `${t.name}: the ${f} picture must be an https image address.`, 'rejected');
    images[f] = v;
  }
  return { text, images };
}

type Fetched = { bytes: Uint8Array; mime: 'image/png' | 'image/jpeg' | 'image/webp'; width: number; height: number };

/** Downloads one public image: https only, public hosts only (re-checked on every redirect), size and format capped. */
export async function fetchImage(raw: string, fetchImpl: typeof fetch = fetch, hops = 3): Promise<Fetched> {
  const url = assertPublicUrl(raw);
  const res = await fetchImpl(url, { redirect: 'manual', headers: { accept: 'image/webp,image/png,image/jpeg', 'user-agent': 'VidzoBrandKit/1.0 (+https://vidzo.tech)' }, signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
  if (res.status >= 300 && res.status < 400) {
    const next = res.headers.get('location');
    if (!next || hops <= 0) throw new Error('too many redirects');
    return fetchImage(new URL(next, url).toString(), fetchImpl, hops - 1);
  }
  if (!res.ok || !res.body) throw new Error(`answered ${res.status}`);
  if (Number(res.headers.get('content-length') ?? 0) > MAX_IMAGE_BYTES) throw new Error('too large');
  const reader = res.body.getReader(); const chunks: Uint8Array[] = []; let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > MAX_IMAGE_BYTES) { await reader.cancel(); throw new Error('too large'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total); let o = 0; for (const c of chunks) { bytes.set(c, o); o += c.length; }
  const img = sniffImage(bytes.subarray(0, 65_536));
  if (!img || !['image/png', 'image/jpeg', 'image/webp'].includes(img.mime)) throw new Error('not a PNG, JPEG or WebP image');
  if (img.width < 32 || img.height < 32 || Math.max(img.width, img.height) > MAX_IMAGE_PIXELS) throw new Error('image size out of range');
  return { bytes, mime: img.mime as Fetched['mime'], width: img.width, height: img.height };
}

/** One project per brand holds its Ad studio renders, so they sit in the normal workspace, ledger and storage scope. */
async function adProject(q: Queryable, ctx: Ctx, brandName: string): Promise<string> {
  const name = `Ad studio · ${brandName}`.slice(0, 100);
  const [row] = await q.query<{ id: string }>("select id from public.projects where workspace_id = $1 and deleted_at is null and doc->>'name' = $2 order by created_at limit 1", [ctx.workspaceId, name]);
  return row?.id ?? (await createProject(q, ctx, name)).id;
}

async function sha256(text: string) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function createAdQuote(ctx: Ctx, raw: unknown, fetchImpl: typeof fetch = fetch): Promise<AdQuote> {
  const input = adQuoteInput.parse(raw);
  const pr = requirePricing();
  if (!pr.motionAd) throw new HttpError(503, 'Ad studio pricing has not been set yet, so HD renders are unavailable.', 'not_configured');
  providerFor('ad'); // fails early (demo mode, no worker) before anything is fetched or stored
  const ads = input.ads.map(a => ({ template: a.template, ...cleanVariables(a.template, a.variables) }));

  // Fetch each distinct remote image once, outside any transaction.
  const notes: string[] = [];
  const remote = [...new Set(ads.flatMap(a => Object.values(a.images).filter(v => /^https:/i.test(v))))];
  if (remote.length > 8) throw new HttpError(422, 'Use at most 8 different pictures per render.', 'rejected');
  const fetched = new Map<string, Fetched | string>();
  await Promise.all(remote.map(async u => {
    try { fetched.set(u, await fetchImage(u, fetchImpl)); } catch (e) { fetched.set(u, e instanceof HttpError ? 'not a public https address' : e instanceof Error ? e.message : 'could not be downloaded'); }
  }));
  for (const a of ads) for (const [field, v] of Object.entries(a.images)) {
    const got = fetched.get(v);
    if (typeof got !== 'string') continue;
    const name = adTemplates.find(t => t.id === a.template)!.name;
    if (field === 'logo') { a.images.logo = NO_LOGO; notes.push(`${name}: the logo was left out (${got}). Use a PNG, JPEG or WebP logo to include it.`); }
    else throw new HttpError(422, `${name}: the ${field} picture ${got}. Use a public PNG, JPEG or WebP image.`, 'rejected');
  }

  const db = await getDb();
  return db.tx(async q => {
    const projectId = await adProject(q, ctx, input.brandName);
    const storage = await getStorage();
    const assetIds = new Map<string, string>();
    for (const [u, f] of fetched) {
      if (typeof f === 'string' || ![...ads].some(a => Object.values(a.images).includes(u))) continue;
      const id = crypto.randomUUID(), key = `${ctx.workspaceId}/${projectId}/${id}`;
      const isLogo = ads.some(a => a.images.logo === u);
      await storage.write(key, f.bytes, f.mime);
      await q.query("insert into public.assets(id, workspace_id, project_id, kind, name, mime, bytes, object_key, status, placeholder, meta, verified_at) values ($1,$2,$3,$4,$5,$6,$7,$8,'verified',false,$9, now())",
        [id, ctx.workspaceId, projectId, isLogo ? 'logo' : 'product', (new URL(u).pathname.split('/').pop() || 'image').slice(0, 120), f.mime, f.bytes.length, key, { width: f.width, height: f.height, source: u.slice(0, 500) }]);
      assetIds.set(u, id);
    }
    const tasks: AdQuoteTask[] = await Promise.all(ads.map(async (a, i) => {
      const variables = { ...a.text }, images: Record<string, string> = {};
      for (const [field, v] of Object.entries(a.images)) {
        if (assetIds.has(v)) images[field] = assetIds.get(v)!;
        else variables[field] = v; // one of the template's own pictures
      }
      const ad = { template: a.template, variables, images };
      return { taskId: `ad-${i}`, kind: 'ad' as const, credits: pr.motionAd!, seconds: AD_SECONDS, depHash: await sha256(JSON.stringify(ad)), ad };
    }));
    const id = crypto.randomUUID();
    const credits = tasks.length * pr.motionAd!;
    const expiresAt = Date.now() + pr.quoteTtlMinutes * 60_000;
    await q.query('insert into public.quotes(id, workspace_id, project_id, user_id, tier, scope, target_id, credits, seconds, fingerprint, pricing_version, tasks, model, native_resolution, retry_policy, illustrative, expires_at) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)',
      [id, ctx.workspaceId, projectId, ctx.userId, 'professional', 'ad', null, credits, tasks.length * AD_SECONDS, await sha256(JSON.stringify(tasks)), pr.version, JSON.stringify(tasks), 'VIDZO motion templates (HyperFrames)', '1080×1920 · 30 fps', retryPolicy, pr.illustrative, new Date(expiresAt)]);
    return { id, credits, perAd: pr.motionAd!, seconds: tasks.length * AD_SECONDS, illustrative: pr.illustrative, expiresAt, notes, ads: tasks.map(t => ({ template: t.ad.template, name: adTemplates.find(x => x.id === t.ad.template)!.name })) };
  });
}

/** Approving a quote: re-checked, capacity-limited, credits reserved atomically, one attempt per ad. */
export async function createAdJob(ctx: Ctx, raw: unknown): Promise<{ id: string; status: string; duplicate: boolean }> {
  const input = adJobInput.parse(raw);
  const db = await getDb();
  return db.tx(async q => {
    const [existing] = await q.query<{ id: string; status: string }>('select id, status from public.jobs where workspace_id = $1 and idempotency_key = $2', [ctx.workspaceId, input.idempotencyKey]);
    if (existing) return { ...existing, duplicate: true };
    const [row] = await q.query<{ id: string; project_id: string; user_id: string; scope: string; credits: number; tasks: AdQuoteTask[]; pricing_version: string; expires_at: Date; consumed_at: Date | null }>('select * from public.quotes where id = $1 and workspace_id = $2 for update', [input.quoteId, ctx.workspaceId]);
    if (!row || row.user_id !== ctx.userId || row.scope !== 'ad') throw new HttpError(404, 'Quote not found.', 'not_found');
    if (row.consumed_at) {
      const [j] = await q.query<{ id: string; status: string }>('select id, status from public.jobs where quote_id = $1', [row.id]);
      if (j) return { ...j, duplicate: true };
      throw new HttpError(409, 'This quote was already used.', 'consumed');
    }
    if (new Date(row.expires_at).getTime() < Date.now()) throw new HttpError(409, 'This quote expired. Request a new one; nothing was charged.', 'expired');
    if (requirePricing().version !== row.pricing_version) throw new HttpError(409, 'Pricing changed since this quote. Request a new one.', 'changed');
    const tasks = row.tasks.map(t => ({ ...t, provider: { taskId: t.taskId, kind: 'ad', tier: 'professional', seconds: t.seconds, label: adTemplates.find(x => x.id === t.ad.template)?.name ?? 'Ad', prompt: '', inputAssetIds: Object.values(t.ad.images), ad: t.ad } satisfies ProviderTask }));
    const provider = providerFor('ad');
    await assertCapacity(q, ctx, row.credits, [provider.name]);
    const id = crypto.randomUUID();
    await q.query("insert into public.jobs(id, workspace_id, project_id, user_id, quote_id, idempotency_key, kind, status, stage, credits_reserved, input) values ($1,$2,$3,$4,$5,$6,'ad','queued','Queued',$7,$8)",
      [id, ctx.workspaceId, row.project_id, ctx.userId, row.id, input.idempotencyKey, row.credits, JSON.stringify({ tier: 'professional', scope: 'ad', tasks })]);
    if (row.credits > 0) await reserveCredits(q, ctx.workspaceId, 'job:' + id, row.credits, id);
    await q.query('update public.quotes set consumed_at = now() where id = $1', [row.id]);
    for (const t of tasks) {
      await q.query("insert into public.attempts(job_id, workspace_id, task_id, kind, provider, endpoint, idempotency_key, status) values ($1,$2,$3,'ad',$4,$5,$6,'pending')",
        [id, ctx.workspaceId, t.taskId, provider.name, provider.endpoint(t.provider), `${id}:${t.taskId}`]);
    }
    return { id, status: 'queued', duplicate: false };
  });
}
