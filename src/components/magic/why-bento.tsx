'use client';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, Check, Lock, ShieldCheck, ImageIcon } from 'lucide-react';
import { NumberTicker } from './number-ticker';
import { Shot } from '../hero-reel';

/**
 * A bento grid of what the studio guarantees (Magic UI "BentoGrid" + 21st.dev feature-grid patterns).
 * Every tile shows a real behaviour of the product, animated, with no invented numbers.
 */
function ApprovalTicks() {
  return <div className="flex gap-2" aria-hidden="true">{[0, 1, 2].map(i => <div key={i} className="relative aspect-[9/16] w-14 overflow-hidden rounded-lg border border-line bg-lavender">
    <Shot shot={['close', 'shelf', 'orbit'][i]}/>
    <motion.span className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-olive text-white" initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }} transition={{ delay: .4 + i * .35, type: 'spring', stiffness: 320, damping: 18 }}><Check size={12} strokeWidth={3}/></motion.span>
  </div>)}</div>;
}

function SceneSwap() {
  const [v, setV] = useState(1);
  const reduce = useReducedMotion();
  useEffect(() => { if (reduce) return; const t = setInterval(() => setV(x => (x === 1 ? 2 : 1)), 2200); return () => clearInterval(t); }, [reduce]);
  return <div className="flex gap-2" aria-hidden="true">{['01', '02', '03', '04'].map(s => <div key={s} className="flex h-16 w-14 flex-col items-center justify-center rounded-lg border border-line bg-paper font-mono text-[11px]">
    <span>{s}</span>
    {s === '03' ? <AnimatePresence mode="popLayout" initial={false}><motion.span key={v} className="rounded-full bg-lime px-1.5 outline outline-1 outline-ink" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>v{v}</motion.span></AnimatePresence> : <span className="text-muted">v1</span>}
  </div>)}</div>;
}

function RefToOriginal() {
  return <div className="flex items-center gap-5" aria-hidden="true">
    <div className="relative aspect-[9/16] w-28 rounded-2xl border border-dashed border-[#a59c80] bg-[repeating-linear-gradient(135deg,#f6efdc_0_8px,#fffdf6_8px_9px)]"><span className="absolute left-2 top-2 rounded-full bg-paper px-2 font-mono text-[11px]">reference</span></div>
    <motion.span animate={{ x: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}><ArrowRight size={28}/></motion.span>
    <div className="relative aspect-[9/16] w-28 overflow-hidden rounded-2xl border-[1.5px] border-ink bg-peach shadow-[4px_5px_0_#25291f]"><Shot shot="light"/><span className="absolute left-2 top-2 rounded-full bg-paper px-2 font-mono text-[11px]">yours</span></div>
  </div>;
}

function Quote() {
  return <div className="rounded-2xl border-[1.5px] border-ink bg-paper p-5 shadow-[4px_5px_0_#25291f]" aria-hidden="true">
    <p className="m-0 font-mono text-[11px] text-muted">3 frames × 5 credits</p>
    <p className="m-0 text-6xl font-medium tracking-tight"><NumberTicker value={15}/><span className="ml-2 text-base text-muted">credits</span></p>
    <p className="m-0 mt-2 inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 text-sm font-semibold outline outline-[1.5px] outline-ink"><Lock size={14}/>Approve quote</p>
  </div>;
}

function Private() {
  return <ul className="m-0 grid list-none gap-2 p-0 text-sm" aria-hidden="true">
    {[[Lock, 'Private storage, no public gallery'], [ImageIcon, 'Your product photos and logo stay exact'], [ShieldCheck, 'You review likeness and claims']].map(([Icon, t]) => {
      const I = Icon as typeof Lock;
      return <li key={t as string} className="flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2.5"><I size={16} className="shrink-0 text-olive"/>{t as string}</li>;
    })}
  </ul>;
}

const panels = [
  { tone: 'peach', kicker: '01', title: 'Reference in, original out', body: 'We study the concept of an authorized reference: the hook, pacing and shots. Then you build a new ad with your product, your cast and your words.', Visual: RefToOriginal },
  { tone: 'lavender', kicker: '02', title: 'Approve frame by frame', body: 'Nothing moves to video until every storyboard frame has your approval. Lock the ones you love.', Visual: ApprovalTicks },
  { tone: 'butter', kicker: '03', title: 'A quote before you spend', body: 'See the model, resolution and maximum credits, then confirm. Technical failures release unsettled credits.', Visual: Quote },
  { tone: 'sage', kicker: '04', title: 'Redo one scene, not the story', body: 'Change a scene and only that scene is redone. Everything else keeps its approved work, privately in your workspace.', Visual: () => <div className="grid gap-4"><SceneSwap/><Private/></div> },
];

/** Sticky cards that stack and shrink as you scroll (prompt pack: 3D Portfolio "card stacking" with useScroll + useTransform). */
function StackCard({ i, total, progress, panel }: { i: number; total: number; progress: MotionValue<number>; panel: typeof panels[number] }) {
  const scale = useTransform(progress, [i / total, 1], [1, 1 - (total - 1 - i) * .045]);
  const { Visual } = panel;
  return <div className="stack-slot">
    <motion.article className={'stack-card tone-' + panel.tone} style={{ scale, top: `calc(104px + ${i * 22}px)` }}>
      <div className="stack-copy"><span className="stack-kicker">{panel.kicker}</span><h3>{panel.title}</h3><p>{panel.body}</p></div>
      <div className="stack-visual"><Visual/></div>
    </motion.article>
  </div>;
}

export function WhyStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  return <MotionConfig reducedMotion="user"><div ref={ref} className="why-stack">
    {panels.map((p, i) => <StackCard key={p.title} i={i} total={panels.length} progress={scrollYProgress} panel={p}/>)}
  </div></MotionConfig>;
}
