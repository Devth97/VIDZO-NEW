'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { adTemplates, previewUrl, type TemplateId } from '@/lib/brand-kit';
import { showcaseDraft } from '@/lib/ad-showcase';

const beats: Record<TemplateId, string[]> = {
  'product-reveal': ['Lead with a hook', 'Show the product & benefits', 'Close with price & CTA'],
  'offer-drop': ['Open with your offer', 'Show the product & price', 'Add your code & terms'],
  'problem-solution': ['Name the problem', 'Introduce your product', 'Show benefits & CTA'],
  'creator-hook': ['An AI presenter opens with your hook', 'Show the product & benefits', 'Close with price & CTA'],
  'chalk-talk': ['Chalk one word on the board', 'Circle your product', 'Tick off three benefits'],
  'expect-reality': ['Expectation: just one', 'Reality: a screen full of it', 'Two reasons, then the price'],
  'fact-sheet': ['A plain headline', 'Four facts, ticked off', 'The product, then the price'],
};
const descriptions: Record<TemplateId, string> = {
  'product-reveal': 'Put your product in the spotlight, then bring its benefits, price and next step into focus.',
  'offer-drop': 'Lead with the offer. Follow with your product, price and the details your customer needs.',
  'problem-solution': 'Start with an everyday problem. Introduce your product and explain how it helps.',
  'creator-hook': 'A creator-style opener with an AI presenter, clearly labelled, then your product, price and next step.',
  'chalk-talk': 'A teacher-style explainer. One word is chalked on the board, then your product and its benefits are written up.',
  'expect-reality': 'The familiar meme. One product, then a screen full of it, then the reasons and the price.',
  'fact-sheet': 'Straight talk. A headline and four facts from your own page, ticked off one by one.',
};

/** Uses the actual Ad studio templates, with fictional sample copy. */
function TemplatePreview({ id, name }: { id: TemplateId; name: string }) {
  const box = useRef<HTMLDivElement>(null), frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(0.2);
  const src = previewUrl(id, showcaseDraft(id), { paused: true });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const resize = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1080));
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const sync = () => frame.current?.contentWindow?.postMessage({ vidzo: visible && !motion.matches ? 'play' : 'pause' }, window.location.origin);
    const observer = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.15 });
    resize.observe(el); observer.observe(el);
    motion.addEventListener('change', sync);
    const iframe = frame.current;
    iframe?.addEventListener('load', sync);
    return () => { resize.disconnect(); observer.disconnect(); motion.removeEventListener('change', sync); iframe?.removeEventListener('load', sync); };
  }, []);
  return <div className={`format-live-stage campaign-${id}`}><div ref={box} className="format-live-portrait">
    <iframe ref={frame} src={src} title={`${name} sample animation`} loading="lazy" tabIndex={-1} aria-hidden="true" sandbox="allow-scripts allow-same-origin"
      style={{ width: 1080, height: 1920, transform: `scale(${scale})` }}/>
  </div><span className="format-live-badge">15 seconds · 9:16</span><span className="format-sample-label">AI concept · Sample brand</span></div>;
}

export function FormatLibrary() {
  return <div className="live-format-library">
    <div className="format-library-note"><span>{adTemplates.length} editable motion templates</span><p>Sample previews · Silent playback · HD export is being connected</p></div>
    <div className="live-format-grid">{adTemplates.map((template, i) => <article key={template.id} className="live-format-card">
      <TemplatePreview id={template.id} name={template.name}/>
      <div className="live-format-copy"><span className="format-index">{String(i + 1).padStart(2, '0')} / MOTION AD</span><h3>{template.name}</h3><p>{descriptions[template.id]}</p>
        <ol className="format-beats">{beats[template.id].map((beat, j) => <li key={beat}><span>0{j + 1}</span>{beat}</li>)}</ol>
        <Link className="format-use" href={`/ads?template=${template.id}`} aria-label={`Customize ${template.name}`}>Customize this ad<ArrowRight size={14}/></Link>
      </div>
    </article>)}</div>
    <p className="format-library-footnote">Original AI-generated campaign concepts, animated with our editable templates. Make them yours with your own product, brand details and copy. These are demonstrations, not customer results.</p>
  </div>;
}
