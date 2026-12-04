'use client';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Globe, Sparkles, Wand2, Check, PencilLine, ShieldCheck, Clapperboard, ImageOff, Play, Pause, X } from 'lucide-react';
import { useWorkspace } from '@/components/workspace-provider';
import { ErrorMessage } from '@/components/ui';
import { showcaseDraft, showcaseKit } from '@/lib/ad-showcase';
import { adTemplates, draftAd, inkFor, isHex, MOTION_AD_CREDITS, POSTER_AT, previewUrl, sampleKit, type AdVariables, type BrandKit, type TemplateId } from '@/lib/brand-kit';

type Drafts = Record<TemplateId, AdVariables>;
const draftsFor = (kit: BrandKit, i: number): Drafts => {
  const p = kit.products[i] ?? { title: kit.name, price: '', oldPrice: '', image: '', description: kit.description, url: kit.url };
  return Object.fromEntries(adTemplates.map(t => [t.id, draftAd(t.id, kit, p)])) as Drafts;
};
const AD_SECONDS = 15;

/** Debounced so typing doesn't reload the preview on every keystroke. */
function useSettled<T>(value: T, ms = 450) {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
}

const motionQuery = '(prefers-reduced-motion: reduce)';
function useReducedMotion() {
  return useSyncExternalStore(
    cb => { const m = window.matchMedia(motionQuery); m.addEventListener('change', cb); return () => m.removeEventListener('change', cb); },
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
}

/**
 * One live template preview. It never autoplays: it opens on a still product frame, plays only when asked,
 * and pauses itself while scrolled out of view. Playback is driven by postMessage (templates/_shared/preview.js).
 */
function Preview({ id, vars, label, large = false }: { id: TemplateId; vars: AdVariables; label: string; large?: boolean }) {
  const box = useRef<HTMLDivElement>(null), frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0.25), [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false), [time, setTime] = useState(POSTER_AT);
  const reduce = useReducedMotion();
  // Copy edits reload the preview on the product frame; the template then reports its time back.
  const src = useSettled(previewUrl(id, vars, { paused: true }));
  const send = useCallback((msg: { vidzo: 'play' | 'pause' | 'seek'; t?: number }) => frame.current?.contentWindow?.postMessage(msg, window.location.origin), []);

  useEffect(() => {
    const el = box.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1080));
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    ro.observe(el); io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);
  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow || e.data?.vidzo !== 'progress') return;
      if (typeof e.data.t === 'number') setTime(e.data.t);
    };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, []);
  // Off-screen previews stop; they resume only if the viewer had pressed play.
  const live = playing && visible;
  useEffect(() => { send({ vidzo: live ? 'play' : 'pause' }); }, [live, send]);

  return <figure className="m-0">
    <div ref={box} className={'relative mx-auto aspect-[9/16] w-full overflow-hidden rounded-[22px] bg-[#1d1b17] shadow-[0_18px_40px_#2a26181f] ' + (large ? 'max-w-[380px]' : 'max-w-[270px]')}>
      <iframe ref={frame} key={src} src={src} title={label} sandbox="allow-scripts allow-same-origin" loading="lazy" tabIndex={-1} aria-hidden="true"
        onLoad={() => { if (live) send({ vidzo: 'play' }); }}
        className="pointer-events-none absolute left-0 top-0 origin-top-left border-0" style={{ width: 1080, height: 1920, transform: `scale(${scale})` }} />
      <span className="absolute left-3 top-3 rounded-full bg-[#fffdf7e6] px-2.5 py-1 text-[11px] font-semibold text-[#1d1b17]">{AD_SECONDS} s · 9:16</span>
    </div>
    <figcaption className={'mx-auto mt-3 flex items-center gap-3 ' + (large ? 'max-w-[380px]' : 'max-w-[270px]')}>
      <button type="button" className="icon-button !min-h-9 !min-w-9 rounded-full border border-[var(--border)] bg-white" aria-label={(playing ? 'Pause ' : 'Play ') + label}
        aria-pressed={playing} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={15}/> : <Play size={15}/>}</button>
      <input type="range" min={0} max={AD_SECONDS} step={0.1} value={Math.min(time, AD_SECONDS)} aria-label={'Scrub ' + label}
        aria-valuetext={`${time.toFixed(1)} of ${AD_SECONDS} seconds`} className="h-1 flex-1 accent-[var(--primary)]"
        onChange={e => { const t = Number(e.target.value); setTime(t); send({ vidzo: 'seek', t }); }} />
      <span className="w-[54px] text-right text-[11px] tabular-nums text-[var(--muted)]">{time.toFixed(1)} / {AD_SECONDS} s</span>
    </figcaption>
    {reduce && !playing && <p className="mx-auto mt-1 max-w-[270px] text-[11px] text-[var(--muted)]">Showing a still frame because your device prefers reduced motion. Press play to watch.</p>}
  </figure>;
}

