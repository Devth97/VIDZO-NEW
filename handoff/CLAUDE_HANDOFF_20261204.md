# VIDZO handoff — 2026-12-04

Read `CLAUDE.md` first, then this file. Everything below is on `main` at github.com/Devth97/VIDZO-NEW.

## Direction (decided)

VIDZO is a **brand-ad studio**: paste a brand's website → editable on-brand 15 s vertical ads → quote → render. It competes with Fastlane (fastlane.ai) on: INR pricing via Razorpay, price shown before render, cheap HyperFrames motion ads (paid AI video only as opt-in), customer uploads never used for training. We build our own version and copy none of Fastlane's code, design, wording or names. REA was not used. See `reports/Fastlane teardown and VIDZO spec.md` (incl. the open-source shortlist) and `reports/VIDZO domain proven revenue niches.md` (₹7,999 four-ad pilot, go/kill test).

## Built and pushed

| Piece | Where |
|---|---|
| 3 HyperFrames ad templates (product reveal, offer drop, problem to fix), 1080×1920, 15 s, variable-driven, inside platform safe zones | `services/media-worker/templates/<id>/index.html` |
| Shared template helper: live browser preview via `?preview#<json vars>`, clip visibility, loop | `services/media-worker/templates/_shared/preview.js` (copied into each template's `assets/`) |
| Public copies for the app preview | `public/ad-templates/` — regenerate with `node scripts/sync-ad-templates.mjs` after editing templates |
| Brand-kit parsing + ad drafting (pure, tested) | `src/lib/brand-kit.ts`, `tests/brand-kit.test.ts` |
| Guarded brand fetch (https only, no IPs/local hosts, redirect re-check, 1.5 MB cap) + Shopify `/products.json` | `src/lib/server/brand-fetch.ts`, `POST /api/brand` (signed-in only; disabled in demo mode) |
| Ad studio page: URL → brand kit → 3 live previews → edit copy → credit total | `src/app/(workspace)/ads/page.tsx`, sidebar item "Ad studio" |
| Framing headers: templates allow same-origin framing; everything else stays `DENY` | `next.config.ts` |
| UI/UX Pro Max skill (project-scoped, MIT) | `.claude/skills/ui-ux-pro-max` — run `python -I .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain ux` |

Checks at handoff: `pnpm typecheck` clean, `vitest` 106 passed. Browser-verified in demo mode: sample brand loads and all three previews play. **Not verified:** reading a real website (needs `pnpm dev:local` signed in).

Render a template locally: `cd services/media-worker/templates/<id> && node <hyperframes plugin-cli.mjs> render --workers auto --output <file>.mp4`.

## Done 2026-12-04 (later): Ad studio polish

All seven items below are in (Claude):
- **Previews:** no autoplay. Each card has play/pause, a scrub bar and a time readout, and pauses off-screen. Under reduced motion it shows a still frame with a note.
- **Template messages:** `preview.js` accepts `{vidzo:'play'|'pause'|'seek', t}` from the same-origin parent and posts `{vidzo:'progress', t, d, playing}` back. `?preview&paused&at=4.5` opens on a still.
- **Sample brand** on arrival, with a "Sample brand" banner.
- **Loading:** skeleton cards with `aria-busy` while a site is read; the URL is kept after errors.
- **Stepper:** Brand → Drafts → Render.
- **Editing:** "Edit copy" opens the ad full-width, with a large preview and its fields side by side.
- **Badges:** "15 s · 9:16".
- **Font:** Archivo Black (SIL OFL 1.1) is bundled in `templates/_shared` with `@font-face`. `scripts/sync-ad-templates.mjs` now copies `_shared/*` into every template's `assets/` before syncing to `public/`. The licence is in `licenses/archivo-black-OFL.txt`.
- **Checks:** typecheck clean, 106 tests pass. Browser-checked in demo mode: still frames on load, play advances only the pressed card, and the editor expands full-width.

## Done 2026-12-04 (later): luxe glass theme

The user asked for an elite, luxury, Apple-style look with glassmorphism.
- **Theme:** `src/app/luxe.css`, imported last in `layout.tsx`, so removing the import brings back the earlier look.
- **Look:** porcelain canvas with slow champagne, blush and sage light; frosted-glass panels, sidebar, header and cards (CSS `backdrop-filter`, hairline edge, top highlight); near-black pill primaries; glass pill secondaries; gold eyebrow and focus ring; system SF Pro or Segoe UI Variable type.
- **Astryx:** its tokens are remapped at the end of `astryx-theme.css`.
- **Fallbacks:** solid surfaces under `prefers-reduced-transparency` and in browsers without `backdrop-filter`; no drifting light or shimmer under reduced motion.
- **Fields:** the field rules sit in the `vidzo-base` layer, so Tailwind utilities on a field (like `border-0`) still win.
- **Ad studio:** glass cards with an ink selection ring, product-shot preview frames, glass badge chips, a champagne sample note, shimmer skeletons, and a sticky purchase bar on tablets and up.
- **Not added:** refraction (an SVG displacement filter). It works in Chromium only, so it was left out. `rdev/liquid-glass-react` (MIT) is the candidate if we add it for one hero element.
- **Checks:** typecheck clean, 106 tests pass. Screenshots taken of `/ads` (desktop, phone, editor), `/` and `/projects`.

## Was in progress: polish the Ad studio (user asked for this)

Rules pulled from UI/UX Pro Max, to apply:
1. **No autoplay of three looping previews.** Add play/pause per card; pause off-screen (IntersectionObserver); under `prefers-reduced-motion` show a still frame (≈4.5 s product shot). Control via `postMessage` to the iframe (`preview.js` should accept `{vidzo:'play'|'pause'|'seek', t}` and post back progress for a scrub bar).
2. **No blank first screen.** Load the sample brand on arrival with a clear "Sample brand — paste your site to make it yours" banner.
3. **Loading feedback.** Skeleton cards with `aria-busy` while reading a site; keep the URL in the field after errors.
4. **Stepper** 1 Brand → 2 Drafts → 3 Render.
5. **Focused editing.** "Edit copy" expands that card to full width: big preview left, fields right.
6. **Badges** on previews: "15 s · 9:16".
7. **Preview font.** Templates use "Archivo Black", which the renderer has cached (`~/.cache/hyperframes/fonts/archivo-black`) but browsers don't. Bundle the font file (check its OFL licence) in each template's `assets/` with `@font-face` so preview and render match.

Keep the warm beige editorial look (CLAUDE.md overrides the skill's indigo palette suggestion).

## Next after polish

1. ~~Connect HD rendering~~ **Done.** See "HD rendering" below.
2. Product photo upload for ads (when the site has none); rembg cut-outs in the worker.
3. Voiceover (Chirp 3 HD Charon on GCP credits, or Kokoro).
4. Razorpay packs + pilot outreach.

## HD rendering (Ad studio)

How a render flows:

1. **Quote.** `POST /api/ads/quote` (`src/lib/server/ads.ts`) runs before anything is charged:
   - It keeps only each template's declared variables and checks lengths and colours.
   - It fetches each https picture once and checks it: public hosts only, redirects re-checked, 8 MB, PNG/JPEG/WebP, 4096 px or less.
   - It stores those pictures as assets in a per-brand project, "Ad studio · Brand".
   - It saves a quote with scope `ad`.
   - A logo the worker can't use (SVG, ICO) is replaced by `assets/no-logo.svg`, and the quote says so.
2. **Approve.** `POST /api/ads/render` reserves the credits and creates one job of kind `ad`, with one attempt per ad. The normal runner, retry and settle path does the rest.
3. **Status and download.** Status comes from `GET /api/jobs/<id>`; tasks now carry `outputAssetId`. Download through `GET /api/assets/<id>?download=1`. The `ad` kind has no QA gate.

**Worker template mode:**
- The request is `{mode:"template", template, variables, images}`. Images arrive inline as base64, and the worker fetches nothing.
- The worker validates against the template's own `data-composition-variables`, then runs `hyperframes render --strict-variables`.
- FFmpeg normalises the result to H.264 at 30 fps with silent AAC, and the output is checked against the declared 15 s.
- The Dockerfile copies `templates/` into the image.

**Migration:** `20261204000000_ad_renders.sql` adds `ad` to `quotes.scope`, `jobs.kind` and `assets.kind`. **Apply it to Supabase before going live.**

**Pricing:** `motionAd` in the pricing JSON is the credits per ad. It is 4 in placeholder pricing. Without it, live quotes answer 503.

**Local mode:**
- With `MEDIA_WORKER_URL`, `MEDIA_WORKER_TOKEN` and `MEDIA_WORKER_MODE=sync`, local mode renders real MP4s.
- Without them, it stores a labelled JSON manifest instead.
- To run the worker on Windows, set `MEDIA_WORKER_HYPERFRAMES` to a `.cmd` wrapper around the HyperFrames CLI.

**Tests:** `tests/ads.test.ts`. The real-render test runs only with `VIDZO_TEST_HYPERFRAMES=<cli>`. It passed here: a 15 s, 1080×1920 MP4 rendered in about 40 s, and credits settled.

**Not yet verified:**
- The quote, approve and download UI was not clicked through in a browser. Port 3000 was another session's demo server, and Next allows only one dev server per folder.
- **Worker deployed 2026-12-04:** revision `vidzo-media-worker-00002-jgq`.
  - Location: Cloud Run, project `vidzo-515805`, `us-central1`.
  - URL: `https://vidzo-media-worker-344943560089.us-central1.run.app`
  - Settings: 2 CPU, 4 GiB, concurrency 1, max 2 instances, min 0. The token comes from Secret Manager `media-worker-token`.
  - Checked: a `POST /render` template ad, creator-hook with an inline product photo, returned a valid 15 s 1080×1920 H.264/AAC MP4 in 139 s including cold start. A request without the token gets 401.
- **Still to do before live renders:**
  1. Apply the `ad_renders` migration to Supabase.
  2. Give the app `MEDIA_WORKER_URL`, `MEDIA_WORKER_TOKEN` (from Secret Manager, never pasted in chat) and `MEDIA_WORKER_MODE=sync`.
  3. Set `motionAd` in `VIDZO_PRICING_JSON`.

## Machine notes

- This laptop runs Windows **Smart App Control** (a consumer Windows 11 feature, not company IT); it blocks unsigned tools like Agent Reach. The user decides whether to change it; don't bypass it.
- Use `corepack pnpm …` (plain `pnpm` isn't on PATH in Git Bash). `gcloud.cmd` in PowerShell.
- Left uncommitted on purpose: `AGENTS.md`, `HANDOFF_TO_CLAUDE.md` edits and `handoff/*20261128*`/`*20261125*` files (others' work), `output/`, `public/icon*` files of unknown origin.
