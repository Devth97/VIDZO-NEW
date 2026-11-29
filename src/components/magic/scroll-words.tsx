'use client';
import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'motion/react';

/**
 * Scroll-driven word-by-word reveal (prompt pack: Mindloop / Neuralyn "scroll-driven word reveal").
 * Each word fades from 20% to full ink over its own slice of the scroll range. Screen readers get the plain text.
 */
function Word({ word, range, progress, accent }: { word: string; range: [number, number]; progress: MotionValue<number>; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span className={accent ? 'scroll-word is-accent' : 'scroll-word'} style={{ opacity }}>{word}</motion.span>;
}

export function ScrollWords({ text, accent = [] }: { text: string; accent?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  if (reduce) return <p ref={ref} className="scroll-words">{text}</p>;
  return <p ref={ref} className="scroll-words"><span className="sr-only">{text}</span><span aria-hidden="true">
    {words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={accent.includes(w.replace(/[.,]/g, ''))}/>)}
  </span></p>;
}
