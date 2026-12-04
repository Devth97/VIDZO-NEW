import 'server-only';
import { HttpError } from './errors';
import { parseBrandHtml, parseShopifyProducts, type BrandKit } from '@/lib/brand-kit';

const MAX_BYTES = 1_500_000;
const TIMEOUT_MS = 8000;

/** Public https sites only: no IP literals, local names, credentials or odd ports. */
export function assertPublicUrl(raw: string): URL {
  let u: URL;
  try { u = new URL(/^https?:\/\//i.test(raw.trim()) ? raw.trim() : 'https://' + raw.trim()); } catch { throw new HttpError(400, 'Enter a website address like yourbrand.com.', 'bad_url'); }
  if (u.protocol === 'http:') u.protocol = 'https:';
  const host = u.hostname.toLowerCase();
  const blocked = u.protocol !== 'https:' || u.username || u.password || (u.port && u.port !== '443')
    || !host.includes('.') || /^[\d.]+$/.test(host) || host.includes(':') || host.startsWith('[')
    || /(^|\.)(localhost|local|internal|intranet|lan|home|corp|test|example|invalid|localdomain)$/.test(host)
    || /(^|\.)(nip\.io|sslip\.io|xip\.io|localtest\.me)$/.test(host);
  if (blocked) throw new HttpError(400, 'Use your brand’s public https website.', 'bad_url');
  u.hash = '';
  return u;
}

async function get(url: URL, accept: string, hops = 3): Promise<{ url: URL; text: string; type: string }> {
  const res = await fetch(url, { redirect: 'manual', headers: { accept, 'user-agent': 'VidzoBrandKit/1.0 (+https://vidzo.tech)' }, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (res.status >= 300 && res.status < 400) {
    const next = res.headers.get('location');
    if (!next || hops <= 0) throw new HttpError(422, 'That site redirected too many times.', 'fetch_failed');
    return get(assertPublicUrl(new URL(next, url).toString()), accept, hops - 1);
  }
  if (!res.ok) throw new HttpError(422, `That site answered ${res.status}. You can fill the brand kit by hand.`, 'fetch_failed');
  const reader = res.body?.getReader();
  let size = 0; const chunks: Uint8Array[] = [];
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BYTES) { await reader.cancel(); break; }
    chunks.push(value);
  }
  const buf = new Uint8Array(Math.min(size, MAX_BYTES)); let o = 0;
  for (const c of chunks) { buf.set(c.subarray(0, buf.length - o), o); o += c.length; if (o >= buf.length) break; }
  return { url, text: new TextDecoder().decode(buf), type: res.headers.get('content-type') ?? '' };
}

/** Reads a brand's public homepage (and Shopify's public product feed, when there is one). */
export async function extractBrand(raw: string): Promise<BrandKit> {
  const start = assertPublicUrl(raw);
  let page;
  try { page = await get(start, 'text/html'); } catch (e) { if (e instanceof HttpError) throw e; throw new HttpError(422, 'Couldn’t reach that site. You can fill the brand kit by hand.', 'fetch_failed'); }
  if (!/html/i.test(page.type)) throw new HttpError(422, 'That address isn’t a web page.', 'fetch_failed');
  const kit = parseBrandHtml(page.text, page.url.toString());
  if (/cdn\.shopify\.com|Shopify\.theme|shopify-section/i.test(page.text)) {
    try {
      const feed = await get(new URL('/products.json?limit=24', page.url), 'application/json', 1);
      const currency = page.text.match(/Shopify\.currency\s*=\s*\{[^}]*"active"\s*:\s*"([A-Z]{3})"/)?.[1] ?? 'INR';
      const products = parseShopifyProducts(JSON.parse(feed.text), page.url.toString(), currency);
      if (products.length) kit.products = products;
    } catch { /* the homepage result still stands */ }
  }
  kit.products = kit.products.slice(0, 24);
  return kit;
}
