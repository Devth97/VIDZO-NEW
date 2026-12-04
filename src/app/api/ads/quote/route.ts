import { userRoute, body } from '@/lib/server/http';
import { createAdQuote } from '@/lib/server/ads';

/** Prices an Ad studio render. Fetches and checks the brand's images now, so the quote shows exactly what will render. */
export const POST = userRoute(async (req, ctx) => createAdQuote(ctx, await body(req, 64_000)));
