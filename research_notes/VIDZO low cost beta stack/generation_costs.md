# VIDZO generation costs: storyboard frames, image-to-video clips, upscaling (researched 2026-11-28)

Scope: 9:16 vertical, 3 to 6 scenes of about 5 s, delivered at 1080x1920 30 fps after upscaling, product fidelity matters. USD, INR at ₹85/USD. "Per 5 s clip" means one 5-second image-to-video generation without audio unless stated. Prices move almost weekly and **the sources conflict on several fal rates** (noted inline). Re-check the live fal `llms.txt` page for each model before quoting a price to users. The fal model `llms.txt` pages are the most authoritative sources used here. Teamday/aggregator figures are secondary.

## Q1. Hosted image-to-video and image prices (fal.ai plus alternatives)

### Takeaway
The cheapest acceptable hosted clips on fal right now cost **$0.05 to $0.11 per 5 s 720p 9:16 clip**: Wan 2.2 A14B Turbo at $0.10 per 720p video and Seedance V1 Pro Fast at about $0.108 per 720p 5 s. PixVerse V6 at 720p ($0.225), MiniMax H3 Max Turbo (about $0.20) and LTX-2 Fast (about $0.20) are next. Kling 2.6 Pro ($0.35) is the cheapest premium-brand tier. Kling 3 ($0.56 to $0.70), Seedance 2.x ($0.75 to $1.52), Veo 3.1 Fast ($0.50 to $0.75) and Luma ($1.00) belong to a premium "hero" tier. Storyboard frames cost $0.003 to $0.01 per image with FLUX schnell, Z-Image or FLUX 2 Flash, and about $0.034 to $0.04 per image with reference-capable edit models (Nano Banana 2.1, Seedream 4.5), which matter most for product fidelity.

