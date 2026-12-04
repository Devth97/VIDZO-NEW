# Launch fewer videos, keep four channels

Pick four channels that share one engine for rendering charts, maps and diagrams. Two English channels aimed at global viewers carry the revenue: business and economics case studies, and science, space and "what if". Two Hindi or Hinglish channels for India carry the reach: personal finance and the Indian economy, and maps, geography and history/GK.

Do not launch at 4 videos a day per channel. No YouTube rule caps uploads. The danger is the overall pattern. One person running four channels on a shared template, a shared TTS voice and machine-regular scheduling, at 16 videos a day, matches almost word for word what YouTube's "inauthentic content" policy calls non-monetizable. It also matches the "high volumes of similar content" language in the Spam policy. Google's published research describes detecting exactly this and terminating whole clusters of related channels. Under the circumvention policy, one termination can take down all four channels.

The tooling is not the bottleneck:
- **Uploading is cheap and solved.** Zernio costs about $12/month for four channels. YouTube's default API project now allows 100 uploads a day, and uploads from unaudited projects are no longer forced to private.
- **The ₹30,000 GCP credit is probably a 90-day Free Trial credit.** If so, it cannot pay for Gemini at all on accounts that signed up on or after 16 Nov 2026. Spend it on Cloud TTS for Hindi and on overflow rendering.
- **Claude subscriptions only cover interactive use.** Running Claude Code unattended from cron breaches the Consumer Terms unless you go through API billing.

The plan below starts two channels at a sustainable pace and adds the other two once the pipeline is stable. It aims at YouTube's new bar for new applicants from 1 Feb 2027: 8,000 watch hours in 365 days (or 20M Shorts views in 90 days) plus 1,000 subscribers. Videos per day is the wrong target.

## Two English revenue channels plus two Hindi reach channels

