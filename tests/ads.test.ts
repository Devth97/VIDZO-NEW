// Ad studio renders through the real quote -> job -> attempt -> ledger path (PGlite, in memory).
// The last test renders a real MP4 in the Python media worker; it runs only when VIDZO_TEST_HYPERFRAMES points to a
// HyperFrames CLI (and python, ffmpeg and ffprobe are on PATH), because it starts headless Chrome.
import { spawn, type ChildProcess } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:net';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

process.env.VIDZO_MODE = 'local';
process.env.VIDZO_POLL_MS = '0';

const { createPgliteDb, setTestDb } = await import('@/lib/server/db');
const { memoryStorage, setTestStorage } = await import('@/lib/server/storage');
const { setTestProviders } = await import('@/lib/server/providers');
const { simulatedProvider } = await import('@/lib/server/providers/simulated');
const { workerProvider } = await import('@/lib/server/providers/worker');
const { ensureWorkspace } = await import('@/lib/server/auth');
const repo = await import('@/lib/server/repo');
const jobs = await import('@/lib/server/jobs');
const ads = await import('@/lib/server/ads');
const payments = await import('@/lib/server/payments');
const { draftAd, sampleKit, NO_LOGO } = await import('@/lib/brand-kit');

type Db = Awaited<ReturnType<typeof createPgliteDb>>;
type Ctx = Awaited<ReturnType<typeof ensureWorkspace>>;
let db: Db; const storage = memoryStorage();
const webp = new Uint8Array(readFileSync('services/media-worker/templates/offer-drop/assets/product.webp'));

async function user(email: string, funded = true): Promise<Ctx> {
  const [u] = await db.query<{ id: string; email: string }>('insert into auth.users(email) values ($1) returning id, email', [email]);
  const ctx = await db.tx(q => ensureWorkspace(q, u));
  if (funded) { const o = await payments.createOrder(db, ctx, 'starter'); await payments.simulateWebhook(ctx, o.orderId, 'captured'); }
  return ctx;
}
/** Stands in for the brand's CDN: one good image, one SVG logo the worker cannot use. */
const brandCdn = (async (input: string | URL | Request) => {
  const u = String(input instanceof Request ? input.url : input);
  if (u.endsWith('/bottle.webp')) return new Response(webp, { headers: { 'content-type': 'image/webp' } });
  if (u.endsWith('/logo.svg')) return new Response('<svg xmlns="http://www.w3.org/2000/svg"/>', { headers: { 'content-type': 'image/svg+xml' } });
  return new Response('nope', { status: 404 });
}) as typeof fetch;
function adsFor(product = 'https://cdn.sundrop.in/bottle.webp', logo = 'https://cdn.sundrop.in/logo.svg') {
  const kit = sampleKit(), p = { ...kit.products[0], image: product };
  return ['product-reveal', 'creator-hook'].map(t => ({ template: t, variables: { ...draftAd(t as 'product-reveal', { ...kit, logo }, p) } }));
}
async function settle(jobId: string, rounds = 40) {
  for (let i = 0; i < rounds; i++) {
    await jobs.advanceJob(jobId, { allowLong: true });
    const [j] = await db.query<{ status: string }>('select status from public.jobs where id = $1', [jobId]);
    if (!['queued', 'submitted', 'running'].includes(j.status)) return j.status;
    await new Promise(r => setTimeout(r, 50));
  }
  return 'timeout';
}

beforeAll(async () => { db = await createPgliteDb(); setTestDb(db); setTestStorage(storage); });
afterAll(async () => { setTestDb(undefined); setTestStorage(undefined); setTestProviders(undefined); await db.close?.(); });
beforeEach(() => setTestProviders({ assembly: simulatedProvider({ delayMs: 0 }) }));

