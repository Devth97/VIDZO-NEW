'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, Clapperboard, Download, LoaderCircle, RotateCcw, X } from 'lucide-react';
import { useWorkspace } from '@/components/workspace-provider';
import { ErrorMessage } from '@/components/ui';
import { adTemplates, MOTION_AD_CREDITS, NO_LOGO, SAMPLE_LOGO, SAMPLE_PRODUCT, type AdVariables, type TemplateId } from '@/lib/brand-kit';
import type { JobView } from '@/lib/domain/schema';

type AdQuote = { id: string; credits: number; perAd: number; seconds: number; illustrative: boolean; expiresAt: number; notes: string[]; ads: { template: TemplateId; name: string }[] };
const active = (s?: string) => s === 'queued' || s === 'submitted' || s === 'running';
const nameOf = (t: string) => adTemplates.find(x => x.id === t)?.name ?? 'Ad';

async function call<T>(url: string, body?: unknown): Promise<T> {
  const r = await fetch(url, body === undefined ? { cache: 'no-store' } : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data?.error?.message ?? data?.message ?? 'Something went wrong. Nothing was charged.');
  return data as T;
}

/** What an HD render uses. A real brand never gets the sample logo or the sample product photo. */
function renderVariables(t: TemplateId, v: AdVariables, isSample: boolean): AdVariables {
  // Showcase campaign pictures live only with the web previews; the renderer has each template's own samples.
  if (isSample) return { ...v, product: v.product?.startsWith('assets/showcase-') ? SAMPLE_PRODUCT : v.product, logo: v.logo?.startsWith('assets/showcase-') ? SAMPLE_LOGO : v.logo };
  if (v.product === SAMPLE_PRODUCT) throw new Error(`${nameOf(t)}: add a product photo (https image) above. HD renders don’t use the sample photo for your brand.`);
  return v.logo === SAMPLE_LOGO ? { ...v, logo: NO_LOGO } : v;
}

/**
 * Upfront quote → approve → render. Credits are held when you approve and charged only for ads that render;
 * failed renders release theirs. Progress comes from the job record, which the background runner advances.
 */
