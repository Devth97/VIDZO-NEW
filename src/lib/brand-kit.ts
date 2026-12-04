/**
 * Brand kit and ad-concept logic for the Ad studio. Pure functions only: the server route does the
 * fetching, this file turns page HTML and Shopify product JSON into an editable brand kit, then fills
 * the motion-ad templates. Nothing here invents claims: copy comes from the brand's own page or the user.
 */

export type BrandProduct = { title: string; price: string; oldPrice: string; image: string; description: string; url: string };
export type BrandKit = { url: string; name: string; tagline: string; description: string; logo: string; brand: string; accent: string; products: BrandProduct[] };

export type TemplateId = 'product-reveal' | 'offer-drop' | 'problem-solution' | 'creator-hook' | 'chalk-talk' | 'expect-reality' | 'fact-sheet';
export type AdField = { id: string; label: string; max: number; optional?: boolean };
export type AdTemplate = { id: TemplateId; name: string; job: string; fields: AdField[] };

const common: AdField[] = [{ id: 'brandName', label: 'Brand name', max: 30 }, { id: 'productName', label: 'Product name', max: 40 }];
const close: AdField[] = [{ id: 'price', label: 'Price', max: 12 }, { id: 'cta', label: 'Call to action', max: 28 }];

export const adTemplates: AdTemplate[] = [
  { id: 'product-reveal', name: 'Product reveal', job: 'Hook, hero shot, three benefits, price and call to action.', fields: [...common, { id: 'hook', label: 'Hook headline', max: 48 }, { id: 'benefit1', label: 'Benefit 1', max: 32 }, { id: 'benefit2', label: 'Benefit 2', max: 32 }, { id: 'benefit3', label: 'Benefit 3', max: 32 }, ...close, { id: 'oldPrice', label: 'Was price', max: 12, optional: true }] },
  { id: 'offer-drop', name: 'Offer drop', job: 'The offer first, then the product, the code and the price.', fields: [...common, { id: 'offer', label: 'Offer headline', max: 14 }, { id: 'offerLine', label: 'Offer detail', max: 32 }, { id: 'code', label: 'Discount code', max: 16, optional: true }, { id: 'validity', label: 'Offer terms', max: 32, optional: true }, ...close, { id: 'oldPrice', label: 'Was price', max: 12, optional: true }] },
  { id: 'creator-hook', name: 'Creator hook', job: 'An AI presenter opens with your hook, then the product, two benefits and the price. Labelled as AI.', fields: [...common, { id: 'hook', label: 'Presenter hook', max: 48 }, { id: 'line2', label: 'Second line', max: 40 }, { id: 'benefit1', label: 'Benefit 1', max: 28 }, { id: 'benefit2', label: 'Benefit 2', max: 28 }, ...close] },
  { id: 'problem-solution', name: 'Problem to fix', job: 'Name the problem, flood in the brand, show the fix and two proof points.', fields: [...common, { id: 'problem', label: 'The problem', max: 44 }, { id: 'problemDetail', label: 'Problem detail', max: 40 }, { id: 'solution', label: 'The fix', max: 40 }, { id: 'benefit1', label: 'Benefit 1', max: 28 }, { id: 'benefit2', label: 'Benefit 2', max: 28 }, ...close] },
  // Structures studied from short-form ads that spread widely; the motion, layout and copy are VIDZO's own.
  { id: 'chalk-talk', name: 'Chalk talk', job: 'A word is chalked on a board, your product is circled, three benefits are ticked off, then the price.', fields: [...common, { id: 'word', label: 'Chalk word', max: 10 }, { id: 'line', label: 'Caption line', max: 36 }, { id: 'benefit1', label: 'Benefit 1', max: 26 }, { id: 'benefit2', label: 'Benefit 2', max: 26 }, { id: 'benefit3', label: 'Benefit 3', max: 26 }, ...close] },
  { id: 'expect-reality', name: 'Expectation vs reality', job: 'One product, then a screen full of it. Then two reasons and the price.', fields: [...common, { id: 'expectation', label: 'Expectation line', max: 34 }, { id: 'reality', label: 'Reality line', max: 34 }, { id: 'benefit1', label: 'Benefit 1', max: 28 }, { id: 'benefit2', label: 'Benefit 2', max: 28 }, ...close] },
  { id: 'fact-sheet', name: 'Fact list', job: 'A plain headline and four facts ticked off one by one, then the product and the price.', fields: [...common, { id: 'headline', label: 'Headline', max: 44 }, { id: 'fact1', label: 'Fact 1', max: 34 }, { id: 'fact2', label: 'Fact 2', max: 34 }, { id: 'fact3', label: 'Fact 3', max: 34 }, { id: 'fact4', label: 'Fact 4', max: 34 }, { id: 'trust', label: 'Promise badge', max: 22, optional: true }, ...close] },
];