function Stepper({ step }: { step: 1 | 2 | 3 }) {
  const steps = ['Brand', 'Drafts', 'Render'];
  return <ol className="mb-8 flex flex-wrap items-center gap-2 text-sm" aria-label="Progress">
    {steps.map((s, i) => {
      const n = i + 1, done = n < step, now = n === step;
      return <li key={s} className="flex items-center gap-2" aria-current={now ? 'step' : undefined}>
        <span className={'grid size-7 place-items-center rounded-full text-xs font-bold ' + (done ? 'bg-[var(--primary)] text-white' : now ? 'border-2 border-[var(--primary)] text-[var(--primary)]' : 'border border-[var(--border)] text-[var(--muted)]')}>{done ? <Check size={14}/> : n}</span>
        <span className={now ? 'font-semibold' : 'text-[var(--muted)]'}>{s}</span>
        {n < steps.length && <span className="mx-1 h-px w-8 bg-[var(--border)]" aria-hidden="true"/>}
      </li>;
    })}
  </ol>;
}

export default function AdStudioPage() {
  const { demo, wallet } = useWorkspace();
  const urlField = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState('');
  // Never a blank first screen: the sample brand is loaded on arrival and labelled as such.
  const [kit, setKit] = useState<BrandKit>(sampleKit), [isSample, setIsSample] = useState(true), [productIx, setProductIx] = useState(0);
  const [drafts, setDrafts] = useState<Drafts>(() => draftsFor(sampleKit(), 0)), [editing, setEditing] = useState<TemplateId | null>(null);
  const [picked, setPicked] = useState<TemplateId[]>(['product-reveal', 'offer-drop', 'problem-solution']);

  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get('template');
    const template = adTemplates.find(t => t.id === selected);
    if (template) {
      const campaign = showcaseKit(template.id);
      setKit(campaign); setIsSample(true); setProductIx(0);
      setDrafts({ ...draftsFor(campaign, 0), [template.id]: showcaseDraft(template.id) });
      setPicked([template.id]); setEditing(template.id);
    }
  }, []);

  const load = (k: BrandKit, sample: boolean) => { setKit(k); setIsSample(sample); setProductIx(0); setDrafts(draftsFor(k, 0)); setEditing(null); };
  async function read(e: React.FormEvent) {
    e.preventDefault(); setError('');
    if (!url.trim()) { setError('Enter your website first.'); urlField.current?.focus(); return; }
    setBusy(true);
    try {
      const r = await fetch('/api/brand', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ url }) });
      const data = await r.json();
      if (!r.ok) throw new Error(data?.error?.message ?? data?.message ?? 'Couldn’t read that site.');
      load(data as BrandKit, false);
    } catch (err) { setError((err as Error).message); } finally { setBusy(false); }   // the URL stays in the field
  }
  const blank = () => load({ url: '', name: 'Your brand', tagline: '', description: '', logo: '', brand: '#c2410c', accent: '#1f2a1c', products: [{ title: 'Your product', price: '', oldPrice: '', image: '', description: '', url: '' }] }, false);

  /** Brand-level edits flow into every draft; copy edits stay per ad. */
  function setBrand(patch: Partial<BrandKit>) {
    const next = { ...kit, ...patch };
    setKit(next);
    setDrafts(Object.fromEntries(Object.entries(drafts).map(([id, v]) => [id, {
      ...v,
      ...(patch.brand && isHex(patch.brand) ? { brand: patch.brand, ink: inkFor(patch.brand) } : {}),
      ...(patch.accent && isHex(patch.accent) ? { accent: patch.accent, accentInk: inkFor(patch.accent) } : {}),
      ...(patch.name !== undefined ? { brandName: patch.name.slice(0, 30) } : {}),
      ...(patch.logo !== undefined ? { logo: /^https:\/\//.test(patch.logo) ? patch.logo : 'assets/logo.svg' } : {}),
    }])) as Drafts);
  }
  const setField = (t: TemplateId, k: string, v: string) => setDrafts({ ...drafts, [t]: { ...drafts[t], [k]: v } });
  const total = picked.length * MOTION_AD_CREDITS;
  const product = kit.products[productIx];

  return <div className="page-container">
    <div className="page-heading"><div>
      <p className="eyebrow">Ad studio</p>
      <h1>Paste your site. Get on-brand ads<span className="serif-dot">.</span></h1>
      <p>VIDZO reads your public website for your name, colours, logo and products, then drafts three 15-second vertical ads you can edit line by line. Previews run in your browser and cost nothing.</p>
    </div></div>
    <Stepper step={2}/>

    <form onSubmit={read} className="panel mb-6 flex flex-wrap items-end gap-3">
      <label className="min-w-[260px] flex-1"><span className="mb-2 block text-sm font-semibold">Your website</span>
        <span className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-white px-3"><Globe size={16} className="text-[var(--muted)]"/>
          <input ref={urlField} value={url} onChange={e => setUrl(e.target.value)} placeholder="yourbrand.com" className="min-h-[44px] flex-1 border-0 bg-transparent p-0" inputMode="url" autoComplete="url" disabled={demo} aria-invalid={!!error}/></span></label>
      <button className="button primary" disabled={busy || demo}><Wand2 size={16}/>{busy ? 'Reading your brand…' : 'Read my brand'}</button>
      <button type="button" className="text-button" onClick={blank}>Fill it in by hand</button>
      {demo && <p className="w-full text-xs text-[var(--muted)]">Explore mode can’t fetch websites. Edit the sample brand or fill the kit by hand; sign in to read your own site.</p>}
      <div className="w-full"><ErrorMessage message={error}/></div>
    </form>

    {isSample && !busy && <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dcdac3] bg-[#f7f5e8] px-4 py-3 text-sm" role="note">
      <span className="flex items-center gap-2"><Sparkles size={16}/><strong>Sample brand</strong><span className="text-[var(--muted)]">Paste your site above to make these ads yours.</span></span>
      <button type="button" className="text-button !min-h-9" onClick={() => urlField.current?.focus()} disabled={demo}>Use my website</button>
    </div>}

    {busy ? <section aria-busy="true" aria-live="polite" className="grid gap-5 md:grid-cols-3">
      <p className="sr-only">Reading your site…</p>
      {adTemplates.map(t => <div key={t.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mx-auto aspect-[9/16] w-full max-w-[270px] rounded-[22px] bg-[#e9e5d8] motion-safe:animate-pulse"/>
        <div className="mt-4 h-4 w-1/2 rounded bg-[#e9e5d8] motion-safe:animate-pulse"/><div className="mt-2 h-3 w-3/4 rounded bg-[#efece2]"/>
      </div>)}
    </section> : <>
      <section className="panel mb-6" aria-labelledby="kit-title">
        <div className="section-head !mb-4"><h2 id="kit-title" className="text-lg">Brand kit</h2><span className="badge"><ShieldCheck size={12}/>Only public page data</span></div>
        <div className="grid gap-4 md:grid-cols-4">
          <label className="field !m-0"><span className="text-sm font-semibold">Brand name</span><input value={kit.name} maxLength={30} onChange={e => setBrand({ name: e.target.value })}/></label>
          <label className="field !m-0"><span className="text-sm font-semibold">Logo (https image)</span><input value={kit.logo} onChange={e => setBrand({ logo: e.target.value })} placeholder="Sample logo used if empty"/></label>
          <label className="field !m-0"><span className="text-sm font-semibold">Brand colour</span><input type="color" value={kit.brand} onChange={e => setBrand({ brand: e.target.value })} className="!h-11 !p-1"/></label>
          <label className="field !m-0"><span className="text-sm font-semibold">Accent colour</span><input type="color" value={kit.accent} onChange={e => setBrand({ accent: e.target.value })} className="!h-11 !p-1"/></label>
        </div>
        {kit.products.length > 1 && <>
          <p className="mb-2 mt-5 text-sm font-semibold">Product to advertise <span className="font-normal text-[var(--muted)]">({kit.products.length} found)</span></p>
          <div className="flex gap-3 overflow-x-auto pb-2">{kit.products.map((p, i) =>
            <button key={p.url + i} type="button" onClick={() => { setProductIx(i); setDrafts(draftsFor(kit, i)); }} aria-pressed={i === productIx}
              className={'flex w-[150px] shrink-0 flex-col gap-2 rounded-xl border bg-white p-2 text-left text-xs ' + (i === productIx ? 'border-[var(--primary)] ring-2 ring-[var(--primary)]' : 'border-[var(--border)]')}>
              {p.image ? <img src={p.image} alt="" className="aspect-square w-full rounded-lg object-cover" referrerPolicy="no-referrer"/> : <span className="grid aspect-square w-full place-items-center rounded-lg bg-[#efece2]"><ImageOff size={18}/></span>}
              <span className="line-clamp-2 font-semibold">{p.title}</span><span className="text-[var(--muted)]">{p.price || 'No price found'}</span></button>)}</div>
        </>}
        {!isSample && product && !product.image && <p className="mt-4 text-xs text-[var(--muted)]">No product photo found, so previews use the sample photo. Product uploads for ads come next.</p>}
      </section>

      <div className="section-head"><h2 className="text-lg">Your ad drafts</h2><span className="text-xs text-[var(--muted)]">Every line is editable. Nothing is published or rendered until you choose.</span></div>
      <div className="grid gap-5 md:grid-cols-3">{adTemplates.map(t => {
        const on = picked.includes(t.id), open = editing === t.id;
        const select = <button type="button" className={'button !min-h-9 !px-3 !py-1 text-xs ' + (on ? 'primary' : 'secondary')} aria-pressed={on} onClick={() => setPicked(on ? picked.filter(x => x !== t.id) : [...picked, t.id])}>{on ? <><Check size={14}/>Selected</> : 'Select'}</button>;
        return <article key={t.id} className={'rounded-2xl border bg-[var(--surface)] p-4 ' + (on ? 'border-[var(--primary)] ' : 'border-[var(--border)] ') + (open ? 'md:col-span-3' : '')}>
          {open
            // Focused editing: the ad gets the full row, a big preview on the left and its fields on the right.
            ? <div className="grid gap-6 md:grid-cols-[minmax(0,380px)_1fr]">
              <Preview id={t.id} vars={drafts[t.id]} label={t.name + ' preview'} large/>
              <div>
                <div className="mb-4 flex items-start justify-between gap-3"><div><h3 className="text-xl">{t.name}</h3><p className="mt-1 text-sm text-[var(--muted)]">{t.job}</p></div>
                  <div className="flex items-center gap-2">{select}<button type="button" className="icon-button" aria-label="Close editing" onClick={() => setEditing(null)}><X size={18}/></button></div></div>
                <div className="grid gap-3 sm:grid-cols-2">{t.fields.map((f, i) =>
                  <label key={f.id} className="text-xs font-semibold">{f.label}{f.optional && <span className="font-normal text-[var(--muted)]"> (optional)</span>}
                    <input value={drafts[t.id][f.id] ?? ''} maxLength={f.max} autoFocus={i === 0} onChange={e => setField(t.id, f.id, e.target.value)} className="mt-1 !min-h-10 !text-sm"/>
                    <span className="mt-1 block text-right font-normal text-[var(--muted)]">{(drafts[t.id][f.id] ?? '').length}/{f.max}</span></label>)}</div>
                <button type="button" className="button secondary mt-4" onClick={() => setEditing(null)}><Check size={16}/>Done editing</button>
              </div>
            </div>
            : <>
              <Preview id={t.id} vars={drafts[t.id]} label={t.name + ' preview'}/>
              <div className="mt-4 flex items-start justify-between gap-3"><div><h3 className="text-base">{t.name}</h3><p className="mt-1 text-xs text-[var(--muted)]">{t.job}</p></div>{select}</div>
              <button type="button" className="text-button !min-h-9 text-xs" aria-expanded={false} onClick={() => setEditing(t.id)}><PencilLine size={14}/>Edit copy</button>
            </>}
        </article>;
      })}</div>

      <div className="studio-bottom">
        <div><strong className="block text-sm">{picked.length} ad{picked.length === 1 ? '' : 's'} selected · {total} credits</strong>
          <small className="text-xs text-[var(--muted)]">{MOTION_AD_CREDITS} credits per 15-second HD ad (illustrative until launch pricing is set). You have {wallet.available} credits{demo ? ' (simulated)' : ''}.</small></div>
        <div className="flex flex-col items-end gap-1"><button className="button primary" disabled title="HD rendering connects to the media worker next"><Clapperboard size={16}/>Render HD MP4s</button>
          <small className="text-xs text-[var(--muted)]">HD rendering is being connected. Previews above are the real templates.</small></div>
      </div>
    </>}
  </div>;
}
