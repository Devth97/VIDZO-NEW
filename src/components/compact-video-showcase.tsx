'use client';
import { useState, type CSSProperties } from 'react';
import { SilentVideo } from './silent-video';

type Clip = { id: string; label: string; note: string; folder: 'references' | 'inspiration' };
const productStories: Clip[] = [
  { id: 'street-tote', label: 'Street-style tote', note: 'A playful opening', folder: 'references' },
  { id: 'truck-reveal', label: 'Unexpected reveal', note: 'Make the reveal the story', folder: 'references' },
  { id: 'cat-bed', label: 'Home upgrade', note: 'Before & after', folder: 'references' },
  { id: 'poolside-bag', label: 'Poolside carry', note: 'Product in the moment', folder: 'references' },
  { id: 'headphone-detail', label: 'Product close-up', note: 'Texture & detail', folder: 'references' },
  { id: 'web-sneakers', label: 'Playful effects', note: 'Give the familiar a twist', folder: 'references' },
  { id: 'checkered-mug', label: 'Everyday ritual', note: 'A small object, a moment', folder: 'references' },
];
const moreStyles: Clip[] = [
  { id: 'product-detail', label: 'Product close-up', note: 'Texture & detail', folder: 'inspiration' },
  { id: 'animated-product', label: 'Character animation', note: 'A warmer product story', folder: 'inspiration' },
  { id: 'playful-reveal', label: 'Playful reveal', note: 'A product with personality', folder: 'inspiration' },
  { id: 'creator-style', label: 'Creator-style opening', note: 'A direct-to-camera hook', folder: 'inspiration' },
];

/** Both supplied collections share one short section; none are claimed as VIDZO outputs. */
export function CompactVideoShowcase() {
  const [collection, setCollection] = useState<'stories' | 'styles'>('stories');
  const clips = collection === 'stories' ? productStories : moreStyles;
  return <section className="compact-video-showcase" aria-labelledby="video-inspiration-title" id="inspiration">
    <header><div><p className="eyebrow">Creative references</p><h2 id="video-inspiration-title">A little motion. <em>A different story.</em></h2></div><p>Supplied clips · Silent loops · Not VIDZO outputs</p></header>
    <div className="video-collection-picker" role="group" aria-label="Choose a video collection">
      <button type="button" aria-pressed={collection === 'stories'} onClick={() => setCollection('stories')}>Product stories <span>7</span></button>
      <button type="button" aria-pressed={collection === 'styles'} onClick={() => setCollection('styles')}>More styles <span>4</span></button>
    </div>
    <div className={`compact-video-rail ${collection === 'stories' ? 'original-video-fan' : ''}`} role="group" aria-label={collection === 'stories' ? 'Seven original product video references' : 'Four additional creative references'} tabIndex={0}>
      {clips.map((clip, i) => <figure key={clip.id} style={collection === 'stories' ? { '--fan-tilt': `${(i - 3) * 2}deg`, '--fan-drop': `${Math.abs(i - 3) * 9}px` } as CSSProperties : undefined}>
        <div className="compact-video-frame"><SilentVideo id={clip.id} src={`/media/${clip.folder}/${clip.id}.mp4`} poster={`/media/${clip.folder}/${clip.id}.jpg`} label={`${clip.label}, supplied creative reference`}/><span>REFERENCE</span></div>
        <figcaption><strong>{clip.label}</strong><span>{clip.note}</span></figcaption>
      </figure>)}
    </div>
  </section>;
}