/** AI-generated presenter stills made by the VIDZO team (fictional people; see creators-provenance.txt). */
export const presenters = Array.from({ length: 7 }, (_, i) => `assets/creator-${i + 1}.webp`);
/** A stable presenter per brand, so different brands don't all open with the same face. */
export const presenterFor = (key: string) => presenters[[...key].reduce((n, c) => n + c.charCodeAt(0), 0) % presenters.length];

/** Colour variables every template declares. */
export const AD_COLORS = ['brand', 'ink', 'accent', 'accentInk'] as const;
/** Picture variables per template: an https image (fetched and checked at quote time) or one of the template's own files. */
export const adImageFields = (t: TemplateId) => (t === 'creator-hook' ? ['presenter', 'product', 'logo'] : ['product', 'logo']);
/** The template's own sample pictures. HD renders of a real brand leave the sample logo out instead of showing it. */
export const SAMPLE_LOGO = 'assets/logo.svg', NO_LOGO = 'assets/no-logo.svg', SAMPLE_PRODUCT = 'assets/product.webp';

/** Illustrative until measured: a motion-template render is cheap compute, so it is priced low. */
export const MOTION_AD_CREDITS = 4;

const decode = (s: string) => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
export const clean = (s: unknown, max = 200) => (typeof s === 'string' ? decode(s.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim().slice(0, max) : '');

function attrs(tag: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) out[m[1].toLowerCase()] = m[3] ?? m[4] ?? '';
  return out;
}
function metas(html: string) {
  const map = new Map<string, string>();
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const a = attrs(m[0]); const key = (a.property || a.name || a.itemprop || '').toLowerCase();
    if (key && a.content && !map.has(key)) map.set(key, a.content);
  }
  return map;
}

/** Resolve a page-relative URL; only https results are kept so previews never load mixed or local content. */
export function absolute(href: string, base: string): string {
  if (!href.trim()) return '';
  try { const u = new URL(decode(href.trim()), base); return u.protocol === 'https:' ? u.toString() : ''; } catch { return ''; }
}

export const isHex = (c: string) => /^#[0-9a-f]{6}$/i.test(c);
export function normaliseHex(c: string): string {
  const s = c.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(s)) return '#' + [...s.slice(1)].map(x => x + x).join('');
  return isHex(s) ? s : '';
}
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export const contrast = (a: string, b: string) => { const [x, y] = [luminance(a), luminance(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
/** Text colour for a background: warm cream or near-black, whichever reads better. */
export const inkFor = (bg: string) => (contrast(bg, '#fff8ec') >= contrast(bg, '#161412') ? '#fff8ec' : '#161412');
/** Brand colours that are too pale or too close to white would wash out a full-bleed ad; deepen them. */
export function adSafe(hex: string, fallback = '#c2410c'): string {
  const h = normaliseHex(hex); if (!h) return fallback;
  return contrast(h, '#ffffff') < 2.2 ? fallback : h;
}

function jsonLdProducts(html: string, base: string): BrandProduct[] {
  const out: BrandProduct[] = [];
  const visit = (n: unknown) => {
    if (!n || typeof n !== 'object') return;
    if (Array.isArray(n)) { n.forEach(visit); return; }
    const o = n as Record<string, unknown>;
    const type = ([] as unknown[]).concat(o['@type'] ?? []).map(String);
    if (type.includes('Product')) {
      const offer = ([] as unknown[]).concat(o.offers ?? [])[0] as Record<string, unknown> | undefined;
      const image = ([] as unknown[]).concat(o.image ?? [])[0];
      const img = typeof image === 'string' ? image : (image as Record<string, unknown> | undefined)?.url;
      out.push({ title: clean(o.name, 80), description: clean(o.description, 300), image: absolute(String(img ?? ''), base), price: formatPrice(offer?.price, offer?.priceCurrency), oldPrice: '', url: absolute(String(o.url ?? ''), base) || base });
    }
    if (o['@graph']) visit(o['@graph']);
  };
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) { try { visit(JSON.parse(m[1])); } catch { /* ignore broken JSON-LD */ } }
  return out.filter(p => p.title);
}

export function formatPrice(amount: unknown, currency: unknown = 'INR'): string {
  const n = typeof amount === 'number' ? amount : parseFloat(String(amount ?? ''));
  if (!Number.isFinite(n) || n <= 0) return '';
  const cur = String(currency || 'INR').toUpperCase();
  const sym: Record<string, string> = { INR: '₹', USD: '$', EUR: '€', GBP: '£', AUD: 'A$' };
  const v = Number.isInteger(n) ? n.toLocaleString('en-IN') : n.toFixed(2);
  return (sym[cur] ?? cur + ' ') + v;
}

/** Brand basics from a page's HTML. */
export function parseBrandHtml(html: string, url: string): BrandKit {
  const m = metas(html);
  const title = clean(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '', 120);
  const siteName = clean(m.get('og:site_name') ?? m.get('application-name') ?? '', 40);
  const host = (() => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } })();
  const fromHost = host.split('.')[0].replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const name = siteName || clean(title.split(/\s[|–—-]\s/).pop() ?? '', 40) || fromHost;
  const description = clean(m.get('og:description') ?? m.get('description') ?? '', 300);
  const icons = [...html.matchAll(/<link\b[^>]*>/gi)].map(t => attrs(t[0])).filter(a => /icon/i.test(a.rel ?? '') && a.href);
  const best = icons.find(a => /apple-touch/i.test(a.rel)) ?? icons.find(a => /\.svg/i.test(a.href)) ?? icons[0];
  const imgLogo = [...html.matchAll(/<img\b[^>]*>/gi)].map(t => attrs(t[0])).find(a => /logo/i.test((a.class ?? '') + (a.alt ?? '') + (a.src ?? '') + (a.id ?? '')) && a.src);
  const logo = absolute(imgLogo?.src ?? '', url) || absolute(best?.href ?? '', url);
  const theme = normaliseHex(m.get('theme-color') ?? '');
  const products = jsonLdProducts(html, url);
  const ogImage = absolute(m.get('og:image') ?? '', url);
  if (!products.length && ogImage) products.push({ title: clean(m.get('og:title') ?? title, 80), description, image: ogImage, price: formatPrice(m.get('product:price:amount') ?? m.get('og:price:amount'), m.get('product:price:currency') ?? m.get('og:price:currency')), oldPrice: '', url });
  const brand = adSafe(theme);
  return { url, name, tagline: clean(title, 80), description, logo, brand, accent: '#1f2a1c', products };
}

