import { draftAd, type AdVariables, type BrandKit, type TemplateId } from './brand-kit';

/** Fictional campaign art and copy, never customer results or verified product claims. */
export function showcaseKit(id: TemplateId): BrandKit {
  const item = {
    'product-reveal': { name: 'FORM / sample', title: 'The blue collection', tagline: 'A new perspective on your routine', description: 'Cobalt glass. A considered ritual. A quieter moment.', brand: '#203d88', accent: '#e8ddc9' },
    'offer-drop': { name: 'LOOP / sample', title: 'The listening collection', tagline: 'Find your own frequency', description: 'Burgundy finish. Sculptural form. Everyday listening.', brand: '#6b2437', accent: '#edc7b9' },
    'creator-hook': { name: 'FORM / sample', title: 'The blue collection', tagline: 'Have you seen the new blue collection?', description: 'Cobalt glass. A considered ritual. A quieter moment.', brand: '#203d88', accent: '#e8ddc9' },
    'problem-solution': { name: 'DAY / sample', title: 'The everyday tumbler', tagline: 'Make room for a slower morning', description: 'Sage finish. Simple silhouette. Ready for your routine.', brand: '#46553a', accent: '#e9dfc9' },
  }[id];
  return { url: '', name: item.name, tagline: item.tagline, description: item.description, logo: 'assets/showcase-sample-v2.svg', brand: item.brand, accent: item.accent,
    products: [{ title: item.title, price: '', oldPrice: '', image: `assets/showcase-${id === 'creator-hook' ? 'product-reveal' : id}-v2.webp`, description: item.description, url: '' }] };
}

export function showcaseDraft(id: TemplateId): AdVariables {
  const kit = showcaseKit(id);
  return { ...draftAd(id, kit, kit.products[0]), price: 'Preview only', oldPrice: '', cta: 'Make it your brand',
    ...(id === 'offer-drop' ? { offer: 'NEW DROP', offerLine: 'The listening collection', code: 'YOUR CODE', validity: 'Add your offer terms' } : {}),
    ...(id === 'problem-solution' ? { problem: 'Mornings in a rush?', problemDetail: 'A little space for your ritual', solution: 'Meet your everyday companion' } : {}),
  };
}
