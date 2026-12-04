import { draftAd, type AdVariables, type BrandKit, type TemplateId } from './brand-kit';

/** Fictional campaign art and copy, never customer results or verified product claims. */
export function showcaseKit(id: TemplateId): BrandKit {
  const item = {
    'product-reveal': { name: 'FORM / sample', title: 'The blue collection', tagline: 'A new perspective on your routine', description: 'Cobalt glass. A considered ritual. A quieter moment.', brand: '#203d88', accent: '#e8ddc9' },
    'offer-drop': { name: 'LOOP / sample', title: 'The listening collection', tagline: 'Find your own frequency', description: 'Burgundy finish. Sculptural form. Everyday listening.', brand: '#6b2437', accent: '#edc7b9' },
    'creator-hook': { name: 'FORM / sample', title: 'The blue collection', tagline: 'Have you seen the new blue collection?', description: 'Cobalt glass. A considered ritual. A quieter moment.', brand: '#203d88', accent: '#e8ddc9' },
    'problem-solution': { name: 'DAY / sample', title: 'The everyday tumbler', tagline: 'Make room for a slower morning', description: 'Sage finish. Simple silhouette. Ready for your routine.', brand: '#46553a', accent: '#e9dfc9' },
    'chalk-talk': { name: 'DAY / sample', title: 'The everyday tumbler', tagline: 'Make room for a slower morning', description: 'Sage finish. Simple silhouette. Ready for your routine.', brand: '#46553a', accent: '#2c3a2a' },
    'expect-reality': { name: 'LOOP / sample', title: 'The listening collection', tagline: 'Find your own frequency', description: 'Burgundy finish. Sculptural form. Everyday listening.', brand: '#6b2437', accent: '#edc7b9' },
    'fact-sheet': { name: 'FORM / sample', title: 'The blue collection', tagline: 'A new perspective on your routine', description: 'Cobalt glass. A considered ritual. A quieter moment. Made to be used every day.', brand: '#203d88', accent: '#e8ddc9' },
  }[id];
  // Each template folder carries the campaign still it shows; new templates reuse the existing three.
  const art = ({ 'creator-hook': 'product-reveal', 'chalk-talk': 'problem-solution', 'expect-reality': 'offer-drop', 'fact-sheet': 'product-reveal' } as Partial<Record<TemplateId, TemplateId>>)[id] ?? id;
  return { url: '', name: item.name, tagline: item.tagline, description: item.description, logo: 'assets/showcase-sample-v2.svg', brand: item.brand, accent: item.accent,
    products: [{ title: item.title, price: '', oldPrice: '', image: `assets/showcase-${art}-v2.webp`, description: item.description, url: '' }] };
}

export function showcaseDraft(id: TemplateId): AdVariables {
  const kit = showcaseKit(id);
  return { ...draftAd(id, kit, kit.products[0]), price: 'Preview only', oldPrice: '', cta: 'Make it your brand',
    ...(id === 'offer-drop' ? { offer: 'NEW DROP', offerLine: 'The listening collection', code: 'YOUR CODE', validity: 'Add your offer terms' } : {}),
    ...(id === 'problem-solution' ? { problem: 'Mornings in a rush?', problemDetail: 'A little space for your ritual', solution: 'Meet your everyday companion' } : {}),
    ...(id === 'chalk-talk' ? { word: 'RUSHED?', line: 'Make room for a slower morning' } : {}),
    ...(id === 'expect-reality' ? { expectation: 'Just one pair, for the commute', reality: 'One for every room now' } : {}),
    ...(id === 'fact-sheet' ? { headline: 'The truth about the blue collection', trust: 'Sample promise' } : {}),
  };
}
