import type { Objective } from './draft-intent';

/** Ad formats are story structures, not results. Picking one fills a draft brief that stays editable. */
export type Format = { name: string; objective: Objective; job: string; beats: string[]; tone: string; shot: string; overlay?: 'split' | 'list' | 'box' | 'steps' | 'offer' };

export const adFormats: Format[] = [
  { name: 'Product reveal', objective: 'Product launch', job: 'Tease the details, then show the whole product.', beats: ['Close detail', 'Full reveal', 'Where to get it'], tone: 'peach', shot: 'close' },
  { name: 'Problem to solution', objective: 'Product education', job: 'Show an everyday problem, then the product solving it.', beats: ['The problem', 'The product', 'The result'], tone: 'sage', shot: 'shelf', overlay: 'split' },
  { name: 'Unboxing', objective: 'Product launch', job: 'Hands open the pack. First look, then the hero detail.', beats: ['The pack', 'First look', 'Hero detail'], tone: 'butter', shot: 'light', overlay: 'box' },
  { name: 'Three reasons', objective: 'Brand awareness', job: 'One reason per scene, numbered on screen.', beats: ['Reason one', 'Reason two', 'Reason three'], tone: 'lavender', shot: 'orbit', overlay: 'list' },
  { name: 'How it works', objective: 'Product education', job: 'Three quick steps of the product in use.', beats: ['Step one', 'Step two', 'The payoff'], tone: 'cream', shot: 'shelf', overlay: 'steps' },
  { name: 'Seasonal offer', objective: 'Offer promotion', job: 'The product, the offer and the dates it runs.', beats: ['The product', 'The offer', 'Valid dates'], tone: 'peach', shot: 'end', overlay: 'offer' },
  // Structures that travel well in short-form feeds. Generated scenes are original and labelled as AI.
  { name: 'Clay world', objective: 'Product education', job: 'A handmade clay scene: everyday clutter topples, then the product stands alone.', beats: ['The clutter', 'It topples', 'Just the product'], tone: 'butter', shot: 'shelf', overlay: 'split' },
  { name: 'Paper cut-out', objective: 'Product education', job: 'A paper-craft character, what they need each day, then the product.', beats: ['The character', 'What they need', 'The product'], tone: 'cream', shot: 'light', overlay: 'list' },
  { name: 'Macro bite', objective: 'Product launch', job: 'Extreme close-ups: the pack, the first bite or pour, the texture inside.', beats: ['The pack', 'First bite', 'The texture'], tone: 'peach', shot: 'close' },
  { name: 'Product with a face', objective: 'Brand awareness', job: 'The product as a cheerful character in a plain, unbranded line-up, then picked first.', beats: ['The line-up', 'It stands out', 'Picked first'], tone: 'sage', shot: 'orbit' },
];

export const formatDirection = (f: Format) => `${f.name}: ${f.job} Scenes: ${f.beats.join(' → ')}.`;