/** Products from a Shopify store's public /products.json. */
export function parseShopifyProducts(data: unknown, base: string, currency = 'INR'): BrandProduct[] {
  const list = (data as { products?: unknown[] } | null)?.products;
  if (!Array.isArray(list)) return [];
  return list.slice(0, 24).map(raw => {
    const p = raw as Record<string, unknown>;
    const v = (Array.isArray(p.variants) ? p.variants[0] : {}) as Record<string, unknown>;
    const img = (Array.isArray(p.images) ? p.images[0] : null) as Record<string, unknown> | null;
    const price = formatPrice(v?.price, currency), was = formatPrice(v?.compare_at_price, currency);
    return { title: clean(p.title, 80), description: clean(p.body_html, 300), image: absolute(String(img?.src ?? ''), base), price, oldPrice: was && was !== price ? was : '', url: absolute('/products/' + String(p.handle ?? ''), base) };
  }).filter(p => p.title && p.image);
}

const fit = (s: string, max: number) => { const t = s.trim(); if (t.length <= max) return t; const cut = t.slice(0, max + 1); const i = cut.lastIndexOf(' '); return (i > max * 0.5 ? cut.slice(0, i) : t.slice(0, max)).replace(/[,.;:–—-]+$/, ''); };
/** Short benefit-style phrases from a description: sentences and list-like fragments, never invented. */
export function benefitsFrom(text: string, n = 3, max = 30): string[] {
  const parts = text.split(/(?<=[.!?])\s+|\s*[•|·;]\s*|\s+-\s+|\n/).map(s => s.replace(/[.!?]+$/, '').trim()).filter(s => s.length >= 6);
  const short = parts.filter(s => s.length <= max);
  const out = [...short, ...parts.filter(s => s.length > max).map(s => fit(s, max))].filter((s, i, a) => a.indexOf(s) === i);
  return out.slice(0, n);
}
const domainOf = (url: string) => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return ''; } };

