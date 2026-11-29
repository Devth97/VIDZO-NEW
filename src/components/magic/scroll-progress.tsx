'use client';
import { motion, useScroll, useSpring } from 'motion/react';

/** A thin lime bar under the header that fills as the page is read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: .4 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true"/>;
}