describe('Ad studio renders', () => {
  it('quotes upfront, stores the brand images, reserves credits and settles one ad per attempt', async () => {
    const ctx = await user('ads@example.test');
    const quote = await ads.createAdQuote(ctx, { brandName: 'Sundrop', ads: adsFor() }, brandCdn);
    expect(quote).toMatchObject({ credits: 8, perAd: 4, seconds: 30, illustrative: true });
    expect(quote.notes.join(' ')).toMatch(/logo was left out/);
    const [{ tasks }] = await db.query<{ tasks: { ad: { variables: Record<string, string>; images: Record<string, string> } }[] }>('select tasks from public.quotes where id = $1', [quote.id]);
    expect(tasks[0].ad.variables.logo).toBe(NO_LOGO);
    expect(Object.keys(tasks[1].ad.images)).toEqual(['product']);
    expect(tasks[1].ad.variables.presenter).toMatch(/^assets\/creator-\d\.webp$/);
    expect(tasks[1].ad.variables).not.toHaveProperty('oldPrice'); // creator-hook does not declare it

    const job = await ads.createAdJob(ctx, { quoteId: quote.id, idempotencyKey: 'ads-render-1' });
    expect((await repo.loadWallet(db, ctx.workspaceId)).held).toBe(8);
    expect(await ads.createAdJob(ctx, { quoteId: quote.id, idempotencyKey: 'ads-render-1' })).toMatchObject({ id: job.id, duplicate: true });
    expect(await settle(job.id)).toBe('succeeded');
    const view = await jobs.jobView(db, ctx.workspaceId, job.id);
    expect(view).toMatchObject({ kind: 'ad', creditsSettled: 8, stage: 'Complete' });
    expect(view.tasks.every(t => t.outputAssetId)).toBe(true);
    const w = await repo.loadWallet(db, ctx.workspaceId);
    expect([w.held, w.spent]).toEqual([0, 8]);
    // The brand's Ad studio project still loads with its 'ad' outputs.
    const p = (await repo.listProjects(db, ctx)).find(x => x.name === 'Ad studio · Sundrop')!;
    expect(p.assets.filter(a => a.kind === 'ad')).toHaveLength(2);
    expect(p.assets.find(a => a.kind === 'ad')?.placeholder).toBe(true); // simulated: a labelled manifest, not an MP4
  });

  it('refuses bad input before holding credits', async () => {
    const ctx = await user('ads-bad@example.test');
    await expect(ads.createAdQuote(ctx, { brandName: 'Sundrop', ads: adsFor('https://cdn.sundrop.in/missing.webp') }, brandCdn)).rejects.toThrow(/product picture answered 404/);
    await expect(ads.createAdQuote(ctx, { brandName: 'Sundrop', ads: adsFor('http://127.0.0.1/x.webp') }, brandCdn)).rejects.toThrow(/https image|public https/);
    const long = adsFor(); long[0].variables.hook = 'x'.repeat(49);
    await expect(ads.createAdQuote(ctx, { brandName: 'Sundrop', ads: long }, brandCdn)).rejects.toThrow(/longer than 48/);
    const unfunded = await user('ads-broke@example.test', false);
    const q = await ads.createAdQuote(unfunded, { brandName: 'Sundrop', ads: adsFor() }, brandCdn);
    await expect(ads.createAdJob(unfunded, { quoteId: q.id, idempotencyKey: 'ads-broke-1' })).rejects.toThrow();
    await db.query("update public.quotes set expires_at = now() - interval '1 minute' where id = $1", [q.id]);
    await expect(ads.createAdJob(unfunded, { quoteId: q.id, idempotencyKey: 'ads-broke-2' })).rejects.toThrow(/expired/);
    expect((await repo.loadWallet(db, unfunded.workspaceId)).held).toBe(0);
  });
});

const hyperframes = process.env.VIDZO_TEST_HYPERFRAMES;
describe.skipIf(!hyperframes)('Ad studio renders in the real media worker', () => {
  let worker: ChildProcess | undefined;
  afterAll(() => { worker?.kill(); });
  it('renders a verified 1080x1920 MP4 and settles the credits', async () => {
    const port = await new Promise<number>(r => { const s = createServer().listen(0, () => { const p = (s.address() as { port: number }).port; s.close(() => r(p)); }); });
    const token = 'w'.repeat(40);
    worker = spawn('python', ['-I', 'services/media-worker/worker.py'], { env: { ...process.env, PORT: String(port), MEDIA_WORKER_TOKEN: token, MEDIA_WORKER_INPUT_HOSTS: 'storage.invalid', MEDIA_WORKER_DATA: `.data/worker-test-${port}`, MEDIA_WORKER_FONT: 'services/media-worker/templates/_shared/ArchivoBlack-Regular.ttf', MEDIA_WORKER_HYPERFRAMES: hyperframes! }, stdio: 'inherit' });
    for (let i = 0; i < 50; i++) { try { if ((await fetch(`http://127.0.0.1:${port}/health`)).ok) break; } catch { /* starting */ } await new Promise(r => setTimeout(r, 200)); }
    setTestProviders({ assembly: workerProvider({ url: `http://127.0.0.1:${port}`, token, sync: true }) });
    const ctx = await user('ads-real@example.test');
    const quote = await ads.createAdQuote(ctx, { brandName: 'Sundrop', ads: adsFor().slice(0, 1) }, brandCdn);
    const job = await ads.createAdJob(ctx, { quoteId: quote.id, idempotencyKey: 'ads-real-1' });
    expect(await settle(job.id, 600)).toBe('succeeded');
    const view = await jobs.jobView(db, ctx.workspaceId, job.id);
    const [asset] = await db.query<{ mime: string; placeholder: boolean; meta: { seconds: number; assembly: { output: { width: number; height: number; fps: string } } }; object_key: string }>('select * from public.assets where id = $1', [view.tasks[0].outputAssetId]);
    expect(asset).toMatchObject({ mime: 'video/mp4', placeholder: false });
    expect(asset.meta.seconds).toBeCloseTo(15, 0);
    expect(asset.meta.assembly.output).toMatchObject({ width: 1080, height: 1920, fps: '30/1' });
    expect((await repo.loadWallet(db, ctx.workspaceId)).spent).toBe(4);
  }, 600_000);
});
