import { userRoute, body } from '@/lib/server/http';
import { extractBrand } from '@/lib/server/brand-fetch';

/**
 * Signed-in users only. Reads one public https page (plus Shopify's public product feed).
 * Hostnames are screened before every hop; a public name that resolves to a private address is not
 * caught here, which is acceptable on Cloudflare Workers (no private network) but worth a DNS check
 * if this ever runs on a server inside a private network.
 */
export const POST = userRoute(async req => {
  const { url } = (await body(req, 2000)) as { url?: unknown };
  return extractBrand(String(url ?? ''));
});
