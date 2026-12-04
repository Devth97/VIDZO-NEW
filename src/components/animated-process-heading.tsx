import { ParticleTitle } from './effects/particle-title';

/** Text remains readable before canvas is ready and with reduced motion. */
export function AnimatedProcessHeading() {
  return <div className="animated-process-intro"><p className="eyebrow">The process</p>
    <h2 id="how-title" className="process-particle-heading"><span>Your brand. In motion.</span><ParticleTitle text="Your brand. In motion."/></h2>
    <p className="process-topic"><span className="process-topic-dot" aria-hidden="true"/><strong>Your product</strong><span>15 seconds · 9:16 · Editable motion ad</span></p>
    <p className="process-caption">Start with your website or a sample. Shape the draft, then review before paid production.</p>
  </div>;
}
