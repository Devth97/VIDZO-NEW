# Startup credits, Gemini API free vs paid, and free commercially licensed music for VIDZO (India, private beta), as of 28 Nov 2026

## (1) Startup credit programs an India-based, early-stage, possibly unincorporated team could realistically get

### Takeaway
The realistic near-term credits without investors are Google for Startups Cloud "Start" ($2,000), AWS Activate Founders ($1,000, possibly up to $5,000), Microsoft's self-serve Azure startup offer ($1,000 plus $4,000 after business verification) and Cloudflare's bootstrapped tier (around $5,000). The six-figure tiers (Google Scale/AI-first up to $350k, AWS Portfolio up to $200k, Microsoft investor track from $100k, Cloudflare $100k–$250k) need institutional funding or a referral code from an affiliated investor or accelerator. **Google Cloud credits generally do NOT pay for the Gemini API in AI Studio.** They pay for Vertex AI, so if credits are meant to fund Gemini, VIDZO should call Gemini through Vertex AI.

### Cited Findings
**Google for Startups Cloud Program**
- Start tier: $2,000 in Cloud credits plus resources and support. The company must be founded within the last 24 months and have a working MVP, a clear business model and plans to raise venture funding soon. The credits are valid for one year. — [Google pre-seed page](https://cloud.google.com/startup/pre-seed); [Benefits page](https://cloud.google.com/startup/benefits)
- Scale tier: up to $200,000, or up to $350,000 for AI startups. The AI-first offer is 100% of usage up to $250,000 in Year 1, plus 20% up to an extra $100,000 in Year 2. Eligibility: Pre-Seed/Seed raised within the last 5 years or Series A within the last 12 months, and no more than $5,000 in Google Cloud credits received before. — [Google Cloud startup FAQ](https://cloud.google.com/startup/faq); [Benefits page](https://cloud.google.com/startup/benefits)
- Acceptance is at Google's sole discretion and the criteria change over time. Cached pages show conflicting wording, so the live page should be checked before applying. — [Benefits page](https://cloud.google.com/startup/benefits)
- Google Cloud Billing docs say the welcome credit "doesn't cover usage for products explicitly excluded from the program, such as Gemini API in AI Studio." — [Google Cloud in-product billing setup](https://docs.cloud.google.com/billing/docs/in-product-billing-setup)
- Anecdote: a developer holding $1,300 in Google Cloud credits was still charged to a card for AI Studio Gemini usage. Commenters said the GenAI App Builder credit applies only to certain Vertex AI services. (Forum post, not official.) — [Google AI developer forum](https://discuss.ai.google.dev/t/google-ai-studio-do-not-use-my-1300-credits-shown-on-google-cloud/140442)
- New (Google blog, 13 Nov 2026): Google Developer Program credits can now be claimed and managed inside AI Studio. Google AI Pro and Ultra plans include recurring monthly Cloud credits that can go toward Gemini API usage. Using the Gemini API with Cloud billing needs a $5 minimum prepayment and balance before promotional credits can be drawn down. — [Google blog](https://blog.google/innovation-and-ai/technology/developers-tools/google-cloud-credits-gdp-ai-studio/)
- Gemini API billing in AI Studio is prepay by default for new users. Prepaid credits apply only to Gemini API usage and expire after 12 months, non-refundable. — [Gemini API billing docs](https://ai.google.dev/gemini-api/docs/billing?hl=en)

**AWS Activate**
- Founders (self-funded): starts at $1,000 in Activate Credits, and "select participants may qualify" for up to $5,000. Portfolio: up to $200,000, needs an Org ID from an Activate Provider (accelerator, angel or VC). Both require pre-Series B, founded in the last 10 years, an AWS account on a Paid Tier Plan, and being new to Activate credits. — [AWS Activate credits page](https://aws.amazon.com/startups/credits)
- The page markets the credits for "building an AI-native product with Amazon Bedrock." It does not say whether third-party Bedrock models (for example Anthropic) are covered. The answer would be in the AWS Promotional Credit Terms, which I did not verify. — [AWS Activate credits page](https://aws.amazon.com/startups/credits)

**Microsoft for Startups (the "Founders Hub" name was retired on 2 July 2025)**
- There are two tracks. The investor-referral track usually starts at $100,000 in Azure credits. The open self-serve "Azure startup credit offer" gives $1,000 (valid 90 days) plus $4,000 (valid 180 days) after business verification. The $1,000 needs a new Azure customer, a personal Microsoft account and an eligible country. — [Microsoft Learn, changes page (updated 14 Apr 2026)](https://learn.microsoft.com/en-us/startups/changes-microsoft-for-startups)
- ISV Success offers $5,000–$50,000 in Azure credits to B2B apps built on or integrated with Microsoft Cloud that commit to publishing on the commercial marketplace. These credits cannot be stacked on an active sponsorship. — [same page](https://learn.microsoft.com/en-us/startups/changes-microsoft-for-startups)
- Direct OpenAI credits were dropped from the program. Azure OpenAI can still be paid for with Azure sponsorship credits. (This comes from a community Q&A answer, not an official notice.) — [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/2275712/is-openai-credits-available-as-part-of-startup-ben)

**Cloudflare for Startups**
- There are four tiers: $5,000 (bootstrapped), $25,000, $100,000 (seed-funded) and $250,000 (Tier 1). Credits last up to 1 year or until used. This comes from Cloudflare's Sept 2024 blog post. — [Cloudflare blog](https://blog.cloudflare.com/expanding-cloudflares-startup-program)
- Credits cover only the usage-based catalog. Cloudflare's page reportedly says Workers AI is not covered for incoming startups, which conflicts with a third-party guide citing a $50k Workers AI sub-cap. A Nov 2026 third-party listing gives different tiers ($10k / $100k / $350k), which is unverified. Each startup can join only once. — [Cloudflare for Startups](https://www.cloudflare.com/forstartups/); [Better Stack comparison](https://betterstack.com/community/comparisons/best-startup-cloud-credit-programs/)

### Inferences
- If VIDZO is unincorporated, most programs will be blocked. AWS, Microsoft (which requires "business verification") and Cloudflare all assume a company. Incorporating a Private Ltd or LLP and getting a domain email and website first is likely a prerequisite.
- Best order for a bootstrapped India team: (a) Google Start $2k, routing Gemini or Veo through Vertex AI so the credits can be used; (b) Microsoft $1k+$4k; (c) AWS Founders $1k; (d) Cloudflare bootstrapped. Getting into an accelerator that is an Activate Provider or Microsoft Investor Network member (or an Indian programme such as Google for Startups Accelerator India) is the lever for the six-figure tiers.
- None of these credits pays for third-party video APIs (fal, Replicate, Runway). The credits only cover each cloud's own catalog.

### Gaps
- I did not research these, so they are unverified: NVIDIA Inception (from training knowledge: no cash credits, mainly partner discounts and DGX Cloud offers); fal.ai, Replicate, Modal and RunPod startup credits (Modal has historically run startup credit programs, amount unverified); Supabase and Neon startup programs; Razorpay Rize. The program pages should be checked.
- I could not confirm whether Google startup credits cover Veo on Vertex AI, or third-party Model Garden models billed through Marketplace.
- I found no India-specific eligibility notes on Google's, AWS's or Microsoft's pages. Microsoft says only "eligible country/region."

## (2) Gemini API free vs paid for video understanding, and data-use rules for customer content

### Takeaway
The free tier covers the Flash and Flash-Lite models, but Google uses free-tier inputs and outputs to improve its products, and human reviewers may read them. Google's terms say not to submit confidential or personal information there, so **customers' reference videos must not go to the free tier**. With billing enabled (paid tier), Google does not use prompts or responses to improve products, but logs them for a limited period for abuse detection. Vertex AI adds a contractual commitment against training, 24h caching and zero-data-retention controls. On the paid tier, analysing a 30 s reference video costs well under 1 US cent in tokens.

### Cited Findings
**Pricing (Standard tier, USD per 1M tokens)**
- Gemini 3.8 Flash and Gemini 3.6 Flash: free tier is "Free of charge." Paid: $0.75 input and $3.75 output through 31 Dec 2026, rising to $1.50 input and $7.50 output from 1 Jan 2027. — [AI Studio pricing](https://aistudio.google.com/docs/pricing)
- Gemini 3 Flash Preview: free tier available. Paid: $0.50 input ($1.00 audio), $3.00 output. — [AI Studio pricing](https://aistudio.google.com/docs/pricing)
- Gemini 2.5 Flash: free tier available. Paid: $0.30 input ($1.00 audio), $2.50 output. **Requests to Gemini 2.5 Flash and 2.5 Pro route to other models starting 1 Dec 2026.** — [AI Studio pricing](https://aistudio.google.com/docs/pricing)
- Flash-Lite models, all with a free tier:
  - Gemini 2.5 Flash-Lite: $0.10 input ($0.30 audio), $0.40 output.
  - Gemini 3.1 Flash-Lite: $0.25 input ($0.50 audio), $1.50 output.
  - Gemini 3.5 Flash-Lite: $0.30 input, $2.50 output.
  — [AI Studio pricing](https://aistudio.google.com/docs/pricing)
- Gemini 3.1 Pro Preview has no free tier. Paid: $2.00 input for prompts up to 200k tokens and $4.00 above, with $12 and $18 output respectively. — [AI Studio pricing](https://aistudio.google.com/docs/pricing)
- The pricing table marks "Used to improve our products": **Yes on the free tier, No on the paid tier**, for every model listed. — [AI Studio pricing](https://aistudio.google.com/docs/pricing)
- Free-tier rate limits (RPM, TPM, RPD) for Flash and Flash-Lite are no longer published in the docs. They appear only in the AI Studio dashboard. Paid Tier 1 needs an active billing account linked to the project, and has a $250 billing-tier cap. — [Rate limits doc](https://aistudio.google.com/docs/rate-limits)
- Note: ai.google.dev pricing, terms and docs URLs now 301-redirect to aistudio.google.com/docs/. — observed while fetching [ai.google.dev pricing](https://ai.google.dev/gemini-api/docs/pricing)

**Video tokenisation**
- Video costs about 100 tokens/s at the default (low) media resolution and about 300 tokens/s at high resolution. Audio costs 32 tokens/s. Frames are sampled at 1 FPS by default, configurable in (0, 24]. Each frame costs 66 tokens at low resolution, otherwise 258. — [Video understanding doc](https://aistudio.google.com/docs/video-understanding)
- Models with 1M context can take up to 3 h of video at low resolution, or 1 h at high. The Files API maximum is 20 GB on paid and 2 GB on free. YouTube URL input is a free preview, limited to public videos and to 8 h/day on the free tier. — [Video understanding doc](https://aistudio.google.com/docs/video-understanding)

**Gemini API Additional Terms (effective 23 Mar 2026)**
- Unpaid Services: "human reviewers may read, annotate, and process your API input and output"; Google "uses the content you submit... and any generated responses to provide, improve, and develop" products; "Do not submit sensitive, confidential, or personal information to the Unpaid Services." — [Gemini API terms](https://aistudio.google.com/docs/terms)
- Paid Services: "Google doesn't use your prompts... or responses to improve our products". Prompts and responses are logged "for a limited period of time, solely for detecting and preventing violations" of policy. — [Gemini API terms](https://aistudio.google.com/docs/terms)
- EEA, Switzerland and UK: "You may use only Paid Services when making API Clients available to users in the European Economic Area". For users in the EEA, CH or UK, the paid data terms apply to all Services, including the free quota. — [Gemini API terms](https://aistudio.google.com/docs/terms)
- Users must be 18 or older. — [Gemini API terms](https://aistudio.google.com/docs/terms)

**Vertex AI (docs now branded "Gemini Enterprise Agent Platform")**
- "Google won't use your data to train or fine-tune any AI/ML models without your prior permission or instruction" (covers GA and pre-GA models). — [Vertex data governance](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance)
- Caching: in-memory and durable caches are deleted within 24 h, and caching can be disabled per project. For Google models, prompts may be logged for abuse detection. Zero data retention means keeping request logging off (the default), setting `store=false` for the Interactions API, and avoiding Google Search grounding (3-day log storage) and Deep Research (7-day session storage). — [Vertex data governance](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance)
- Regional endpoints keep durable cache in the selected location. The global endpoint may serve and cache from any region. The page names no India region. — [Vertex data governance](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance)

### Inferences
- **Cost of one 30 s reference video on the paid tier** (my calculation from the token rates and prices above):
  - Input: about 30 × (100 video + 32 audio) ≈ 3,960 tokens, plus about 500 prompt tokens ≈ 4,460 input tokens.
  - Output: about 1,500 tokens for a structured brief.
  - Gemini 3.6/3.8 Flash, 2026 price: about $0.0033 in + $0.0056 out ≈ **$0.009 per video**. From 1 Jan 2027: about $0.018.
  - Gemini 2.5 Flash-Lite: about $0.001.
  - High media resolution roughly triples the video tokens. Even then a single video stays under $0.03 on Flash.
  - Thinking tokens are billed as output and could raise the cost.
- Free tier is fine for VIDZO's own internal testing with non-customer or synthetic clips. Customer uploads need the paid tier (billing enabled) at minimum. Vertex AI is preferable if a contractual no-training commitment, a DPA and the option of Google Cloud credits matter.
- If the beta might accept EU or UK users, the free tier must not serve them.
- Paid-tier abuse logging still retains customer video prompts for a limited period. This should be disclosed in VIDZO's privacy policy.

### Gaps
- Exact free-tier RPM/RPD for the Flash and Flash-Lite video models: these are dashboard-only now and could not be cited.
- Paid-tier log retention period ("limited period") is not quantified in the terms.
- Whether a Gemini API or Vertex AI India region (for example asia-south1) supports these models was not verified.
- The model names (3.6/3.8 Flash, 3.5 Flash-Lite) come from a single fetch of the official pricing page. Cross-checking against the models list would be prudent.
- Veo pricing was not captured; it was in a truncated part of the pricing page.

## (3) Music sources usable in customer ads at no or low cost, including SaaS embedding and AI generation

### Takeaway
For a SaaS that embeds tracks in ads delivered to its customers, the safest route is either an explicit platform or API licence (Epidemic Sound Partner API supports sublicensing to end users) or tracks VIDZO generates or owns outright. Most free libraries allow commercial and advertising use by the downloader, but they forbid standalone redistribution. They are written for end-user creators, not platforms re-supplying the music to third parties. YouTube Audio Library is cleared for YouTube only. Uppbeat's free tier excludes client work. Free tiers of AI music tools (Suno, ElevenLabs) prohibit commercial use, and MusicGen weights are non-commercial (CC-BY-NC 4.0).

### Cited Findings
- **Pixabay:** music is free for commercial and non-commercial use with no attribution required, but you "cannot sell or distribute Content... on a Standalone basis". Items may carry third-party rights. "Only the full Content License is legally binding." — [Pixabay licence summary](https://pixabay.com/service/license-summary/); [Pixabay FAQ](https://pixabay.com/service/faq/)
- **Pixabay and Content ID:** Pixabay is open-upload, and the "free to use" label describes the download licence, not the track's Content ID status. Claims on YouTube are therefore possible. (Vendor blog source, so possibly biased.) — [Thematic vs Pixabay](https://hellothematic.com/thematic-vs-pixabay/)
- **Uppbeat:** the free plan has the Basic License, for solo creators publishing their own material. It excludes client or freelancer work, and the credit must be pasted in the video description. Client work and paid ads need Pro (solo) or Business (teams). — [Uppbeat client-video licensing blog](https://uppbeat.io/blog/royalty-free-and-copyright-free-music/commercial-music-licensing-for-client-videos-what-freelancers-need-to-check); [Uppbeat pricing](https://uppbeat.io/pricing); [Uppbeat user agreement](https://uppbeat.io/user-agreement)
- **YouTube Audio Library:** cleared for YouTube only. Use elsewhere needs a separate licence, and Adobe treats client or brand videos as commercial use. Creative Commons tracks require attribution wherever they are published. — [Adobe music licensing FAQ](https://helpx.adobe.com/premiere/mobile/add-audio/music-licensing-faq.html); [YouTube Help](https://support.google.com/youtube/answer/3376882?hl=en)
- **Mixkit:** has a separate "Stock Music Free License," but I could not retrieve its text. — [Mixkit licence](https://mixkit.co/license/)
- **Epidemic Sound:**
  - The Business plan covers producing client work and publishing on your own or your client's channels.
  - Embedding in a product goes through a Partner API agreement and order form. The partner holds access, end users need no accounts, and "sublicensing for users is supported, or onward to other platforms."
  - The Single-Track licence bans NFT and blockchain use.
  — [Epidemic Sound Business plan](https://epidemicsound.com/our-plans/business-plan); [Epidemic developers](https://www.epidemicsound.com/business/developers/); [Developer FAQ](https://developers.epidemicsound.com/docs/faq/); [Single Track licence PDF](https://www.epidemicsound.com/staticfiles/legacy/20/documents/SingleTrackLicensesV9.pdf)
- **ElevenLabs Eleven Music:** the free plan has commercial rights "No" and media rights "Prohibited." It allows up to 11 min/month with no downloads. Paid plans needed; the terms were revised 21 Nov 2025 and 26 May 2026. — [Eleven Music terms](https://elevenlabs.io/eleven-music-v1-terms); [Model-specific terms](https://elevenlabs.io/eleven-music-model-specific-terms)
- **Suno:**
  - Free plan: non-commercial only, and Suno retains ownership.
  - Pro and Premier songs get commercial rights that survive cancellation, but there is no retroactive licence for songs made before subscribing.
  - Secondary sources say commercial use is limited to the monthly download allowance (20 on Pro, 60 on Premier) and that ownership terms changed after Suno's Warner Music partnership (unverified).
  — [Suno help: non-commercial](https://help.suno.com/en/articles/9602241); [Suno help: ownership](https://help.suno.com/en/articles/2416769); [Music in Africa](https://www.musicinafrica.net/magazine/suno-adjusts-ai-music-ownership-terms-after-warner-music-partnership)
- **MusicGen (Meta Audiocraft):** the code is MIT and the weights are CC-BY-NC 4.0, as are MusicGen-Style and MultiBand Diffusion. Commercial use of the outputs is therefore doubtful; a user reading suggests not, and Meta has made no official statement. — [MusicGen model card](https://facebookresearch.github.io/audiocraft/model_cards/MUSICGEN_MODEL_CARD.html); [HF discussion](https://huggingface.co/spaces/facebook/MusicGen/discussions/8)

### Inferences
- Under Pixabay, Mixkit and similar licences, VIDZO cannot ship a built-in "music library" of their tracks for customers to pick from. That would likely count as redistribution or sublicensing beyond the licence. A safer beta pattern is to let customers upload or pick their own licensed track, or to use explicitly platform-licensed or VIDZO-owned audio.
- The cheapest legally clean options are:
  - (a) an Epidemic Sound Partner API deal (pricing not public);
  - (b) commissioning or buying a small buyout pack of tracks with a sublicensable or white-label licence;
  - (c) AI generation on a paid plan whose terms explicitly cover use by downstream customers, which needs checking per vendor;
  - (d) public-domain or CC0 tracks.
- Content ID risk on free libraries could cause claims on customers' YouTube ads, which is a support burden even when the licence is valid.
- Labelling: AI-generated music should be disclosed as such, consistent with VIDZO's honesty constraints.

### Gaps
- Not researched or unverified:
  - Free Music Archive CC0 / CC-BY catalog terms.
  - Incompetech / Kevin MacLeod. From training knowledge: CC-BY 4.0 with attribution, plus a paid no-attribution licence. Unverified here.
  - Artlist, Soundstripe and Envato Elements platform/SaaS clauses. These are believed to forbid use inside apps or templates for others; unverified.
  - Udio, and Stable Audio / Stable Audio Open licence terms (Stability Community License revenue threshold; unverified).
  - Mixkit's actual music licence text.
- Epidemic Partner API pricing and the agreement text are not public.
- Whether paid Suno or ElevenLabs licences permit a SaaS to generate tracks that its customers then use in their own ads was not confirmed in the terms text.