export type AdVariables = Record<string, string>;
/** A first draft of every field for a template. Gaps are left as visible placeholders for the user to fill. */
export function draftAd(t: TemplateId, kit: BrandKit, product: BrandProduct): AdVariables {
  const b = benefitsFrom(product.description || kit.description, t === 'fact-sheet' ? 4 : 3, t === 'chalk-talk' ? 26 : t === 'problem-solution' || t === 'expect-reality' ? 28 : t === 'fact-sheet' ? 34 : 32);
  const domain = domainOf(kit.url);
  const base: AdVariables = {
    brandName: fit(kit.name, 30), productName: fit(product.title, 40), price: product.price || 'Add price', oldPrice: product.oldPrice,
    cta: fit(domain ? 'Shop at ' + domain : 'Shop now', 28),
    brand: adSafe(kit.brand), ink: inkFor(adSafe(kit.brand)), accent: normaliseHex(kit.accent) || '#1f2a1c', accentInk: inkFor(normaliseHex(kit.accent) || '#1f2a1c'),
    product: product.image || 'assets/product.webp', logo: kit.logo || 'assets/logo.svg',
  };
  if (t === 'product-reveal') return { ...base, hook: fit(kit.tagline && kit.tagline !== kit.name ? kit.tagline : 'Meet ' + product.title, 48), benefit1: b[0] ?? 'Add a benefit', benefit2: b[1] ?? 'Add a benefit', benefit3: b[2] ?? 'Add a benefit' };
  if (t === 'creator-hook') return { ...base, presenter: presenterFor(kit.name + product.title), hook: fit(kit.tagline && kit.tagline !== kit.name ? kit.tagline : 'Have you tried ' + product.title + '?', 48), line2: fit(b[0] ?? product.title, 40), benefit1: b[1] ?? 'Add a benefit', benefit2: b[2] ?? 'Add a benefit' };
  if (t === 'chalk-talk') return { ...base, word: 'WHY THIS?', line: fit(kit.tagline && kit.tagline !== kit.name ? kit.tagline : product.title, 36), benefit1: b[0] ?? 'Add a benefit', benefit2: b[1] ?? 'Add a benefit', benefit3: b[2] ?? 'Add a benefit' };
  if (t === 'expect-reality') return { ...base, expectation: 'Add the expectation', reality: 'Add the reality', benefit1: b[0] ?? 'Add a benefit', benefit2: b[1] ?? 'Add a benefit' };
  if (t === 'fact-sheet') return { ...base, headline: fit('The truth about ' + product.title, 44), fact1: b[0] ?? 'Add a fact', fact2: b[1] ?? 'Add a fact', fact3: b[2] ?? 'Add a fact', fact4: b[3] ?? 'Add a fact', trust: '' };
  if (t === 'offer-drop') return { ...base, offer: product.oldPrice ? percentOff(product.price, product.oldPrice) || 'NOW ON' : 'NEW', offerLine: fit('on ' + product.title, 32), code: '', validity: '' };
  return { ...base, problem: 'Add the problem it solves', problemDetail: '', solution: fit(b[0] ?? product.title, 40), benefit1: b[1] ?? 'Add a benefit', benefit2: b[2] ?? 'Add a benefit' };
}
export function percentOff(price: string, was: string): string {
  const n = (s: string) => parseFloat(s.replace(/[^0-9.]/g, ''));
  const p = n(price), w = n(was);
  if (!(p > 0 && w > p)) return '';
  return Math.round((1 - p / w) * 100) + '% OFF';
}

export function sampleKit(): BrandKit {
  return {
    url: 'https://sundrop.example', name: 'Sundrop (sample)', tagline: 'Your 4 pm slump just met its match', description: 'Real fruit, zero added sugar. Lightly sparkling. Under 40 calories a bottle.', logo: '', brand: '#c2410c', accent: '#2f3a1f',
    products: [{ title: 'Blood Orange Fizz', price: '₹79', oldPrice: '₹99', image: '', description: 'Real fruit, zero added sugar. Lightly sparkling. Under 40 calories a bottle.', url: 'https://sundrop.example' }],
  };
}

/** Preview URL for the live in-browser template preview. Variables travel in the hash, never to a server. */
/** The still frame used for posters and reduced motion: the product shot is on screen in every template. */
export const POSTER_AT = 4.5;
/** Live preview URL. `paused` starts on a still frame (`at` seconds) instead of playing; see templates/_shared/preview.js. */
/** Templates whose product shot lands later than POSTER_AT pick their own still. */
const posters: Partial<Record<TemplateId, number>> = { 'expect-reality': 7 };
export const posterAt = (t: TemplateId) => posters[t] ?? POSTER_AT;
export const previewUrl = (t: TemplateId, v: AdVariables, o: { paused?: boolean; at?: number } = {}) =>
  `/ad-templates/${t}/index.html?preview${o.paused ? `&paused&at=${o.at ?? posterAt(t)}` : ''}#${encodeURIComponent(JSON.stringify(v))}`;
