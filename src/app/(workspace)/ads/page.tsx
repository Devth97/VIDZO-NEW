'use client';
import { useEffect, useMemo, useState } from 'react';
import { Globe, Sparkles, Wand2, Check, PencilLine, ShieldCheck, Clapperboard, ImageOff } from 'lucide-react';
import { useWorkspace } from '@/components/workspace-provider';
import { ErrorMessage } from '@/components/ui';
import { adTemplates, draftAd, inkFor, isHex, MOTION_AD_CREDITS, previewUrl, sampleKit, type AdVariables, type BrandKit, type TemplateId } from '@/lib/brand-kit';

type Drafts = Record<TemplateId, AdVariables>;
const draftsFor = (kit: BrandKit, i: number): Drafts => {
  const p = kit.products[i] ?? { title: kit.name, price: '', oldPrice: '', image: '', description: kit.description, url: kit.url };
  return Object.fromEntries(adTemplates.map(t => [t.id, draftAd(t.id, kit, p)])) as Drafts;
};

/** Debounced so typing doesn't restart the preview on every keystroke. */
function useSettled<T>(value: T, ms = 450) {
  const [v, setV] = useState(value);
  useEffect(() => { const t = setTimeout(() => setV(value), ms); return () => clearTimeout(t); }, [value, ms]);
  return v;
}

function Preview({ id, vars, label }: { id: TemplateId; vars: AdVariables; label: string }) {
  const src = useSettled(previewUrl(id, vars));
  return <div className="relative mx-auto aspect-[9/16] w-full max-w-[270px] overflow-hidden rounded-2xl bg-[#1d1b17] shadow-[0_18px_40px_#2a26181f]">
    <iframe key={src} src={src} title={label} sandbox="allow-scripts allow-same-origin" loading="lazy" tabIndex={-1}
      className="pointer-events-none absolute left-0 top-0 origin-top-left border-0" style={{ width: 1080, height: 1920, transform: 'scale(var(--s))' }} />
  </div>;
}

