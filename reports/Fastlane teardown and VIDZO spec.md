# Fastlane public teardown → VIDZO original spec

Date: 2026-12-04. Sources: public pages on fastlane.ai (home, /pricing, /for/shopify-ecommerce, /platform, /terms, /blog), plus third-party coverage on [Product Hunt](https://www.producthunt.com/products/fastlane-3), [Kompozy](https://kompozy.io/reviews/fastlane) and [MarTech Edge](https://martechedge.com/news/fastlane-launches-senna-ai-agent-for-end-to-end-marketing-automation). No login, no signup, nothing copied. Fastlane's figures below are its own claims.

**Boundary:** this file maps *what the product category does* so VIDZO can build its own version. VIDZO does not copy Fastlane's code, UI layout, copy, names ("Senna", "Radar", "Blitz"), characters or branding. REA (github.com/morluto/rea) was **not** installed: its setup changes agent configs and this laptop runs Application Control. Reverse-engineering another company's app would also go beyond what their terms allow.

## 1. What Fastlane does (public description)

| Step | Fastlane | Notes |
|---|---|---|
| Onboard | Paste brand URL; pulls products, palette, tone, past ads | Core "magic moment" |
| Research | Scans competitor ads + organic, reviews (Reddit/Amazon) | Ad-library style |
| Concepts | Dozens of concepts per campaign: statics, video, AI UGC, memes, remixes | |
| Approve | Batch approve, then generate | |
| Launch | Bulk push to Meta Ads Manager; organic calendar to TikTok/IG/Shorts/LinkedIn | |
| Measure | Thumbstop, hold rate, CPA, ROAS per creative; winners kept as "memory" | |
| Iterate | Variations from winners | |

Pricing: $29 / $79 / $199 a month; static = 12 credits, video ≈ 16 credits/s (15 s = 240). Credits expire monthly. Trial: 7 days / 50 credits. Terms say non-enterprise customer content may train their models; users must review output before publishing.

## 2. Gaps VIDZO can own

1. **India-first:** INR pricing, Razorpay, UPI, GST invoice. Fastlane is USD-only.
2. **Price before render:** show the exact credit cost and get approval before spending. Credits don't expire for 12 months.
3. **Brand-safe motion ads, cheaply:** HyperFrames templates make most ads for cents of compute; paid AI video is an opt-in upgrade.
4. **Your content stays yours:** no training on customer uploads (a stated policy, not a claim we can't keep).
5. **Done-with-you pilot:** 4 ads for ₹7,999, reviewed by a human, as the wedge (see the domain-niche report).

## 3. VIDZO MVP scope (original design)

**Flow:** Brand kit → Pick products → Choose ad formats → Review scripts → Quote → Render → Download / revise.

| Area | MVP | Later |
|---|---|---|
| Brand kit | URL or manual: name, logo, 2 colours, tone, products (photo, price, 3 benefits) | Auto-scrape Shopify `/products.json` |
| Formats | 3 HyperFrames templates: product reveal, offer/sale, problem→solution; 9:16, 15 s | 1:1 / 4:5, UGC-style AI video (paid provider, capped) |
| Script | Rule-based fill from brand kit; user edits every line | LLM hook variants (needs a paid key, user-approved) |
| Voice | Optional Chirp 3 HD voiceover | More voices, Hindi |
| Quote | Credits per ad shown before render; approval gate | Bulk batch quote |
| Render | Media worker job → R2 → signed download | Variations ×N |
| Billing | Razorpay credit packs | Subscriptions |
| Research | — | Public Meta Ad Library links per competitor |
| Launch | Download only | Meta Marketing API push |
| Analytics | — | Import results CSV, mark winners |

**Not in MVP:** autoposting, warmed accounts, competitor scraping, any performance claims.

## 4. Build order

- **M1 (now):** finish three templates; render locally; worker style `template:<id>` taking a variables file.
- **M2:** app pages for brand kit → formats → script review → quote → render status, using the existing jobs/credits ledger.
- **M3:** Razorpay packs, pilot outreach, then the go/kill test from `VIDZO domain proven revenue niches.md`.
