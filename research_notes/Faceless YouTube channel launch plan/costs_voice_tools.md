# Production stack economics: voice, GCP credits, rendering, Claude limits (researched 2026-12-02)

Conventions used throughout:
- **Exchange rate: US$1 = ₹86** (an assumption; it matches the user's own "₹30,000 ≈ US$350"). Live rates will differ slightly.
- **Speech length:** about 1,000 characters of script per minute of narration. The Kokoro model card uses this ratio ("1,000 input characters ≈ 1 minute of output") — [Kokoro model card](https://huggingface.co/hexgrad/Kokoro-82M). So a 1-minute Short is about 1,000 characters and a 10-minute explainer about 10,000.
- **Assumed daily mix (my assumption, not sourced):** 10 Shorts of about 1 minute plus 6 explainers averaging 9 minutes, which is **about 64 narrated minutes and 64,000 characters a day**, or about 1.9 million characters over 30 days.
- Figures marked **[UNVERIFIED]** come from model memory or third-party aggregators, because the official page could not be read (several Google pricing pages came back truncated).

## Voice: Kokoro vs ElevenLabs vs Google Cloud TTS / Chirp 3 HD / Gemini TTS

### Takeaway
Kokoro costs nothing per minute, allows commercial use under Apache-2.0, and runs about 1.5–2× faster than real time on a CPU. It is the right default for English. Its Hindi support is official but its quality is untested, and it has no Malayalam. Gemini Flash TTS (about $0.0135/min) and Chirp 3 HD (about $0.03/min) cost roughly 1/10 as much as ElevenLabs (about $0.17/min) and cover Indian languages. ElevenLabs is the premium option and is hard to justify at 64 minutes a day.

### Cited Findings
**Kokoro-82M**
- It has 82M parameters, and its weights are Apache-licensed: "With Apache-licensed weights, Kokoro can be deployed anywhere". The model card lists the license as apache-2.0. v1.0 supports 8 languages and has 54 voices. It was trained only on "permissive/non-copyrighted audio data" — [HF model card](https://huggingface.co/hexgrad/Kokoro-82M)
- The repo's code is Apache-2.0. The supported lang_codes are a (US English), b (UK English), e (Spanish), f (French), **h (Hindi)**, i (Italian), j (Japanese), p (Brazilian Portuguese) and z (Mandarin). **Malayalam is not supported.** It needs `misaki` G2P and `espeak-ng` (a Windows .msi is available), and gives no CPU benchmarks — [GitHub hexgrad/kokoro](https://github.com/hexgrad/kokoro)
- Hosted API prices are under $1 per 1M characters, for example about $0.65/M on Replicate and $0.80/M on DeepInfra (as of April 2025) — [HF model card](https://huggingface.co/hexgrad/Kokoro-82M)
- In a CPU-only benchmark (July 2026), the ONNX build ran at a mean real-time factor (RTF) of 0.64 (about 1.6× real time) and PyTorch at 0.66 — [benchmark report](https://raw.githubusercontent.com/gauravvij/kokoro-tts-vs-supertonic-3-tts/main/results/benchmark_report.md). A Reddit test, as summarized by search, measured RTF about 0.47–0.51 (about 2× real time) on a non-Intel machine — [search summary via bittide](https://bittide.aicompass.dev/article/213f0a6c-be96-402b-8672-c2d9d3cb6029)

**ElevenLabs (official pricing page, fetched Dec 2026)** — [elevenlabs.io/pricing](https://elevenlabs.io/pricing)

| Plan | US$/mo (monthly billing) | Credits per month (about minutes of TTS) | Commercial licence | Extra TTS minute |
|---|---|---|---|---|
| Free | $0 | 10k (~10 min) | Not listed (historically requires attribution, no commercial use) | n/a |
| Starter | $6 | 30k (~30 min) | Included | ~$0.20 |
| Creator | $22 | 121k (~121 min) | Included | ~$0.18 |
| Pro | $99 | 600k (~600 min) | Included | ~$0.17 |
| Scale | $299 | 1.8M (~1,800 min) | Included | ~$0.17 |
| Business | $990 | 6M (~6,000 min) | Included | ~$0.17 |

- On the web, 1 character costs 1 credit. Through the API, Eleven v4, v3 and Multilingual v2 cost 1 credit per character, while Turbo, Flash and v3 Conversational cost 0.5. The page shows a "90" in each plan column, which is probably the language count, but it does not mention Hindi by name. The page parse was flattened, so column alignment is my best reading — [elevenlabs.io/pricing](https://elevenlabs.io/pricing)
- Black Friday offers on the page: Creator at $99 for the first year, and Pro at $445.50 for the first year — [elevenlabs.io/pricing](https://elevenlabs.io/pricing)

**Google Cloud Text-to-Speech**
- Chirp 3 HD costs **$0.00003 per character ($30 per 1M)**, and localized pricing pages show about 1M characters free each month. Instant custom voice costs **$60 per 1M**, with no free tier. Billing counts spaces, newlines and SSML tags (except `<mark>`), and billing must be enabled — [Cloud TTS pricing (search snippets of FR/ES/DE pages)](https://cloud.google.com/text-to-speech/pricing). Whether the 1M figure is the free allowance or a pricing band was ambiguous in the snippets. **[PARTLY UNVERIFIED]**
- Standard costs $4/M (4M free), WaveNet and Neural2 $16/M (1M free), and Studio $160/M. **[UNVERIFIED — model memory; the official page did not render]**

**Gemini TTS (Gemini API pricing page, fetched Dec 2026)** — [aistudio.google.com/docs/pricing](https://aistudio.google.com/docs/pricing)
- Gemini 3.8 Flash TTS costs $0.50 per 1M text input tokens and $9.00 per 1M audio output tokens until 31 Dec 2026, rising to $1.00 / $18.00 from 1 Jan 2027. The page puts that at **$0.00225 per 10 s of audio**, or $0.0045 from 2027. It has a free tier.
- Gemini 3.8 Flash-Lite TTS costs $0.50 in / $6.00 out (2026), doubling in 2027. Gemini 2.5 Flash Preview TTS costs $0.50 / $10.00. Gemini 2.5 Pro Preview TTS costs $1.00 / $20.00 and has no free tier.

### Voice cost per video (calculated; INR at ₹86/$)

| Option | 1-min Short | 10-min video | ~64 min/day | 30 days |
|---|---|---|---|---|
| Kokoro (local) | ₹0 (electricity only) | ₹0 | ₹0 | ₹0 |
| Gemini 3.8 Flash TTS (2026 price) | $0.0135 ≈ ₹1.2 | $0.135 ≈ ₹12 | ~$0.87 ≈ ₹75 | ~$26 ≈ ₹2,250 |
| Gemini 3.8 Flash TTS (2027 price) | $0.027 ≈ ₹2.3 | $0.27 ≈ ₹23 | ~$1.73 ≈ ₹149 | ~$52 ≈ ₹4,470 |
| Chirp 3 HD ($30/M) | $0.03 ≈ ₹2.6 | $0.30 ≈ ₹26 | ~$1.92 ≈ ₹165 | ~$57 ≈ ₹4,950 (about $27 if 1M/month is free) |
| ElevenLabs Multilingual/v3 (1 credit/char) | ~$0.17 ≈ ₹14 | ~$1.65 ≈ ₹142 | ~1,920 min/month: the Scale plan ($299) plus overage, about $320–330/mo ≈ ₹28,000 | |
| ElevenLabs Flash/Turbo (0.5 credit/char, API) | ~$0.08 ≈ ₹7 | ~$0.83 ≈ ₹71 | ~960 min/month: Pro ($99) plus about 360 extra minutes at ~$0.17, about $160/mo ≈ ₹13,800 | |

### Inferences
- **Recommendation:** use Kokoro for English narration because it is free, local and licensed for commercial use. Use Gemini Flash TTS or Chirp 3 HD for Hindi and Malayalam, and for any English voice that needs more emotion. Neither should be paid from GCP trial credits; see the next section. ElevenLabs Creator ($22, about 121 min) is worth having only for a small number of hero videos, not for daily volume.
- At 1.6–2× real time, Kokoro produces 64 minutes of audio in roughly 32–40 minutes of CPU time a day. That is feasible, but it competes with rendering for the CPU, so run TTS before renders.
- Because Kokoro's Hindi voices are few and their quality is undocumented, **listen to a Hindi sample before committing** to Kokoro for a Hindi channel.

### Gaps
- I found no source on Kokoro's Hindi voice quality or on how many Hindi voices it has.
- I found no official page naming ElevenLabs' Hindi or Indian-language quality, or whether Malayalam is in its list of about 90 languages.
- I could not read the official Cloud TTS table, so the Standard, WaveNet, Neural2 and Studio prices and the free tiers are unverified.
- I found no official list of Gemini TTS languages, though they are believed to include Hindi and Malayalam.
- I did not check the Free plan's attribution requirement on the live ElevenLabs page.

## GCP credits: what they can pay for, prices, expiry, and how long ₹30,000 lasts

### Takeaway
**This is the most important finding. If the ₹30,000 is the standard $300 Free Trial "Welcome credit", Google's docs say it expires 90 days after sign-up. For accounts that signed up or upgraded on or after 16 Nov 2026, it also cannot pay for Gemini platform (formerly Vertex AI) services, Gemini API usage in AI Studio, or partner models.** It can still pay for ordinary Cloud services: Cloud TTS (Chirp), Cloud Run, Compute Engine (no GPUs on a trial account), Cloud Storage and Speech-to-Text. The user should check in Billing > Credits whether the credit is a trial or promotional credit, its expiry date, and its service scope.

### Cited Findings
- The $300 Welcome credit is valid for 90 days from sign-up and cannot be paused or extended. Upgrading to a paid account keeps unused credit, but the credit must still be used within the original 90 days — [GCP Free Trial docs](https://docs.cloud.google.com/free/docs/free-cloud-features)
- The credit "can't pay for Gemini platform (formerly Vertex AI) services if you sign up for a trial or upgrade on or after November 16, 2026". It also cannot pay for Gemini API usage in AI Studio, where Google suggests the free tier or a Prepay plan, or for generative-AI partner models offered as a managed API — [GCP Free Trial docs](https://docs.cloud.google.com/free/docs/free-cloud-features)
- A Free Trial account cannot add GPUs to VMs, use Marketplace, request quota increases, or create Windows Server VMs. Upgrading removes these limits — [GCP Free Trial docs](https://docs.cloud.google.com/free/docs/free-cloud-features)
- The Always Free tier (per billing account, per month, with no end date) includes, for Cloud Run (request-based), 2M requests, 360,000 GB-seconds, 180,000 vCPU-seconds and 1 GB of North American egress. It also includes one e2-micro VM in us-west1, us-central1 or us-east1, and 30 GB-months of standard persistent disk — [GCP Free Trial docs](https://docs.cloud.google.com/free/docs/free-cloud-features)
- **Gemini API paid prices per 1M tokens** — [aistudio.google.com/docs/pricing](https://aistudio.google.com/docs/pricing):
  - Gemini 3.1 Pro Preview: $2 in / $12 out (≤200k-token prompts), no free tier.
  - Gemini 3.8 Flash and 3.6 Flash: $0.75 in / $3.75 out until 31 Dec 2026, then $1.50 / $7.50 from 2027. Free tier available.
  - Gemini 3.5 Flash-Lite: $0.30 / $2.50. Gemini 3.1 Flash-Lite: $0.25 / $1.50. Gemini 2.5 Flash-Lite: $0.10 / $0.40.
  - The same page lists images through Nano Banana Pro at $0.134 per 1K/2K image and $0.24 per 4K image, with no free tier. It lists video through "Gemini Omni 1.2 Flash" at about $0.07 per second of 720p video, with no free tier.
  - The page also lists Gemini 4 models, which I did not extract. The page was truncated, and Imagen and Veo rows were not visible.
- **Imagen 4** costs $0.02 per image (Fast), $0.04 (Standard) and $0.06 (Ultra). One aggregator says the Imagen 4 model IDs were discontinued on 30 Jun 2026, and that Google's pages disagree on the dates — [developersdigest model directory](https://www.developersdigest.tech/models/image-generation/google-vertex) **[UNVERIFIED, third-party]**
- **Veo 3.1** costs about $0.40–0.75/s for standard quality and about $0.15/s for Fast — [imagine.art](https://www.imagine.art/blogs/Google-Veo-3.1-pricing). Another source gives $0.20–0.40/s — [llmgateway](https://llmgateway.io/models/veo-3.1-generate-preview/google-vertex). **[CONFLICTING, third-party; the official Vertex pricing page did not render]**
- **Cloud Run (us-central1, Tier 1)** costs about $0.000024 per vCPU-second and $0.0000025 per GiB-second on request-based billing, or about $0.000018 and $0.000002 on instance-based billing. Jobs are billed for task runtime — **[UNVERIFIED, model memory; the official page [cloud.google.com/run/pricing](https://cloud.google.com/run/pricing) did not render]**

### Cost per video under three stacks (calculated, INR at ₹86/$)
Assumes one LLM script check per video (about 20k tokens in and 5k out) and the 10 Shorts + 6 explainers mix.

| Stack | Short | 10-min explainer | Per day (16 videos) | ₹30,000 ($350) lasts |
|---|---|---|---|---|
| **A. Lean/local:** Kokoro voice, laptop render, Gemini 3.8 Flash script check (~$0.034) | ~$0.03 ≈ ₹3 | ~$0.04 ≈ ₹3.5 | ~$0.55 ≈ ₹47 | ~21 months of spend. **In practice it is capped by the 90-day expiry**, and Gemini may not be payable from trial credit at all. |
| **B. Cloud voice + stills:** Chirp 3 HD voice, Gemini Flash check, 3 stills per Short and 10 per explainer at Imagen-class ~$0.04, Cloud Run render (~$0.05 Short / ~$0.20 long, [UNVERIFIED]) | ~$0.23 ≈ ₹20 | ~$0.95 ≈ ₹82 | ~$8 ≈ ₹690 | ~44 days (about 15 days at Nano Banana Pro's $0.134/image) |
| **C. Generative-video B-roll:** stack B plus Veo-class clips (8 s per Short, 30 s per explainer) at ~$0.40/s | ~$3.4 ≈ ₹290 | ~$13 ≈ ₹1,120 | ~$112 ≈ ₹9,600 | **~3 days** |

### Inferences
- **Best use of the credits, assuming a trial credit:**
  1. Spend them before day 90 on things the trial still covers: Chirp 3 HD or other Cloud TTS for Hindi and Malayalam voice tests and production; Cloud Run jobs as overflow rendering for the explainers; Cloud Storage for the asset archive; and possibly Speech-to-Text.
  2. Use the free tier of the Gemini API (Flash, Flash TTS) for script checks, because credits likely cannot pay for it.
  3. Avoid Veo for daily volume, because about $3–13 per video burns the whole credit in days.
  4. Keep a billing budget alert at ₹30,000 so that charges never fall through to the card.
- If the credit is a promotional or partner credit rather than the Free Trial, its scope and expiry can differ, so the user must check the Billing > Credits page.
- The 2027 price doubling for Gemini 3.8 Flash and Flash TTS on the page doubles stack A/B LLM and TTS costs from January.

### Gaps
- I could not read the official Vertex AI pricing page (Imagen, Veo), the Cloud Run pricing page, or the Cloud Storage pricing page.
- I could not determine whether the user's ₹30,000 is a trial or promotional credit, or when it was issued (before or after 16 Nov 2026).
- I found no source on how Indian (INR) billing accounts display the trial credit.

## Rendering throughput: can the laptop render 16 videos a day?

### Takeaway
It probably can if the laptop renders overnight, but that is an estimate. There is no official HyperFrames benchmark. One anecdote puts it at about 6 minutes of rendering per minute of 1080p video with a single worker, and parallel workers roughly halve that. 64 video-minutes a day therefore needs about 3–6.5 hours of rendering on the laptop. Benchmark it on the actual machine before committing.

### Cited Findings
- HyperFrames renders by opening HTML in headless Chrome, seeking frame by frame with `HeadlessExperimental.beginFrame`, capturing screenshots, and encoding them with FFmpeg — [search summary of DEV review / HyperFrames docs](https://hyperframes.heygen.com/guides/rendering)
- In one third-party review, a 30-second 1080p render took about 3 minutes locally, compared with about 25 seconds in Remotion for a simple composition, which is about 6 minutes of rendering per minute of video. No hardware was stated — [DEV Community review (via search snippet; the page now returns 404)](https://dev.to/andrew-ooo/hyperframes-review-heygens-html-to-video-for-ai-agents-170i) **[ANECDOTAL]**
- `hyperframes render --workers auto` on 4 vCPU launches 3 Chrome workers and renders about 2× faster than the single-worker default. `--gpu` "can significantly speed up local encoding". Draft and high quality presets exist — [HyperFrames rendering guide / Vercel template, via search](https://hyperframes.heygen.com/guides/rendering); [Vercel template](https://vercel.com/templates/next.js/hyperframes-on-vercel)
- Remotion publishes no per-minute benchmark. It recommends `npx remotion benchmark`. Its default concurrency is half the system's threads, and too much concurrency makes Chrome throttle — [Remotion performance docs](https://www.remotion.dev/docs/performance); [benchmark CLI](https://www.remotion.dev/docs/cli/benchmark)
- HyperFrames also offers a cloud render on HeyGen's infrastructure — [computingforgeeks](https://computingforgeeks.com/install-hyperframes-linux/)

### Inferences
- **Laptop estimate:** 64 min of video per day × 3–6 min of render time per video-minute ≈ **3.2–6.4 hours a day**. That fits in an overnight batch.
  - The risks are thermal throttling on a laptop, and the 10-minute explainers. One explainer could take about 30–60 minutes.
  - Shorts, at about 1 minute each, take about 3–6 minutes each.
- Intel Arc 140T: if HyperFrames' `--gpu` flag or FFmpeg can use Intel QSV for H.264/HEVC encoding, encoding gets faster. Frame capture in Chrome stays CPU/compositor-bound.
- **Cloud overflow (estimate):** a Cloud Run job with 4 vCPU and 8 GiB rendering a 10-minute explainer for about 30 minutes uses about 7,200 vCPU-s, roughly $0.17 + $0.04 ≈ **$0.20 (₹17) per explainer** at the [UNVERIFIED] rates. The free tier's 180,000 vCPU-s/month is about 25 such renders a month. Credits can pay for Cloud Run, so this is a good use of the trial credit.
- **GitHub Actions** is another overflow option. Standard runners are free for public repos, and private repos on GitHub Free include about 2,000 minutes a month. **[UNVERIFIED, model memory]** Customer and source files should not go into public repos.

### Gaps
- There is no official HyperFrames or Remotion seconds-per-minute benchmark at 1080p. The DEV review is anecdotal and the page has since gone.
- I found nothing on Intel Arc and QSV support in HyperFrames' `--gpu` path.
- The laptop's exact CPU (Core Ultra 200H series with the Arc 140T) and its sustained thermals are not sourced.
- I did not find Cloud Run GPU (L4) pricing. It is likely unnecessary for Chrome-based rendering.

## Claude subscription limits and terms: can it sustain 16 videos a day?

### Takeaway
Weekly caps since Aug 2025 make **Pro ($20) too small** for 112 videos a week of agentic Claude Code work. **Max 5x ($100) is the realistic minimum, and Max 20x ($200) is safer.** **The Consumer Terms forbid automated, non-human access except through an API key.** An unattended cron or batch pipeline must therefore use the Claude API (pay-per-token, including the Agent SDK), not the subscription. Interactive, human-driven Claude Code sessions are fine on the subscription.

### Cited Findings
- Weekly limits were introduced in late Aug 2025 (one guide says 28 Aug 2025). Anthropic's own estimates for Claude Code are:
  - Pro: 40–80 Sonnet-hours a week.
  - Max 5x ($100): 140–280 Sonnet-hours and 15–35 Opus-hours a week.
  - Max 20x ($200): 240–480 Sonnet-hours and 24–40 Opus-hours a week.
  - Limits reset every 7 days, and the 5-hour session limits remain — [TechCrunch, 28 Jul 2025](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/); [DataCamp guide](https://www.datacamp.com/tutorial/claude-code-usage-limits)
- A June 2026 secondary table repeats the same ranges for Sonnet 4.6 and Opus 4.6–4.8 — [zenken](https://ai.zenken.co.jp/en/post/claude-usage/)
- Usage limits are shared across Claude and Claude Code. Max offers 5× Pro's usage per session. There was a temporary +50% weekly-limit promotion from 13 May 2026, and Anthropic's support pages conflict on its end date (19 Jul or 31 Aug 2026) — [Anthropic support 15910845](https://support.claude.com/en/articles/15910845); [About Max plan usage](https://support.anthropic.com/en/articles/11014257-about-claude-max-usage)
- **[UNCORROBORATED]** One blog says Max 5x was renamed "Max" and Max 20x "Ultra" on 30 Oct 2026 at the same prices, and Ultra is described as 10× Pro's weekly usage — [requesty.ai](https://www.requesty.ai/blog/claude-max-plans-5-hour-limit-removed). Check with `/usage` or in Settings > Usage.
- The Consumer Terms (Section 3.7) prohibit accessing the Services "through automated or non-human means, whether through a bot, script, or otherwise", except when "accessing our Services via an Anthropic API Key or where we otherwise explicitly permit it" — [Anthropic Consumer Terms](https://www.anthropic.com/legal/consumer-terms)
- Anthropic assigns users "all of our right, title, and interest—if any—in Outputs", so commercial use of scripts and code is not restricted. Outputs may be used for training unless the user opts out — [Anthropic Consumer Terms](https://www.anthropic.com/legal/consumer-terms)

### Inferences
- **Workload estimate:** 16 videos a day is 112 a week. If each video takes about 15–30 minutes of active Claude Code time (script, HyperFrames composition, fixes), that is about **28–56 model-hours a week**.
  - This is at or over Pro's 40–80-hour estimate once ordinary chat use is added. Pro also hits 5-hour session limits within a single day's batch.
  - It is comfortably within Max 5x on Sonnet. Heavy Opus use (15–35 hours a week on Max 5x) would run out.
  - **Recommendation:** use Sonnet-class models for routine scripting, and template the HyperFrames compositions so that Claude edits data or JSON rather than writing fresh code for each video. Keep Opus for template building.
- **Ways to cut Claude usage:**
  - Generate scripts in batches, for example the whole day's 16 scripts in one session.
  - Run cheap checks on Gemini Flash, using its free tier.
  - Treat each video as "fill a template", not "author a new composition".
- **Terms:** a human running Claude Code interactively to produce content looks permitted, and Outputs are assigned to the user. A fully unattended scheduler that calls Claude Code with subscription credentials looks contrary to Section 3.7, so unattended runs should use an API key. API costs were not researched here, so the user should check the API pricing page.

### Gaps
- The current official base weekly limits for late 2026 are unconfirmed, and so is the reported Max/Ultra rename. Search results did not show the official limit figures.
- Anthropic has not published how many "agentic tasks" fit in an hour; usage is measured in compute, not task counts.
- I did not research Anthropic API per-token prices for an unattended pipeline.
- I did not research YouTube's monetization policy on mass-produced or "inauthentic" content, which matters at 16 videos a day.

## Hindi and regional-language feasibility (voice and captions)

### Takeaway
For Hindi, all three voice routes work to some degree: Kokoro officially (quality untested), Google TTS, and ElevenLabs. **For Malayalam, Kokoro is out**, so use Google Cloud TTS or Gemini TTS, and verify which voices exist. Whisper large-v3 can caption Hindi reasonably well but is weak on Malayalam, so Malayalam captions need human review or should come straight from the script text instead of ASR.

### Cited Findings
- Kokoro supports Hindi (`h`) but not Malayalam — [GitHub hexgrad/kokoro](https://github.com/hexgrad/kokoro)
- Whisper large-v3 covers about 99 languages and reports 10–20% fewer errors than large-v2 — [HF model card](https://huggingface.co/openai/whisper-large-v3)
- Whisper models "often struggle to perform well in low-resource languages, such as Indian languages" (the paper tested Hindi, Malayalam and others) — [arXiv 2412.19785](https://arxiv.org/html/2412.19785v1)
- Whisper's text normalizer strips Indic vowel signs, which distorts WER. Malayalam and Tamil are "severely impacted", while Hindi is less affected — [arXiv 2409.02449](https://arxiv.org/pdf/2409.02449v1.pdf)
- On the Vistaar benchmark (models before large-v3), WER ranged from 13.6 in Hindi to 48 in Sanskrit, and Malayalam was flagged as low-resource — [arXiv 2305.15386](https://arxiv.org/pdf/2305.15386)
- Community Hindi fine-tunes of large-v3 exist — [HF kasunw/whisper-large-v3-hindi](https://huggingface.co/kasunw/whisper-large-v3-hindi)

### Inferences
- **Caption approach:** the narration script is already known, so caption timing can come from forced alignment (Whisper word timestamps aligned against the known script) rather than raw transcription. This sidesteps Whisper's Malayalam accuracy problem. Whisper large-v3 on a CPU with no NVIDIA GPU is slow; whisper.cpp or faster-whisper with the medium or small models are the practical CPU options. [inference; not benchmarked]
- **Voice for regional channels:** Gemini Flash TTS (about ₹1.2 per Short) or Chirp 3 HD (about ₹2.6 per Short) are the cheapest good-quality options. ElevenLabs costs about 6–12× more per minute.

### Gaps
- I found no clean per-language WER for Whisper large-v3 on Hindi or Malayalam (FLEURS table not retrieved).
- I did not confirm whether Google offers Malayalam voices in Chirp 3 HD or Gemini TTS (voice list not fetched).
- I found no third-party quality comparison of ElevenLabs versus Google for Hindi or Malayalam.

## Two Claude subscriptions on two laptops plus Google Antigravity: capacity, terms and work split

### Takeaway
The Consumer Terms do not explicitly forbid one person holding two paid Claude accounts, one per laptop. Each account must be the creator's own, never shared, and not rotated to dodge limits.

Using both interactively roughly doubles capacity. Two Pro plans give about 80–160 Sonnet-hours a week; Max 5x plus Pro gives about 180–360.

Since 15 June 2026, programmatic use (Agent SDK, `claude -p`, third-party tools) draws on a separate credit per subscription. The credit equals the plan fee, and after it runs out usage is billed at API rates as optional "extra usage". Unattended automation is therefore metered like the API, not free.

Antigravity is a credible third lane for scripting and review. It runs Gemini 4 models, with a weekly quota on the free plan and a 5-hour refresh plus weekly cap on Google AI Pro and Ultra. Forum reports of multi-day lockouts make it unreliable as the main lane. The GCP trial credits cannot pay for Gemini.

### Cited Findings
- Consumer Terms Section 2 says "You may not share your Account login information, Anthropic API key, or Account credentials with anyone else" and "You also may not make your Account available to anyone else". It also says "You are responsible for all activity occurring under your Account." — [Anthropic Consumer Terms](https://www.anthropic.com/legal/consumer-terms)
- No clause addresses one person holding several accounts or circumventing usage limits directly. Section 3 prohibits "bypassing any of our systems or protective measures", and automated or non-human access except through an API key — [Anthropic Consumer Terms](https://www.anthropic.com/legal/consumer-terms)
- A post attributed to an Anthropic employee says holding multiple Max accounts is not against the ToS, and that enforcement targets people reselling tokens — [DEV Community](https://dev.to/vainamoinen/two-multi-account-claude-code-architectures-one-anthropic-accepts-one-they-ban-2om7) **[secondary; I did not verify the original post]**
- A third-party blog quotes terms banning "creating multiple accounts … to circumvent rate limits, usage limits, or free trial availability" — [usagebar](https://usagebar.com/blog/can-i-have-two-claude-pro-accounts). **This wording does not appear in the current Consumer Terms.** It may come from another Anthropic policy or be outdated, so treat it as a risk signal.
- Anthropic's announcement, as reported by The Register (14 May 2026): "Starting June 15, programmatic usage gets its own dedicated budget instead", and "Your subscription limits don't change, they're now reserved for interactive use." — [The Register](https://www.theregister.com/ai-ml/2026/05/14/anthropic-tosses-agents-into-the-api-billing-pool/5240748)
  - Programmatic means the Agent SDK, headless `claude -p` and third-party tools. Interactive means Claude Code, Cowork and Claude.ai.
  - The programmatic pool is a credit equal to the subscription fee (Pro: $20 a month). It must be claimed and does not roll over.
  - Beyond the credit, optional "extra usage" is billed at API rates.
- Usage limits are shared across Claude and Claude Code within one account — [Anthropic support](https://support.claude.com/en/articles/15910845)
- **Antigravity plans (official page)** — [antigravity.google/docs/plans](https://antigravity.google/docs/plans):
  - Every plan uses Gemini models as the core agent and includes unlimited Tab completions, scheduled tasks and the CLI.
  - Free and Google AI Plus: "A meaningful quota, refreshed weekly", on Gemini 4 Hydrogen.
  - Google AI Pro: "A high, generous quota, refreshed every five hours until the weekly limit is reached". It includes Gemini 4 Neon, Carbon and Hydrogen plus paid-tier third-party models. Overage is paid with purchased AI credits at "standard Gemini Enterprise consumption pricing".
  - Ultra: the highest quota and weekly limits, plus third-party partner models.
  - Google Workspace accounts do not include Antigravity plans.
  - Limits track the agent's workload rather than prompt count, and may change. The page publishes no numeric quotas or prices.
- Many Google AI Pro users report multi-day or weekly lockouts in Antigravity instead of the 5-hour refresh. These are user reports, not Google statements — [Google AI dev forum thread](https://discuss.ai.google.dev/t/google-ai-pro-antigravity-quota-shows-multi-day-lockouts-instead-of-5-hour-reset/130202); [another thread](https://discuss.ai.google.dev/t/pro-subscription-quota-limit-7-days/131087)
- Google changed Antigravity's limits, citing demand — [Google blog](https://blog.google/feed/new-antigravity-rate-limits-pro-ultra-subsribers/); [Android Central](https://www.androidcentral.com/apps-software/ai/google-antigravitys-rate-limits-are-changing-amid-incredible-demand)
- The GCP Free Trial credit cannot pay for Gemini platform (Vertex) services for sign-ups or upgrades on or after 16 Nov 2026, nor for the Gemini API in AI Studio — [GCP Free Trial docs](https://docs.cloud.google.com/free/docs/free-cloud-features). The Gemini API free tier covers the Flash and Flash-Lite models — [Gemini API pricing](https://aistudio.google.com/docs/pricing)

### Inferences
- **Combined capacity (estimate, from Anthropic's Aug 2025 weekly-hour ranges):**
  - Two Pro plans give about 80–160 Sonnet-hours a week, or 11–23 hours a day. Pro plus Max 5x gives about 180–360 hours a week.
  - Against the 28–56 model-hours a week estimated earlier, **two Pro plans are probably enough as long as Claude fills templates rather than writing a new composition for each video.** If either plan is Max, capacity is ample.
  - The real limits become the person at the keyboard (subscription use must be interactive) and the 5-hour session windows. Stagger the two laptops' windows, for example laptop A in the morning and laptop B in the afternoon.
- **Terms posture (inference, not legal advice):**
  - Lower risk: each account is the creator's own, used interactively on its own machine for distinct work (for example, A for scripts and B for templates and code), with no credential sharing or reselling.
  - Higher risk: scripted switching between accounts whenever one hits its limit, or unattended loops driving the subscription CLI.
  - Unattended or scheduled generation should use the per-subscription programmatic credit (about the plan fee each month, at API rates) or a separate API key with a spending cap.
- **Programmatic credit sizing (estimate):** a script draft of about 10k input and 3k output tokens on a Sonnet-class model costs a few cents, so $20 might cover several hundred scripts a month. **Check this against the current Claude API price page; I did not research per-token prices.**
- **Antigravity's role:** parallel, lower-stakes work, such as research summaries, first-draft scripts, Hindi and Malayalam drafts with Gemini, review of HyperFrames templates, and fact-check passes. Keep it off the critical path because of the reported lockouts. The free tier of the Gemini API (Flash, Flash-Lite) can also run batch script checks without using credits. Do not count on the GCP trial credits for Gemini.
- **Suggested split.** Git is the coordination point: both laptops push and pull the same repo, using separate branches or a per-day folder to avoid conflicts.
  - **Laptop A (monthly Claude plan, this Arc 140T laptop):** the render node. It runs Kokoro TTS, overnight HyperFrames renders, Whisper alignment and captions, and final QA. Claude is used interactively to fix render failures and tweak templates.
  - **Laptop B (annual Claude plan):** the writing and template node. It batch-writes the day's 16 scripts and scene JSON in one or two interactive sessions, builds and maintains the HyperFrames templates, and commits to git. It can also render overflow Shorts if its CPU allows.
  - **Antigravity (either machine):** research briefs, alternative hooks and titles, regional-language drafts, and independent fact-checking of scripts. The Gemini API free tier handles automated lint-style checks.
  - **GCP credits:** Cloud TTS (Chirp 3 HD) for regional voices, Cloud Run jobs for render overflow, and Cloud Storage, all within the 90-day window.

### Gaps
- I could not confirm from Anthropic's own pages the current weekly limits per plan in late 2026, or the size of the programmatic credit for Max or annual plans (The Register gave only the Pro example).
- I found nothing on whether an annual plan's limits differ from a monthly plan's at the same tier. I presume they are the same.
- I found no official Anthropic statement on one person holding several accounts; the employee quote is second-hand.
- I did not retrieve Antigravity's numeric quotas or Google AI Pro and Ultra prices in India. The plans page does not say whether Antigravity's "third-party models" include Claude.