Audience country matters more than niche:
- **RPM in India runs about $0.46 against $10.81 in the US** (Lenostube data cited by [upGrowth](https://upgrowth.in/youtube-cpm-in-india-complete-guide/)).
- An advertorial survey of India-registered faceless channels estimated about **$0.39 RPM for a Hindi moral-stories channel with 89% Indian viewers**. It estimated **$2.63–$5.10 for English engineering and world-affairs explainers with large US audiences** ([ThePrint/ANI](https://theprint.in/ani-press-releases/indian-faceless-youtube-channels-show-wide-earnings-gap-ahead-of-new-monetization-rules/3041176/)). These are unaudited estimates.

The most transparent niche dataset covers 300 monetized channels. It puts **Education & Science at a $10.22 median RPM, with a range of $2.31–$19.50** between the 25th and 75th percentiles. Business & Finance sits at $2.01 (from fewer than 10 channels) and Kids at $0.33 ([AIR Media-Tech](https://air.io/en/youtube-glossary/what-is-youtube-rpm-full-breakdown)). The finance figures of $20–$50 on vendor blogs have no stated method and should be ignored.

For India-facing content, upGrowth estimates **₹100–150 RPM for finance and ₹80–120 for education**, the top Indian categories ([upGrowth](https://upgrowth.in/youtube-cpm-in-india-complete-guide/)). Hindi gives up revenue per view in exchange for audience size: YouTube says regional-language viewing in India is growing about 100% a year, and Hindi is the most-watched language ([KrASIA](https://kr-asia.com/youtube-india-claims-60-of-its-users-come-from-smaller-towns); [Inc42](https://inc42.com/buzz/youtube-achieves-265-mn-users-per-month-credits-vernacular-content-for-growth-in-india)).

The four niches were also chosen for what the tools can make. Charts, maps, timelines, diagrams and procedural simulations render well from code in HyperFrames. True crime, health, travel, food and product reviews need real footage or a presenter, or carry policy risk. True crime runs into violence ad-suitability limits ([YouTube Help](https://support.google.com/youtube/answer/6162278?hl=en)). Health runs into medical-misinformation strikes ([YouTube Help](https://support.google.com/youtube/answer/13813322?hl=en)). Kids content has the lowest RPM. Generic "AI facts" Shorts are both crowded and the main target of the inauthentic-content rule.

| # | Channel | Language and audience | Format | Planning RPM | Example titles |
|---|---|---|---|---|---|
| 1 | Business and economics case studies | English; US, UK, Canada, Australia, English-speaking India | Long-form 10–15 min, plus Shorts cut from it | ~$3–8 (inferred) | "Why Costco Makes Almost No Money on What It Sells"; "The Economics of Airline Seats: Why Prices Change Every Hour"; "What Actually Happens When a Bank Fails"; "The Rise and Fall of the Shopping Mall, in 10 Charts" |
| 2 | Science, space and "what if" | English; US and global | Long-form 8–12 min, plus Shorts with procedural visual hooks | Wide: ~$2–19 (Education & Science band) | "What If the Moon Were Twice as Close?"; "How GPS Needs Einstein to Work"; "What If Earth Stopped Spinning for One Second?"; "How Big Is a Black Hole, Really? A Scale Journey" |
| 3 | Personal finance and the Indian economy | Hindi/Hinglish; urban and semi-urban Indians aged 18–35 | Long-form 8–12 min, plus 4–5 Shorts a week | ~₹100–150 (estimate); peaks around the Union Budget | "SIP vs FD: 10 साल बाद असली फर्क"; "RBI repo rate बदलने से आपकी EMI क्यों बदलती है"; "New vs Old Tax Regime: सरल गणित"; "UPI free है, तो PhonePe/GPay पैसे कैसे कमाते हैं?" |
| 4 | Maps, geography and history/GK | Hindi; students preparing for UPSC, SSC and state-PSC exams, plus general-knowledge viewers | Shorts-led (40–60 s), plus 1 long-form a week | ~₹80–120 (estimate) | "भारत का नक्शा ऐसा क्यों दिखता है?"; "Himalaya ना होते तो भारत कैसा होता?"; "Suez Canal बंद हो जाए तो India पर क्या असर?"; "Monsoon कैसे काम करता है: 5 मिनट में" |

The titles and RPM bands for each channel are the research team's inferences. Nobody has checked them against search volume, so run vidIQ or TubeBuddy and Google Trends checks before production.

**Channels 1 and 3 share the finance-chart engine, and channels 2 and 4 share the diagram-and-map engine.** That sharing is the main efficiency in the portfolio.

There is one trap. Each Hindi script has to be genuinely adapted, with Indian examples, ₹ amounts, the RBI and the Budget, not translated from an English script. Each channel's visual identity also has to differ, because shared templates are exactly what triggers the inauthentic-content rule (below).

The Hindi finance channel carries two extra risks:
- **YouTube policy.** Its July 2026 clarification names **AI personas giving financial advice** as non-monetizable ([TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/); [YPP policies](https://support.google.com/youtube/answer/1311392?hl=en)). Present it as education built around charts, not as a "host" giving tips. Add a disclaimer and never give stock calls.
- **SEBI rules on finfluencers.** These were not researched and need checking before launch.

Regional languages beyond Hindi (Tamil, Telugu, Malayalam) are a later option. No measured RPM data exists for them.

## Sixteen uploads a day matches YouTube's definition of non-monetizable

Since 15 July 2025, YouTube Partner Program (YPP) content must "not be mass-produced, generic, repetitive, or manipulative". The policy lists as ineligible "AI-generated content made with generic or unoriginal templates giving the impression of mass production". It also lists "image slideshows, templated storylines, or scrolling text with minimal or no narrative, commentary, or educational value" ([YouTube monetization policies](https://support.google.com/youtube/answer/1311392?hl=en)).

On 16 July 2026, YouTube grouped this into three categories:
1. Generic or template-based content.
2. "Off-putting" content designed to distress or manipulate viewers.
3. AI personas on finance, legal or health topics.

Its trust-and-safety chief said channels with "too much" such content cannot monetize, and gave no number for what "too much" means ([TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)).

The separate Spam policy forbids "using automated tools or AI to churn out high volumes of similar content with minimal changes". It also covers "coordinated networks of channels", and its penalties run up to termination ([YouTube Spam policy](https://support.google.com/youtube/answer/2801973?hl=en-gb)).

AI itself is not the problem. The policy explicitly allows "using AI to edit your video scripts or generate a unique background visual". It also allows a shared intro and outro if "the bulk of your content is different" ([YPP policies](https://support.google.com/youtube/answer/1311392?hl=en)). No policy bans TTS voices. YouTube ships its own AI dubbing, and cloning your own voice does not even need disclosure ([eWeek](https://www.eweek.com/news/youtube-responds-to-ai-concerns/); [disclosure help](https://support.google.com/youtube/answer/14328491)).

Enforcement is selective but real, and it works at the level of whole channels and clusters:
- **In January 2026, about 16 large AI-slop channels with 35M combined subscribers were terminated or wiped** ([Tubefilter](https://tubefilter.com/2026/01/29/youtube-ai-slop-channel-crackdown-bans/)).
- **A published Google research system clusters accounts by shared template, origin script or API.** It flags "non-human publishing frequency" and reportedly terminated **130,000 channels in 50,000 clusters over six months**. Google has not confirmed that this system is deployed ([Fstoppers](https://fstoppers.com/artificial-intelligence/how-google-machine-terminated-130000-ai-slop-youtube-channels-six-months-903645)).
- **The circumvention policy forbids anyone with a terminated channel from using or creating other channels** ([YouTube Help](https://support.google.com/youtube/answer/2802168)). Four channels with one owner therefore share their fate.

Faceless educational niches have held up better than broad ones. Some faceless operators have started hiring on-camera hosts ([TNW](https://thenextweb.com/news/youtube-ai-slop-crackdown-faceless-creators-collateral-damage)).

Volume adds little that counts:
- **Notifications cap out at three.** YouTube sends subscribers a notification for at most three uploads per channel per day ([Social Media Today](https://www.socialmediatoday.com/news/youtube-answers-common-questions-on-video-discovery-and-distribution/588415/)), so a fourth daily upload gets no notifications.
- **Shorts earn almost nothing from Indian viewers.** Shorts pay about 3–14% of long-form RPM, and Shorts watched in India pay about **$0.008 per thousand views** ([AIR Media-Tech](https://air.io/en/monetization/what-rpm-can-you-expect-from-shorts-in-2025)).
- **From 1 Feb 2027, Shorts revenue sharing needs 10M qualified Shorts views in the last 90 days** ([YouTube Blog](https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/)).

vidIQ's study of 10M channels does show growth rising with upload frequency. The data is correlational, and frequency does not rescue videos viewers do not want ([vidIQ](https://vidiq.com/es/research/youtube-upload-frequency-study/)).

The deciding constraint is human. Sixteen fact-checked, distinct videos a day is not a realistic review load for one person. Unreviewed output risks both the inauthentic-content rule and misinformation strikes.

The 2027 YPP change makes long-form watch time the goal. From 1 February 2027, new applicants need **1,000 subscribers plus 8,000 watch hours in 365 days, or 20M Shorts views in 90 days**. Channels launched in December 2026 will not reach the old 4,000-hour bar before then ([YouTube Blog](https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/); [YPP overview](https://support.google.com/youtube/answer/72851)).

At a 10-minute average view duration, 8,000 hours is about 48,000 long-form views. YouTube reviews the channel "as a whole", typically within a month, so every templated video in the back catalogue counts as evidence against the application.

The defensible pace is 1–2 long-form videos plus 3–7 Shorts per channel per week. That comes to roughly **2–4 uploads a day across the four channels**, and the full 16 a day only if quality reviews keep passing. Stagger publish times, never cross-post between channels, and give each channel its own voice and visual style.

## Upload plumbing is cheap and no longer quota-bound

Zernio is the March 2026 rebrand of Late (getlate.dev); the API and keys are unchanged ([Zernio rebrand](https://zernio.com/rebrand)).

- **Pricing:** two accounts free, then **$6 per account a month**. Four channels cost **about $12/month**, with unlimited posts ([Zernio pricing](https://zernio.com/pricing.md)).
- **Channels:** each YouTube channel is a separate profile. A Brand Account channel needs owner or manager access through Google's account chooser. Manager access granted only inside YouTube Studio is not enough ([Zernio docs](https://docs.zernio.com/platforms/youtube)).
- **Fields and scheduling:** it accepts title (100 characters), description (5,000), tags, thumbnail, category, privacy, made-for-kids and playlists. It schedules with `scheduledFor` by uploading as private and letting YouTube publish at the set time.
- **Shorts:** detected from duration and aspect ratio. Zernio's marketing still says 60 seconds, while YouTube allows up to 3 minutes, so test before relying on longer Shorts.
- **AI disclosure:** the docs mention "AI disclosure flags" but document no field for them. Until Zernio confirms one, set the altered/synthetic flag in YouTube Studio or through `status.containsSyntheticMedia` with your own `videos.update` call ([YouTube API revision history](https://developers.google.com/youtube/v3/revision_history)).
- **Unconfirmed:** Zernio implies, without saying so, that uploads run through its own Google project. Ask it how quota and queueing work before committing.

If you would rather self-host, the YouTube Data API now makes that easy:
- **Upload cost dropped.** On 4 Dec 2025 an upload's cost fell from about 1,600 units to about 100.
- **Uploads got their own quota.** Since 1 Jun 2026, a default project gets **100 `videos.insert` calls a day** in a dedicated bucket, plus 10,000 units for everything else ([Getting Started](https://developers.google.com/youtube/v3/getting-started); [revision history](https://developers.google.com/youtube/v3/revision_history)).
- **Sixteen uploads a day fits easily.** Thumbnails and playlist inserts at 50 units each add about 1,600 units, well inside the 10,000.
- **No more private-only lock.** On **2 Nov 2026, YouTube lifted the rule that kept uploads from unaudited projects private**, so public and unlisted uploads no longer need an audit ([Quota and Compliance Audits](https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits)).
- **Some guides are out of date.** Zernio's own blog still quotes "about 6 uploads a day" and is wrong on both points above.
- **One gap remains:** whether an OAuth app in "Testing" status expires refresh tokens (commonly reported as after 7 days). Check that before building, because an expiring token would silently break scheduled uploads.

The real ceiling is YouTube's own: **a per-channel 24-hour upload limit, not published, that counts desktop, mobile and API uploads together** and varies with channel history ([YouTube Help](https://support.google.com/youtube/answer/57407?hl=en-GB)). Phone-verify each channel so it can upload videos longer than 15 minutes ([YouTube Help](https://support.google.com/youtube/answer/71673)). Raise volume gradually on new channels.

## GCP credits likely expire in 90 days and cannot buy Gemini

This is the finding most likely to change the plan. Google's docs say the **$300 Free Trial Welcome credit expires 90 days after sign-up** and cannot be extended. For accounts that signed up or upgraded **on or after 16 Nov 2026**, it **cannot pay for Gemini platform (formerly Vertex AI) services, Gemini API use in AI Studio, or partner models** ([GCP Free Trial docs](https://docs.cloud.google.com/free/docs/free-cloud-features)). Trial accounts also cannot attach GPUs.

The credit still covers ordinary Cloud services: Cloud Text-to-Speech, Cloud Run, Cloud Storage and Speech-to-Text. Check Billing > Credits to see whether your ₹30,000 is this trial credit or a promotional credit with different terms, and note its expiry date. Set a budget alert so charges never fall through to your card.

The best use of the credit, assuming it is the trial:
- **Hindi voice:** Cloud TTS (Chirp 3 HD).
- **Rendering overflow:** Cloud Run jobs for the long explainers.
- **Storage:** Cloud Storage for the asset archive.

Use the Gemini API's free tier for automated script checks rather than counting on credits for it. Avoid Veo-style generated video. **At about $0.40 per second of footage, generated b-roll would spend the entire credit in about three days** (third-party Veo pricing, [imagine.art](https://www.imagine.art/blogs/Google-Veo-3.1-pricing)).

For voice, use **Kokoro for English: it costs nothing per minute, is Apache-2.0 licensed for commercial use, and runs about 1.6× faster than real time on a CPU** ([Kokoro model card](https://huggingface.co/hexgrad/Kokoro-82M); [CPU benchmark](https://raw.githubusercontent.com/gauravvij/kokoro-tts-vs-supertonic-3-tts/main/results/benchmark_report.md)). Kokoro officially supports Hindi, but nobody has documented its Hindi quality, so listen to samples first. It has no Malayalam ([GitHub](https://github.com/hexgrad/kokoro)).

For Hindi production voices, Gemini 3.8 Flash TTS and Chirp 3 HD cost about a tenth of ElevenLabs:
- **Gemini 3.8 Flash TTS:** $0.00225 per 10 seconds through 2026, doubling from 1 Jan 2027 ([Gemini pricing](https://aistudio.google.com/docs/pricing)).
- **Chirp 3 HD:** about $30 per million characters ([Cloud TTS pricing](https://cloud.google.com/text-to-speech/pricing)).
- **ElevenLabs:** about $0.17 a minute of overage on the Pro and Scale plans ([ElevenLabs pricing](https://elevenlabs.io/pricing)). It is worth paying for only on a few showcase videos.

The table assumes about 1,000 characters of script per minute of narration and converts at ₹86 to the dollar.

| Voice option | 1-min Short | 10-min explainer | Can GCP trial credit pay? |
|---|---|---|---|
| Kokoro (local) | ₹0 | ₹0 | Not needed |
| Gemini 3.8 Flash TTS, 2026 price | ~₹1.2 | ~₹12 | No; use the free tier or a separate payment |
| Gemini 3.8 Flash TTS, 2027 price | ~₹2.3 | ~₹23 | No |
| Chirp 3 HD | ~₹2.6 | ~₹26 | Yes |
| ElevenLabs Multilingual/v3 | ~₹14 | ~₹142 | No |

A lean stack costs about **₹3–3.5 per video** in compute and script checks: Kokoro, laptop rendering and a Gemini Flash script check. Adding Chirp voice, generated stills and Cloud Run rendering raises that to about ₹20 per Short and ₹82 per explainer, so the credit would run out in roughly 44 days at 16 videos a day.

Captions are best built by forced alignment. Align Whisper's word timestamps against the script you already have, rather than transcribing from scratch. Whisper is weak on Indian languages, and its text normalizer badly distorts Malayalam ([arXiv 2412.19785](https://arxiv.org/html/2412.19785v1); [arXiv 2409.02449](https://arxiv.org/pdf/2409.02449v1.pdf)).

Rendering on the laptop is plausible but unproven. HyperFrames captures frames from headless Chrome. One review that has since gone offline measured about **6 minutes of rendering per minute of 1080p video**, and the `--workers auto` setting roughly halves that ([HyperFrames rendering guide](https://hyperframes.heygen.com/guides/rendering)). That puts 64 video-minutes a day at roughly 3–6 hours of overnight rendering. Benchmark it on your machine before committing. Bang Motion and claude-drawing-skill were not covered by this research.

## Claude subscriptions cover interactive work only

Anthropic's Consumer Terms (Section 3.7) forbid accessing the service "through automated or non-human means, whether through a bot, script, or otherwise" except through an API key ([Consumer Terms](https://www.anthropic.com/legal/consumer-terms)). Since **15 June 2026, programmatic use (the Agent SDK, headless `claude -p` and third-party tools) draws on a separate monthly credit equal to the plan fee**. Usage beyond that credit is billed at API rates ([The Register](https://www.theregister.com/ai-ml/2026/05/14/anthropic-tosses-agents-into-the-api-billing-pool/5240748)).

So the two subscriptions are for a human at the keyboard. Any cron-driven script generation must run on metered API billing with a spending cap.

Anthropic assigns you its rights in outputs, so commercial use of scripts and code is fine. Outputs can be used for training unless you opt out ([Consumer Terms](https://www.anthropic.com/legal/consumer-terms)).

Holding two accounts is not explicitly forbidden. The Terms prohibit sharing credentials and making your account available to anyone else. A second-hand report quotes an Anthropic employee as saying multiple Max accounts are allowed, while reselling is not ([DEV Community](https://dev.to/vainamoinen/two-multi-account-claude-code-architectures-one-anthropic-accepts-one-they-ban-2om7)). One blog quotes a ban on multiple accounts used to get around limits, but that wording is not in the current Terms ([usagebar](https://usagebar.com/blog/can-i-have-two-claude-pro-accounts)).

The low-risk pattern is to give each account distinct work on its own laptop. Avoid scripted switching between accounts whenever one hits its limit.

Capacity is adequate if Claude fills templates rather than writing every composition from scratch. Anthropic's August 2025 estimates put Pro at **40–80 Sonnet-hours a week** and Max 5x at 140–280 ([TechCrunch](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/)). At 15–30 minutes of active Claude time per video, 112 videos a week needs 28–56 model-hours. Two Pro-level plans cover that, and Max covers it comfortably. Check your current limits with `/usage`, because a reported late-2026 rename of the plan tiers is unconfirmed.

Antigravity runs Gemini 4 models on a weekly quota (free tier) or a 5-hour refresh with a weekly cap (Google AI Pro) ([Antigravity plans](https://antigravity.google/docs/plans)). Users report multi-day lockouts ([Google AI forum](https://discuss.ai.google.dev/t/google-ai-pro-antigravity-quota-shows-multi-day-lockouts-instead-of-5-hour-reset/130202)), so keep it off the critical path.

The practical split, with git as the coordination point (one branch or dated folder per day):
- **Laptop A (monthly plan):** the render node. It runs Kokoro, HyperFrames renders, Whisper alignment and QA, and fixes broken renders interactively.
- **Laptop B (annual plan):** batch-writes the day's scripts and scene JSON, and maintains the per-channel templates.
- **Antigravity:** research briefs, alternative hooks, Hindi drafts and independent fact-checks.

## A 90-day plan tied to watch hours, not upload count

The schedule, metrics and kill thresholds below are judgment calls built on the policy and YPP facts above. YouTube publishes no benchmarks for them.

| Phase | Actions | Success metrics | Kill or pivot triggers |
|---|---|---|---|
| **Week 1** | Check the GCP credit type and expiry, and set a budget alert. Create four Brand Account channels and phone-verify them. Connect Zernio and test a Short over 60 s and the AI-disclosure field. Benchmark HyperFrames render minutes per video-minute on laptop A. Listen to Kokoro and Chirp Hindi samples. Run keyword and Trends checks on all 40 titles. Check SEBI finfluencer rules. | Pipeline produces one finished 10-min explainer in under about 3 hours of human time | Rendering takes over ~10 min per video-minute: shift long renders to Cloud Run |
| **Weeks 2–4** | Launch Channels 1 (English business) and 3 (Hindi finance) only. Each publishes 2 long-form a week plus 1 Short a day cut from them, with distinct visual identities, a human fact-check of every script and staggered publish times. | Average view duration ≥ 35–40% on long-form; Shorts pulling views to long-form; zero policy warnings | Any spam or inauthentic-content warning: halt volume and audit the templates |
| **Month 2** | Add Channels 2 (science) and 4 (Hindi maps). Raise Channels 1 and 3 to 2–3 long-form a week only if retention holds. Spend the trial credit before day 90 on Chirp voice and render overflow. | Combined ~2–4 uploads a day. Long-form watch hours on track toward 8,000 in 12 months (roughly 670 a month per channel by month 3). | A channel below ~100 subscribers and ~1,000 long-form views after 8 weeks: change the format or niche before adding volume |
| **Month 3** | Double down on whichever two channels lead on watch hours a month. Consider pushing toward the 16/day ceiling only where retention and policy health hold, and keep every upload distinct. | Clear leaders on track for 1,000 subscribers and 8,000 hours within 9–12 months | Channel-level demonetization or a strike on any channel: drop that channel's cadence immediately, since circumvention exposes all four |

## Conclusion

The question has flipped since 2024. The tools now make volume nearly free: uploads cost almost nothing in quota, English narration costs nothing, and rendering fits overnight on one laptop. Because volume costs nothing, YouTube treats it as a warning sign. The binding constraints are YouTube's judgment of creative intent, the doubled 2027 YPP bar, and the single owner shared by all four channels. Claude capacity, API quota and voice cost are not the limits.

The portfolio's real advantage is the shared rendering engine for charts, maps and diagrams. It pays off when it produces visibly different, well-researched explainers on four channels with their own identities, not when it produces 16 similar uploads a day. Three facts would most change this plan: the actual scope and expiry of the GCP credit, measured render throughput on the laptop, and whether Zernio exposes an AI-disclosure field. Settle all three in week one.
