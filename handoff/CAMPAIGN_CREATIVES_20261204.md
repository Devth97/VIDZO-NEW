# Landing campaign creatives — 4 December 2026

Three original raster assets generated with the built-in image generation tool, then resized to 900 × 1350 WebP for web delivery. Full-resolution PNG masters remain under the local Codex generated_images folder. No competitor images, branding, people or likenesses were used. These are fictional AI-generated campaign concepts, not customer results or product-performance evidence.

## Prompts and direction

- **Product reveal:** photoreal editorial still life of unbranded cobalt glass skincare with a matte silver cap, travertine beside shallow water, afternoon caustics, architectural diagonal shadow, warm ivory plaster. Full bottle visible with copy space; no hands, text, logos or floating objects.
- **Offer drop:** photoreal burgundy over-ear headphones on a cherry-red lacquer block against peach, tactile leather and brushed metal, crisp side-lit shadow, plausible symmetry, full product and copy space. No hands, text or logos.
- **Problem to fix:** photoreal sage travel tumbler on a cream stone cafe table beside canvas and linen, restrained olive foliage and Mediterranean architecture, natural sunlight and grounded contact shadow. No hands, text, logos or straw.

## Integration

`src/lib/ad-showcase.ts` holds the three fictional sample palettes and copy. Landing previews and the selected Ad studio campaign use these same variables. Prices are explicitly preview-only; no invented discounts or performance claims. Photo pixels contain no text; template text remains editable.

Web assets: `public/ad-templates/<template>/assets/showcase-product-reveal-v2.webp`, `showcase-offer-drop-v2.webp`, and `showcase-problem-solution-v2.webp`. Each of the three template folders contains all three photos so switching format inside Ad studio preserves the selected product using the existing relative-asset loader. Source render templates remain unchanged. These website-only assets are not yet wired into the HD worker; HD rendering remains disabled.

Landing previews remain silent, play when visible, stop off-screen and respect reduced motion. Asset masters: `exec-dd1faaa5-b144-458e-9117-355192a82b60.png`, `exec-3b86d735-7823-453a-995e-4a1eb21daed9.png`, `exec-75b3e4e1-9ad4-418c-9da7-eedd856471c4.png` in `C:/Users/KhalandarThameem/.codex/generated_images/01a22064-da47-78d1-bb31-f21f9f3b3196/`.
