import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { StepTimeline } from '@/components/effects/step-timeline';
import { FormatLibrary } from '@/components/format-library';
import { CreativeWorkspace } from '@/components/creative-workspace';
import { adTemplates } from '@/lib/brand-kit';

const faqs = [
  ['What can I use today?', 'Open Ad studio to explore editable, silent 15-second motion previews. You can edit the copy and brand details. Website reading requires sign-in and is unavailable in Explore mode.'],
  ['Can I download a finished MP4?', 'HD rendering is not connected yet. The previews are working templates, but MP4 export and paid purchases are not available.'],
  ['Are these real brands or customer results?', 'No. The campaign art and AI presenter stills are original fictional samples, clearly labelled. Replace them with product images you own or have permission to use, and review all claims.'],
  ['What will it cost?', 'Previewing and editing samples does not spend credits. Credit amounts are illustrative until launch pricing is validated. Paid rendering will require a clear quote and your approval.'],
];

export default function Home() {
  return <div className="editorial-home workspace-home landing-focused">
    <CreativeWorkspace/>
    <section className="editorial-section formats-section" id="formats" aria-labelledby="formats-title">
      <div className="focused-section-heading"><div><p className="eyebrow">Inside Ad studio</p><h2 id="formats-title">One product.<br/><em>A different opening.</em></h2></div><p>Explore {adTemplates.length} working motion templates. Then make the product, palette and copy your own.</p></div>
      <FormatLibrary/>
    </section>
    <section className="editorial-section focused-how" id="how" aria-labelledby="how-title">
      <div className="focused-section-heading"><div><p className="eyebrow">The process</p><h2 id="how-title">Your brand.<br/><em>Your next draft.</em></h2></div><p>From your website or a sample to editable previews. Review before any paid production.</p></div>
      <StepTimeline/>
    </section>
    <section className="editorial-section focused-bottom" aria-label="Pricing and questions">
      <div className="focused-price"><p className="eyebrow">Preview first</p><h2>Try the creative.<br/><em>Keep the control.</em></h2><p>Explore the templates before making a paid commitment.</p><ul><li><Check size={16}/>No credits spent editing sample previews</li><li><Check size={16}/>Your product and copy stay editable</li><li><Check size={16}/>HD export and paid rendering are coming next</li></ul><Link className="button primary shimmer" href="/ads">Explore Ad studio<ArrowRight size={16}/></Link><Link className="editorial-link" href="/pricing">Pricing & beta details<ArrowRight size={14}/></Link></div>
      <div className="focused-faq" id="faq"><p className="eyebrow">Before you start</p><h2>A few good questions.</h2><div className="faq">{faqs.map(([q,a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div>
    </section>
  </div>;
}
