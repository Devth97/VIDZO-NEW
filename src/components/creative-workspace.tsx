import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Check } from 'lucide-react';
import { GrainGlow } from './effects/grain-glow';
import { DecodeWord } from './effects/decode-word';
import { HeroArtwork } from './hero-artwork';

export function CreativeWorkspace() {
  return <section className="creative-entry focused-hero" aria-labelledby="workspace-title" id="new-draft">
    <GrainGlow/>
    <div className="focused-hero-copy"><p className="entry-kicker"><span className="status-dot"/>The brand ad studio · Private beta</p>
      <h1 id="workspace-title">Your product.<br/><span className="hero-heading-soft">Your next <em><DecodeWord words={['ad.', 'launch.', 'offer.', 'reveal.']}/></em></span></h1>
      <p>Turn your brand into editable 15-second vertical ad previews. Start with your website or explore a sample, then shape the copy and creative.</p>
      <div className="focused-hero-actions"><Link href="/ads" className="button primary shimmer">Explore Ad studio<ArrowUpRight size={18}/></Link><Link href="#formats" className="editorial-link">See the templates<ArrowRight size={16}/></Link></div>
      <div className="focused-reassurance"><span><Check size={14}/>Editable previews</span><span><Check size={14}/>No spend to explore</span></div>
      <small className="focused-beta-note">Working previews today. HD export is being connected.</small>
    </div>
    <HeroArtwork/>
  </section>;
}