export default function AdStudioPage() {
  const { demo, wallet } = useWorkspace();
  const [url, setUrl] = useState(''), [busy, setBusy] = useState(false), [error, setError] = useState('');
  const [kit, setKit] = useState<BrandKit | null>(null), [productIx, setProductIx] = useState(0);
  const [drafts, setDrafts] = useState<Drafts | null>(null), [editing, setEditing] = useState<TemplateId | null>(null);
  const [picked, setPicked] = useState<TemplateId[]>(['product-reveal', 'offer-drop', 'problem-solution']);

  const load = (k: BrandKit, i = 0) => { setKit(k); setProductIx(i); setDrafts(draftsFor(k, i)); setEditing(null); };
  async function read(e: React.FormEvent) {
    e.preventDefault(); setError('');
    if (!url.trim()) { setError('Enter your website first.'); return; }
    setBusy(true);
    try {
      const r = await fetch('/api/brand', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ url }) });
      const data = await r.json();
      if (!r.ok) throw new Error(data?.error?.message ?? data?.message ?? 'Couldn’t read that site.');
      load(data as BrandKit);
    } catch (err) { setError((err as Error).message); } finally { setBusy(false); }
  }
  const blank = () => load({ url: '', name: 'Your brand', tagline: '', description: '', logo: '', brand: '#c2410c', accent: '#1f2a1c', products: [{ title: 'Your product', price: '', oldPrice: '', image: '', description: '', url: '' }] });

  /** Brand-level edits flow into every draft; copy edits stay per ad. */
  function setBrand(patch: Partial<BrandKit>) {
    if (!kit || !drafts) return;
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
  const setField = (t: TemplateId, k: string, v: string) => drafts && setDrafts({ ...drafts, [t]: { ...drafts[t], [k]: v } });
  const total = picked.length * MOTION_AD_CREDITS;
  const product = kit?.products[productIx];
  const scale = useMemo(() => ({ '--s': String(270 / 1080) }) as React.CSSProperties, []);

  return <div className="page-container" style={scale}>
    <div className="page-heading"><div>
      <p className="eyebrow">Ad studio</p>
      <h1>Paste your site. Get on-brand ads<span className="serif-dot">.</span></h1>
      <p>VIDZO reads your public website for your name, colours, logo and products, then drafts three 15-second vertical ads you can edit line by line. Previews play live in your browser and cost nothing.</p>
    </div></div>

    <form onSubmit={read} className="panel mb-6 flex flex-wrap items-end gap-3">
      <label className="min-w-[260px] flex-1"><span className="mb-2 block text-sm font-semibold">Your website</span>
        <span className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-white px-3"><Globe size={16} className="text-[var(--muted)]"/>
          <input value={url} onChange={e => setUrl(e.target.value)} placeholder="yourbrand.com" className="min-h-[44px] flex-1 border-0 bg-transparent p-0" inputMode="url" autoComplete="url" disabled={demo}/></span></label>
      <button className="button primary" disabled={busy || demo}><Wand2 size={16}/>{busy ? 'Reading your brand…' : 'Read my brand'}</button>
      <button type="button" className="button secondary" onClick={() => load(sampleKit())}><Sparkles size={16}/>Try the sample brand</button>
      <button type="button" className="text-button" onClick={blank}>Fill it in by hand</button>
      {demo && <p className="w-full text-xs text-[var(--muted)]">Explore mode can’t fetch websites. Try the sample brand or fill the kit by hand; sign in to read your own site.</p>}
      <div className="w-full"><ErrorMessage message={error}/></div>
    </form>

    {kit && drafts && <>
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
        {product && !product.image && <p className="mt-4 text-xs text-[var(--muted)]">No product photo found, so previews use the sample photo. Product uploads for ads come next.</p>}
      </section>

      <div className="section-head"><h2 className="text-lg">Your ad drafts</h2><span className="text-xs text-[var(--muted)]">Every line is editable. Nothing is published or rendered until you choose.</span></div>
      <div className="grid gap-5 md:grid-cols-3">{adTemplates.map(t => {
        const on = picked.includes(t.id);
        return <article key={t.id} className={'rounded-2xl border bg-[var(--surface)] p-4 ' + (on ? 'border-[var(--primary)]' : 'border-[var(--border)]')}>
          <Preview id={t.id} vars={drafts[t.id]} label={t.name + ' preview'}/>
          <div className="mt-4 flex items-start justify-between gap-3"><div><h3 className="text-base">{t.name}</h3><p className="mt-1 text-xs text-[var(--muted)]">{t.job}</p></div>
            <button type="button" className={'button !min-h-9 !px-3 !py-1 text-xs ' + (on ? 'primary' : 'secondary')} aria-pressed={on} onClick={() => setPicked(on ? picked.filter(x => x !== t.id) : [...picked, t.id])}>{on ? <><Check size={14}/>Selected</> : 'Select'}</button></div>
          <button type="button" className="text-button !min-h-9 text-xs" aria-expanded={editing === t.id} onClick={() => setEditing(editing === t.id ? null : t.id)}><PencilLine size={14}/>{editing === t.id ? 'Done editing' : 'Edit copy'}</button>
          {editing === t.id && <div className="mt-2 grid gap-3">{t.fields.map(f =>
            <label key={f.id} className="text-xs font-semibold">{f.label}{f.optional && <span className="font-normal text-[var(--muted)]"> (optional)</span>}
              <input value={drafts[t.id][f.id] ?? ''} maxLength={f.max} onChange={e => setField(t.id, f.id, e.target.value)} className="mt-1 !min-h-10 !text-sm"/>
              <span className="mt-1 block text-right font-normal text-[var(--muted)]">{(drafts[t.id][f.id] ?? '').length}/{f.max}</span></label>)}</div>}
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