export function AdRender({ picked, drafts, brandName, isSample }: { picked: TemplateId[]; drafts: Record<TemplateId, AdVariables>; brandName: string; isSample: boolean }) {
  const { demo, wallet, pricing, refresh } = useWorkspace();
  const [quote, setQuote] = useState<AdQuote | null>(null), [job, setJob] = useState<JobView | null>(null);
  const [busy, setBusy] = useState(false), [error, setError] = useState(''), [names, setNames] = useState<string[]>([]);
  const perAd = pricing?.motionAd ?? MOTION_AD_CREDITS;
  const total = picked.length * perAd;

  useEffect(() => {
    if (!job || !active(job.status)) return;
    const t = setTimeout(() => { call<JobView>(`/api/jobs/${job.id}`).then(j => { setJob(j); if (!active(j.status)) void refresh(); }).catch(() => setJob({ ...job })); }, 2500);
    return () => clearTimeout(t);
  }, [job, refresh]);

  async function getQuote() {
    setError(''); setBusy(true);
    try {
      const ads = picked.map(t => ({ template: t, variables: renderVariables(t, drafts[t], isSample) }));
      setQuote(await call<AdQuote>('/api/ads/quote', { brandName: brandName.trim() || 'Your brand', ads }));
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }
  async function approve() {
    if (!quote) return;
    setError(''); setBusy(true);
    try {
      const { id } = await call<{ id: string }>('/api/ads/render', { quoteId: quote.id, idempotencyKey: 'ads-' + crypto.randomUUID() });
      setNames(quote.ads.map(a => a.name));
      setJob(await call<JobView>(`/api/jobs/${id}`)); setQuote(null); void refresh();
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }
  async function download(assetId: string) {
    try { const { url } = await call<{ url: string }>(`/api/assets/${assetId}?download=1`); window.location.assign(url); } catch (e) { setError((e as Error).message); }
  }
  const reset = () => { setJob(null); setQuote(null); setError(''); };

  if (demo) return <div className="studio-bottom">
    <div><strong className="block text-sm">{picked.length} ad{picked.length === 1 ? '' : 's'} selected · {total} credits</strong>
      <small className="text-xs text-[var(--muted)]">Explore mode runs previews only. Sign in to render HD MP4s.</small></div>
    <button className="button primary" disabled><Clapperboard size={16}/>Render HD MP4s</button>
  </div>;

  if (job) {
    const done = job.tasks.filter(t => t.status === 'succeeded').length;
    return <section className="studio-bottom !items-start" aria-live="polite">
      <div className="min-w-0 flex-1">
        <strong className="block text-sm">{active(job.status) ? <><LoaderCircle size={14} className="mr-1 inline animate-spin"/>{job.stage}</> : job.status === 'failed' ? 'Rendering failed' : `${done} of ${job.tasks.length} ads ready`}</strong>
        <small className="text-xs text-[var(--muted)]">{active(job.status) ? `${job.creditsReserved} credits held. Each ad takes about a minute; you can keep editing meanwhile.` : `${job.creditsSettled} credits charged${job.creditsReserved > job.creditsSettled ? `, ${job.creditsReserved - job.creditsSettled} released` : ''}.`}</small>
        <ul className="mt-3 grid gap-2">{job.tasks.map((t, i) => <li key={t.taskId} className="flex flex-wrap items-center gap-2 text-sm">
          {t.status === 'succeeded' ? <Check size={14}/> : t.status === 'failed' ? <X size={14}/> : <LoaderCircle size={14} className="animate-spin"/>}
          <span className="font-semibold">{names[i] ?? `Ad ${i + 1}`}</span>
          {t.status === 'succeeded' && t.outputAssetId && <button type="button" className="text-button !min-h-8 text-xs" onClick={() => download(t.outputAssetId!)}><Download size={14}/>Download</button>}
          {t.status === 'failed' && <span className="text-xs text-[var(--muted)]">{t.error}</span>}
        </li>)}</ul>
        <ErrorMessage message={error}/>
      </div>
      {!active(job.status) && <button type="button" className="button secondary" onClick={reset}><RotateCcw size={16}/>Render again</button>}
    </section>;
  }

  if (quote) {
    const short = wallet.available < quote.credits;
    return <section className="studio-bottom !items-start" aria-live="polite">
      <div className="min-w-0 flex-1">
        <strong className="block text-sm">Quote: {quote.ads.length} HD ad{quote.ads.length === 1 ? '' : 's'} × {quote.perAd} credits = {quote.credits} credits</strong>
        <small className="block text-xs text-[var(--muted)]">{quote.ads.map(a => a.name).join(', ')} · 1080×1920, 30 fps, 15 s each{quote.illustrative ? ' · illustrative pricing until launch' : ''}. Credits are held when you approve and charged only for ads that render.</small>
        {quote.notes.map(n => <small key={n} className="mt-1 block text-xs">{n}</small>)}
        {short && <small className="mt-1 block text-xs">You have {wallet.available} credits. <Link href="/wallet" className="underline">Add credits</Link> to approve.</small>}
        <ErrorMessage message={error}/>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="button secondary" onClick={() => setQuote(null)} disabled={busy}>Change something</button>
        <button type="button" className="button primary" onClick={approve} disabled={busy || short}><Check size={16}/>{busy ? 'Starting…' : `Approve ${quote.credits} credits`}</button>
      </div>
    </section>;
  }

  return <div className="studio-bottom">
    <div><strong className="block text-sm">{picked.length} ad{picked.length === 1 ? '' : 's'} selected · {total} credits</strong>
      <small className="text-xs text-[var(--muted)]">{perAd} credits per 15-second HD ad{!pricing || pricing.illustrative ? ' (illustrative until launch pricing is set)' : ''}. You have {wallet.available} credits. You see the exact quote before anything is charged.</small>
      <ErrorMessage message={error}/></div>
    <button type="button" className="button primary" onClick={getQuote} disabled={busy || !picked.length}><Clapperboard size={16}/>{busy ? 'Preparing quote…' : 'Render HD MP4s'}</button>
  </div>;
}
