import { describe, expect, it } from 'vitest';
import { adSafe, benefitsFrom, draftAd, inkFor, parseBrandHtml, parseShopifyProducts, percentOff, previewUrl, sampleKit } from '@/lib/brand-kit';

const html = `<!doctype html><html><head><title>Fresh juice delivered | Sundrop</title>
<meta property="og:site_name" content="Sundrop"><meta name="description" content="Cold-pressed juice. No added sugar. Delivered in Bengaluru.">
<meta name="theme-color" content="#e8590c"><meta property="og:image" content="/hero.jpg">
<link rel="icon" href="/favicon.ico"><link rel="apple-touch-icon" href="https://cdn.sundrop.in/touch.png">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Product","name":"Orange &amp; Ginger","description":"Real fruit.","image":["https://cdn.sundrop.in/og.jpg"],"offers":{"price":"149","priceCurrency":"INR"}}</script>
</head><body><img class="site-logo" src="http://insecure.example/logo.png"></body></html>`;

describe('brand kit', () => {
  it('reads name, colour, logo and products from public page HTML', () => {
    const kit = parseBrandHtml(html, 'https://sundrop.in/');
    expect(kit.name).toBe('Sundrop');
    expect(kit.brand).toBe('#e8590c');
    expect(kit.logo).toBe('https://cdn.sundrop.in/touch.png'); // the http logo is refused
    expect(kit.products[0]).toMatchObject({ title: 'Orange & Ginger', price: '₹149', image: 'https://cdn.sundrop.in/og.jpg' });
  });
  it('parses the Shopify product feed with compare-at prices', () => {
    const feed = { products: [{ title: 'Fizz', handle: 'fizz', body_html: '<p>Zero sugar.</p>', images: [{ src: 'https://cdn.shopify.com/a.jpg' }], variants: [{ price: '79.00', compare_at_price: '99.00' }] }, { title: 'No image', variants: [] }] };
    const ps = parseShopifyProducts(feed, 'https://shop.in/');
    expect(ps).toHaveLength(1);
    expect(ps[0]).toMatchObject({ title: 'Fizz', price: '₹79', oldPrice: '₹99', url: 'https://shop.in/products/fizz', description: 'Zero sugar.' });
  });
  it('keeps ad colours readable', () => {
    expect(adSafe('#fefefe')).toBe('#c2410c');
    expect(inkFor('#111111')).toBe('#fff8ec');
    expect(inkFor('#f5d90a')).toBe('#161412');
  });
  it('drafts copy only from the brand’s own words and leaves gaps visible', () => {
    expect(benefitsFrom('Real fruit. Zero added sugar! Lightly sparkling', 3)).toEqual(['Real fruit', 'Zero added sugar', 'Lightly sparkling']);
    const kit = sampleKit();
    const offer = draftAd('offer-drop', kit, kit.products[0]);
    expect(offer.offer).toBe('20% OFF');
    expect(percentOff('₹100', '₹90')).toBe('');
    const ps = draftAd('problem-solution', kit, kit.products[0]);
    expect(ps.problem).toBe('Add the problem it solves');
    for (const t of ['product-reveal', 'offer-drop', 'problem-solution'] as const) expect(previewUrl(t, draftAd(t, kit, kit.products[0]))).toMatch(new RegExp('^/ad-templates/' + t + '/index\\.html\\?preview#'));
    expect(previewUrl('offer-drop', {}, { paused: true })).toBe('/ad-templates/offer-drop/index.html?preview&paused&at=4.5#%7B%7D');
    expect(previewUrl('offer-drop', {}, { paused: true, at: 2 })).toContain('&paused&at=2#');
  });
});

describe('brand fetch guard', async () => {
  const { assertPublicUrl } = await import('@/lib/server/brand-fetch');
  it('accepts public https sites and upgrades http', () => {
    expect(assertPublicUrl('sundrop.in').toString()).toBe('https://sundrop.in/');
    expect(assertPublicUrl('http://shop.sundrop.in/x#y').toString()).toBe('https://shop.sundrop.in/x');
  });
  it.each(['localhost', 'http://127.0.0.1', 'https://10.0.0.1', 'https://[::1]/', 'https://a.local', 'https://user:pw@site.com', 'https://site.com:8080', 'ftp://site.com', 'https://1.2.3.4.nip.io', 'intranet'])('refuses %s', u => {
    expect(() => assertPublicUrl(u)).toThrow();
  });
});

describe('creator hook', async () => {
  const { draftAd, presenters, presenterFor, sampleKit: kitOf, adTemplates } = await import('@/lib/brand-kit');
  it('drafts a presenter ad from the brand’s own words with a stable AI presenter', () => {
    const kit = kitOf();
    const ad = draftAd('creator-hook', kit, kit.products[0]);
    expect(presenters).toContain(ad.presenter);
    expect(presenterFor('Sundrop')).toBe(presenterFor('Sundrop'));
    expect(ad.hook).toBe('Your 4 pm slump just met its match');
    expect(ad.line2).toBe('Real fruit, zero added sugar');
    expect(adTemplates.find(t => t.id === 'creator-hook')?.job).toMatch(/AI/);
  });
});

describe('motion templates', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  const { adTemplates, draftAd, sampleKit: kitOf } = await import('@/lib/brand-kit');
  it.each(adTemplates.map(t => t.id))('%s declares every editable field and ships its own assets', id => {
    const dir = 'services/media-worker/templates/' + id;
    const html = readFileSync(dir + '/index.html', 'utf8');
    const declared = (JSON.parse(html.match(/data-composition-variables='([^']*)'/)![1]) as { id: string; maxLength?: number }[]);
    for (const f of adTemplates.find(t => t.id === id)!.fields) {
      const d = declared.find(x => x.id === f.id);
      expect(d, f.id).toBeTruthy();
      expect(d!.maxLength, f.id).toBe(f.max);
    }
    for (const a of ['gsap.min.js', 'preview.js', 'product.webp', 'logo.svg']) expect(existsSync(dir + '/assets/' + a), a).toBe(true);
    if (html.includes('Archivo Black')) expect(existsSync(dir + '/assets/ArchivoBlack-Regular.ttf')).toBe(true);
  });
  it('drafts the new formats from the brand’s own words and leaves gaps visible', () => {
    const kit = kitOf();
    const facts = draftAd('fact-sheet', kit, kit.products[0]);
    expect(facts.headline).toBe('The truth about Blood Orange Fizz');
    expect(facts.fact1).toBe('Real fruit, zero added sugar');
    expect(facts.fact4).toBe('Add a fact');
    expect(facts.trust).toBe('');
    expect(draftAd('expect-reality', kit, kit.products[0]).expectation).toBe('Add the expectation');
    expect(draftAd('chalk-talk', kit, kit.products[0]).word.length).toBeLessThanOrEqual(10);
  });
  it('opens the expectation-vs-reality still once the pile has landed', async () => {
    const { previewUrl } = await import('@/lib/brand-kit');
    expect(previewUrl('expect-reality', {}, { paused: true })).toContain('&paused&at=7#');
    expect(previewUrl('fact-sheet', {}, { paused: true })).toContain('&paused&at=4.5#');
  });
});
