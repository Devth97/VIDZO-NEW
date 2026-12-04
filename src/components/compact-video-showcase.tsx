import { SilentVideo } from './silent-video';

const clips = [
  { id: 'product-detail', label: 'Product close-up', note: 'Texture & detail' },
  { id: 'animated-product', label: 'Character animation', note: 'A warmer product story' },
  { id: 'playful-reveal', label: 'Playful reveal', note: 'A product with personality' },
  { id: 'creator-style', label: 'Creator-style opening', note: 'A direct-to-camera hook' },
];

/** Supplied footage is inspiration, not a claim about VIDZO's generated output. */
export function CompactVideoShowcase() {
  return <section className="compact-video-showcase" aria-labelledby="video-inspiration-title" id="inspiration">
    <header><div><p className="eyebrow">Creative references</p><h2 id="video-inspiration-title">A little motion. <em>A different story.</em></h2></div><p>Supplied clips · Silent loops · Not VIDZO outputs</p></header>
    <div className="compact-video-rail" role="group" aria-label="Four product advertising references" tabIndex={0}>{clips.map(clip => <figure key={clip.id}>
      <div className="compact-video-frame"><SilentVideo id={clip.id} src={`/media/inspiration/${clip.id}.mp4`} poster={`/media/inspiration/${clip.id}.jpg`} label={`${clip.label}, supplied creative reference`}/><span>REFERENCE</span></div>
      <figcaption><strong>{clip.label}</strong><span>{clip.note}</span></figcaption>
    </figure>)}</div>
  </section>;
}