### Cost table: image-to-video, per 5 s clip
| Model (route) | Unit price | 5 s clip, 720p class | Other res | 9:16? | Source / confidence |
|---|---|---|---|---|---|
| Wan 2.2 A14B I2V **Turbo** (fal) | flat per video | **$0.10** (₹8.5) | 580p $0.075; 480p $0.05 | yes (`9:16` option) | [fal llms.txt](https://fal.ai/models/fal-ai/wan/v2.2-a14b/image-to-video/turbo/llms.txt), primary. Duration/frames per video not stated on the page (gap). |
| Seedance V1 Pro **Fast** I2V (fal) | $1.00 per 1M video tokens; tokens = H×W×fps×s/1024 | **≈$0.108** (calculated for 1280×720, 24 fps, 5 s) | 1080p 5 s ≈ $0.243 (stated); 480p ≈ $0.048 (calculated) | yes; durations 2 to 12 s | [fal llms.txt](https://fal.ai/models/fal-ai/bytedance/seedance/v1/pro/fast/image-to-video/llms.txt). The 720p and 480p figures are my calculations, assuming 24 fps, which is consistent with the stated 1080p $0.243. |
| PixVerse V6 I2V (fal) | 360p $0.025/s, 540p $0.035/s, 720p $0.045/s, 1080p $0.09/s; audio +$0.010 to $0.025/s | **$0.225** | 360p $0.125; 1080p $0.45 | aspect ratio param not documented (gap) | [fal llms.txt](https://fal.ai/models/fal-ai/pixverse/v6/image-to-video/llms.txt). Conflict: the [fal pricing page](https://fal.ai/pricing) headline shows "$0.005/s", which is likely a lowest-tier or display figure. |
| MiniMax H3 Max Turbo (fal, 768p) | $0.04/s (promo $0.028 to Nov 15) | ~$0.20 | — | — | [Teamday Nov 2026](https://www.teamday.ai/blog/fal-ai-pricing-2026); [fal pricing](https://fal.ai/pricing) shows $0.025/s (conflict) |
| LTX-2 Fast (fal) | ~$0.04/s at 1080p (with audio) | ~$0.20 (1080p native) | 1440p $0.08/s; 2160p $0.16/s | — | Aggregators only: [GenRates](https://genrates.com/providers/fal), [aivideobootcamp](https://aivideobootcamp.com/blog/ltx-2-complete-guide-2026/). The fal page returned 404, so this is unverified. |
| Wan 2.2 A14B I2V standard (fal) | ~$0.08/s 720p | ~$0.40 | — | yes | [aiidelist](https://aiidelist.com/blog/cheapest-wan-2-2-api-pricing-2026) (secondary) |
| Kling 2.6 Pro / 2.5 Turbo Pro (fal) | $0.07/s ($0.14 with audio) | $0.35 | — | yes | [fal pricing](https://fal.ai/pricing); [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026) |
| Wan 2.6 / Wan 3.0 (fal) | $0.10/s 720p; Wan 3.0 1080p $0.20/s | $0.50 | — | — | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026). Conflict: [fal pricing](https://fal.ai/pricing) lists Wan 3.0 at $0.05/s. Replicate $0.07/s; Alibaba direct $0.10 list (~$0.07 discounted) per [Teamday providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026) |
| Wan 3.0 Prime (fal) | $0.14/s | $0.70 | — | — | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026) |
| Kling 3 Pro/Std (fal) | $0.112/s no audio ($0.168 with audio) | $0.56 | — | yes | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026). Conflict: [fal pricing](https://fal.ai/pricing) lists $0.14/s ($0.70). Replicate $0.224/s; Runway $0.12/s ([providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026)) |
| Kling 4 (fal) | $0.157/s 720p; $0.235/s 1080p | $0.79 | — | — | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026); Runway promo $0.1256/s ends Nov 30 |
| Seedance 2.0 Mini / Fast / Std (fal) | ~$0.155 / ~$0.242 / ~$0.303 per s (720p); Std 1080p ~$0.68/s | $0.77 / $1.21 / $1.52 | — | yes | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026) (token-billed estimates). BytePlus direct Seedance 2.0 ~$0.15/s, Replicate $0.18/s ([providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026)) |
| Veo 3.1 Fast (audio) | Google direct $0.10/s; fal, Replicate and Runway $0.15/s | $0.50 (Google) / $0.75 | — | — | [providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026); [fal pricing](https://fal.ai/pricing). **fal Veo 3.1 endpoints were scheduled for removal on Nov 17, 2026** ([Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026)), so the fal route may already be gone. |
| Veo 3.1 (audio) | $0.40/s | $2.00 | — | — | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026) |
| Luma Ray 3.2 (fal) | $0.20/s | $1.00 | — | — | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026) |
| LTX-2.5 Pro (fal) | $0.12/s | $0.60 | — | — | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026) |
| Grok Imagine Video 1.5 | fal pricing page $0.01/s vs comparison post fal $0.14/s; xAI/Replicate $0.08/s | $0.05 to $0.70 (unresolved) | — | — | [fal pricing](https://fal.ai/pricing) vs [providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026): conflict, verify |

### Cost table: storyboard frame images (fal unless noted)
A 9:16 frame at 768×1344 is about 1.03 MP. At 1080×1920 it is about 2.07 MP. Per-MP models scale accordingly.

| Model | Price | ≈ per 9:16 frame | Product-reference edit? | Source |
|---|---|---|---|---|
| FLUX.1 [schnell] | $0.003/MP | $0.003 to $0.006 | no (T2I) | [fal pricing](https://fal.ai/pricing) |
| Z-Image Turbo / FLUX 2 Flash | $0.005/MP (edit per processed MP) | $0.005 to $0.01 | FLUX 2 Flash edit yes | [fal pricing](https://fal.ai/pricing) |
| GPT Image 2 (low) | ~$0.006 | ~$0.006 | yes | [providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026) |
| FLUX.3 Klein | $0.009 at 1K | ~$0.009 | — | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026) |
| FLUX 2 | $0.012/MP | $0.012 to $0.025 | yes (edit) | [fal pricing](https://fal.ai/pricing) |
| FLUX.1 [dev] / dev LoRA | $0.025 / $0.035 per MP | $0.025 to $0.07 | i2i | [fal pricing](https://fal.ai/pricing) |
| Seedream 5.0 Flash / Lite | $0.027 / $0.035 | same | — | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026) |
| Nano Banana 2.1 | ~$0.040 on fal (2K ~$0.059); **Google/Replicate $0.0336** | $0.034 to $0.059 | yes | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026); [providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026) |
| Nano Banana (original) | $0.0398 | $0.04 | yes | [fal pricing](https://fal.ai/pricing) |
| Seedream V4.5 (edit / T2I) | $0.04 | $0.04 | yes | [fal pricing](https://fal.ai/pricing) |
| Qwen Image 3 | $0.04 at 1K | $0.04 | — | [Teamday](https://www.teamday.ai/blog/fal-ai-pricing-2026) |
| FLUX.3 (edit) | $0.048 on fal; Replicate $0.024 | $0.024 to $0.048 | yes | [fal pricing](https://fal.ai/pricing); [providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026) |
| Seedream 5.0 Pro | $0.0675 on fal; BytePlus/Replicate $0.045 | $0.045 to $0.0675 | yes | same |
| Nano Banana 2 | $0.08 (1.5× at 2K) | $0.08 to $0.12 | yes | [fal pricing](https://fal.ai/pricing) |
| Nano Banana Pro | $0.15 on fal; Google $0.134 | $0.134 to $0.15 | yes | same |

### Cited findings (other)
- Free credits: fal's free credits work only in the Sandbox/Playground, not through the API. Alibaba Model Studio gives a free quota of 30 s of Wan 3.0 and 10 Qwen Image 3.0 images, Singapore region only. — [Teamday providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026)
- fal serverless GPUs: H100 $4.50/h list ("as low as" $2.49/h); RTX PRO 6000 $4.00/h ($1.99/h). — [fal pricing](https://fal.ai/pricing)
- On Replicate, Kling v3 Pro costs about twice fal's price ($0.224/s vs $0.112/s). Replicate is cheaper than fal for Wan 3.0 ($0.07/s), Seedance 2.0 ($0.18/s) and FLUX.3 ($0.024). — [Teamday providers](https://www.teamday.ai/blog/ai-image-video-api-providers-comparison-2026)

### Inferences
- For beta, **Wan 2.2 Turbo (fal, 720p, $0.10)** and **Seedance V1 Pro Fast (fal, 720p, ≈$0.11)** are the floor-price candidates with explicit 9:16 support. Seedance V1 Pro Fast has a token formula, so a 4 s clip is 20% cheaper. It also supports 2 to 12 s, which fits 4 to 5 s scenes. Kling 2.6 Pro at $0.35 is the natural "quality A/B" comparison. Reserve Kling 3/4 and Seedance 2.x for premium tiers.
- For product fidelity, generating the start frame with a reference-edit model (Nano Banana 2.1 or Seedream 4.5, about $0.04) is cheap relative to the video step. The video model then mostly preserves the given first frame.
- Because prices conflict, store per-model prices in config rather than hard-coding them. Log the actual fal-billed cost per request.

### Gaps
- Runware, WaveSpeed, Together AI, Novita and SiliconFlow prices were not retrieved in this pass (no primary pages fetched). Only WaveSpeed's SeedVR2 upscaler price ($0.10 per 5 s run) surfaced. Direct Kling API, MiniMax API and BytePlus trial credits were not verified.
- No current fal prices were found for Vidu, Hailuo 02 (only "H3 Max" is listed), FLUX Kontext, original Qwen-Image, LTX-Video 0.9.x distilled, Wan 2.5 or Seedance V1 Lite.
- The duration per Wan 2.2 Turbo video (frames/fps) is not on the fal page. Confirm it with one test call.
- No source gave native resolutions/durations for most models beyond those listed above.

## Q2. Self-hosting open models: VRAM, speed, cost per clip, free tiers

### Takeaway
At tens to hundreds of clips per month, self-hosting does **not** reliably beat $0.10/clip hosted Turbo endpoints. Wan 2.2 TI2V-5B needs a 24 GB GPU and takes up to about 9 min per 5 s 720p clip on a 4090. That is about $0.05 compute on a RunPod community 4090 ($0.34/h), but cold starts, model loading and idle time easily double or triple it. On Modal, no 24 GB consumer GPU is listed, so an L40S at about $1.95/h gives roughly $0.15 to $0.30 per clip before cold starts. Modal's $30/month free credit is the only "free" path that is clearly usable for a commercial prototype.

### Cited findings
- Wan2.2-TI2V-5B: Apache 2.0. It needs at least 24 GB VRAM (for example an RTX 4090) and "can generate a 5-second 720P video in under 9 minutes on a single consumer-grade GPU" without optimisation. 720P means 1280×704 or 704×1280 at 24 fps. — [HF model card](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B)
- Wan 2.2 A14B: a secondary report puts T2V-A14B at 17.4 min on H100 at 720p, and a GitHub mirror reports ~1240 s for 81 frames at 720p on an RTX 5090. — via search results citing [HF benchmark README mirror](https://huggingface.co/datasets/SuperCS/useful_code/blob/main/exp_code/1_benchmark/Wan2.2/README.md) and [GitHub mirror](https://github.com/ac4k/Wan2.2) (not verified directly)
- Modal per-second GPU prices: T4 $0.000164 (~$0.59/h), L4 $0.000222 (~$0.80/h), A10 $0.000306 (~$1.10/h), L40S $0.000542 (~$1.95/h), A100 80 GB $0.000694 (~$2.50/h), H100 $0.001097 (~$3.95/h). The Starter plan includes **$30/month free compute credits**. — [Modal pricing](https://modal.com/pricing)
- RunPod per hour (community / secure / serverless): RTX 4090 $0.34 / $0.89 / $1.34; RTX 5090 $0.69 / $1.39 / $1.89; L4 $0.44 / $0.69 / $0.75; L40S $0.79 / $1.09 / $1.89; A100 80 GB PCIe $1.19 / $2.09 / $2.99; H100 PCIe $1.99 / $2.89 / $5.89. Spot pricing was not listed. — [RunPod pricing](https://www.runpod.io/pricing)
- LTX-2.5 (Lightricks) is reported to generate a 10 s clip from an image in 6.8 s on NVIDIA superchips (vendor claim). — [VentureBeat](https://venturebeat.com/ai/ltx-2-5-can-generate-a-10-second-ai-video-from-an-image-in-just-6-8-seconds-on-nvidia-superchips-and-its-open-weights/)
- Kaggle gives about 30 GPU h/week (reported as dynamic, 30 to 41 h), with a P100 16 GB or 2× T4 and 9 to 12 h session limits (sources conflict). Idle interactive sessions still count. — [Spheron 2026](https://www.spheron.network/blog/google-colab-alternatives-8-gpu-clouds-compared-2026/), [Paperspace](https://blog.paperspace.com/gradient-kaggle-notebook-comparison/)

### Calculated per-clip compute (5 s 720p, excludes cold start and idle)
| Setup | Assumed time | Rate | Compute per clip |
|---|---|---|---|
| Wan2.2-TI2V-5B, RunPod community 4090 | ≤9 min (model card) | $0.34/h | ≈$0.051 |
| Wan2.2-TI2V-5B, RunPod serverless 4090-class | ≤9 min | $1.34/h | ≈$0.20 |
| Wan2.2-TI2V-5B, Modal L40S (time on L40S not measured; assumes ≈ 4090) | ~5 to 9 min | $1.95/h | ≈$0.16 to $0.29 |
| Wan2.2-A14B, Modal H100 | ~17.4 min (secondary) | $3.95/h | ≈$1.15 |
| Modal $30 free credit | — | — | ≈100 to 190 TI2V-5B clips/month on L40S, compute only |

### Inferences
- The hosted Wan 2.2 Turbo at $0.10 is cheaper than self-hosted A14B by more than 10×, and cheaper than serverless TI2V-5B with no ops work. Self-hosting only wins on a warm, rented community 4090 at high utilisation, which is not the case at tens to hundreds of clips/month.
- Kaggle and Colab free T4s (16 GB) are below the 24 GB the TI2V-5B card states. They would need CPU offload or quantisation and would be much slower. Their terms on commercial/production use were not verified, so treat them as R&D-only.
- The Modal free $30/month is a useful zero-cost way to benchmark open models (Wan 5B, LTX distilled) against hosted Turbo quality before committing.

### Gaps
- No measured per-GPU times were found for TI2V-5B on H100/A100/L4/T4, for HunyuanVideo 1.5, for CogVideoX or for LTX-2 on commodity GPUs. The official Wan efficiency table is an image that was not extracted.
- No figures were found for cold-start or weight-load time (tens of GB) on Modal/RunPod.
- Vast.ai and Lightning AI prices were not fetched. Kaggle's and Colab's ToS on commercial use were not found.

## Q3. Licences (weights and outputs)

### Takeaway
Wan 2.2 (Apache 2.0) is the cleanest open option. LTX-2 is free commercially only for companies under $10M annual revenue. HunyuanVideo 1.5 excludes the EU, UK and South Korea entirely, which is a problem for an international SaaS.

### Cited findings
- Wan2.2 TI2V-5B (and the Wan 2.2 family) are Apache 2.0. — [HF](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B)
- LTX-2 Community License: free commercial use for entities under $10M total annual revenue, counted across affiliates. Above that a paid licence is needed. It is "open weights", not OSI open source. — [LTX-2.3 LICENSE](https://huggingface.co/Lightricks/LTX-2.3/blob/main/LICENSE), [ltx.io licence](https://ltx.io/model/license), [WaveSpeed analysis](https://wavespeed.ai/blog/posts/blog-ltx-2-license-commercial-use)
- HunyuanVideo / 1.5 (Tencent Hunyuan Community License): the territory excludes the EU, UK and South Korea, covering both use and outputs there. Commercial use is otherwise allowed with restrictions, and HF gates it for EU users. — [HF model card](https://huggingface.co/tencent/HunyuanVideo-1.5), [DeepWiki](https://deepwiki.com/Tencent/HunyuanVideo/5-license-and-legal)

### Gaps
- No primary text was retrieved for the CogVideoX licence or for the output-ownership/commercial terms of each hosted API (fal, Kling, ByteDance, MiniMax, Google). Check each provider's ToS before launch.
- The FLUX.1 [dev] weights are non-commercial for self-hosting (from memory, not verified this pass). The hosted fal endpoint terms differ. Verify both.

## Q4. Upscaling 720p to 1080×1920

### Takeaway
FFmpeg Lanczos scaling (704×1280 or 720×1280 → 1080×1920, plus fps conversion to 30) costs nothing beyond CPU time on the existing media worker. An AI upscale on fal (Topaz) costs about $0.10 per 5 s clip, which roughly doubles the cost of a $0.10 Turbo clip. Use AI upscaling only for paid or premium renders.

### Cited findings
- fal Topaz video upscale: $0.01/s up to 720p output, **$0.02/s for 720p to 1080p**, $0.08/s above 1080p, double for 60 fps. A 5 s clip to 1080p is therefore about $0.10. Topaz Starlight Precise 2.6 reportedly costs $1.20 per 10 s. — [fal Topaz llms.txt](https://fal.ai/models/fal-ai/topaz/upscale/video/llms.txt), [fal upscaler guide](https://fal.ai/learn/tools/video-to-video-upscalers)
- WaveSpeed SeedVR2 video: $0.10 per run (5 s minimum billing). fal SeedVR2 image upscale costs $0.001/MP. — [WaveSpeed](https://wavespeed.ai/docs/docs-api/wavespeed-ai/seedvr2-video), [fal pricing](https://fal.ai/pricing)
- Alternatively, generate natively at 1080p: Seedance V1 Pro Fast 1080p 5 s ≈ $0.243 ([fal](https://fal.ai/models/fal-ai/bytedance/seedance/v1/pro/fast/image-to-video/llms.txt)) and LTX-2 Fast ~$0.04/s at 1080p (unverified). Both skip the upscaling step.

### Inferences / worked scenario costs
"Ad" = 15 s = 3 × 5 s clips + 3 storyboard frames. "20 test ads with one redraw each" = each ad fully generated twice (40 ad-equivalents).

| Stack | Frames (3) | Clips (3) | Upscale | **Per 15 s ad** | **20 ads × 2** |
|---|---|---|---|---|---|
| A. Floor: Z-Image/FLUX 2 Flash (~$0.01 at 2 MP) + Wan 2.2 Turbo 720p + FFmpeg | $0.03 | $0.30 | $0 | **$0.33 (₹28)** | **$13.20 (₹1,122)** |
| B. Fidelity-cheap: Nano Banana 2.1 ($0.04) + Seedance V1 Pro Fast 720p (≈$0.108) + FFmpeg | $0.12 | $0.324 | $0 | **$0.44 (₹38)** | **$17.76 (₹1,510)** |
| B'. Same as B with native 1080p Seedance V1 Pro Fast | $0.12 | $0.729 | $0 | $0.85 (₹72) | $33.96 (₹2,887) |
| C. Quality: Nano Banana 2.1 + Kling 2.6 Pro ($0.35) + Topaz ($0.10) | $0.12 | $1.05 | $0.30 | **$1.47 (₹125)** | **$58.80 (₹4,998)** |
| D. Premium: Nano Banana Pro ($0.15) + Kling 3 ($0.56 to $0.70) + Topaz | $0.45 | $1.68 to $2.10 | $0.30 | $2.43 to $2.85 (₹207 to 242) | $97 to $114 (₹8,262 to 9,690) |
| E. Self-host TI2V-5B on RunPod community 4090 (compute only) + FLUX schnell | ~$0.02 | ~$0.15 | $0 | ~$0.17 + idle/cold start/ops | ~$7 + idle |

- If "one redraw" means only one scene is redrawn per ad (1 frame + 1 clip), stack A costs 20 × ($0.33 + $0.11) = $8.80 (₹748) and stack B costs 20 × ($0.444 + $0.148) = $11.84 (₹1,006).
- Recommendation for testing and beta: run A and B side by side on the same 20 briefs, budget about $35 total, and use Kling 2.6 Pro as a quality reference on a few. All costs exclude LLM scripting, TTS, music and failed or retried generations. Add a 20 to 30% buffer.

### Gaps
- No quality benchmarks comparing FFmpeg Lanczos with Topaz for 720→1080 on AI video were found. Run a small internal A/B test.
- Real-ESRGAN pricing on fal or Replicate was not retrieved.
