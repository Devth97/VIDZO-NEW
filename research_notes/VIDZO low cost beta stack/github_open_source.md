# GitHub / open-source options to cut VIDZO cost (snapshot 2026-11-28)

Method note: star counts, SPDX licence ids and last-push dates for every GitHub repo below were pulled from the GitHub REST API (`gh api repos/<owner>/<repo>`) on 2026-11-28; weights-licence tags and last-modified dates were pulled from the Hugging Face model API (`huggingface.co/api/models/<id>`) the same day. Format used: **stars / code licence / last push**. "Code licence" and "weights licence" are always listed separately. "NOASSERTION" means GitHub could not detect a standard licence (custom licence). Nothing here is legal advice; custom licences must be read in full before production use.

Relation to the earlier screening list (`reports/VIDZO repository shortlist.csv`): that list covered UI, forms, data fetching, uploads (Uppy, tus-js-client), jobs (Trigger.dev), provider SDKs (fal-js, js-genai), FFmpeg, PySceneDetect, OpenCut, Remotion, SAM2, Langfuse, promptfoo, OpenTelemetry-js, pgTAP, Playwright, axe-core, supabase-js, xyflow and Firecrawl. All of these remain relevant and are not repeated in depth here, except where new facts change the call: PySceneDetect is actively maintained (pushed 2026-11-28), Remotion's paid terms are now quantified (below), and OpenTelemetry-js is active (pushed 2026-11-28). The rest of these notes cover new, cost-saving finds: open models, GPU tooling and self-hostable plumbing.

## 1. Open video generation / image-to-video models and inference optimisers

### Takeaway
For commercial-safe self-hosted image-to-video, **Wan 2.2 (Apache-2.0 code and weights)** is the cleanest choice. TI2V-5B runs 720p at 24 fps on a 24 GB card, and the 14B I2V model needs 80 GB unless you use community low-VRAM tooling. **LTX-2 / 2.3 / 2.5** is free to use commercially until the company reaches $10M annual revenue and is the strongest open audio+video option. HunyuanVideo 1.5 is commercially usable in India but not in the EU, UK or South Korea. Open weights for Wan stopped at 2.2: Wan 2.5 and 2.6 appear to be API-only. **WanGP is not suitable inside a paid SaaS without a separate licence.**

### Cited Findings
**Models (code / weights)**
- Wan2.2: 18,983 stars, Apache-2.0, pushed 2026-09-21. Wan2.1: 17,510 stars, Apache-2.0, pushed 2026-03-05 — [Wan2.2](https://github.com/Wan-Video/Wan2.2), [Wan2.1](https://github.com/Wan-Video/Wan2.1)
- Wan2.2 weights: TI2V-5B and I2V-A14B are tagged apache-2.0 on Hugging Face — [HF TI2V-5B](https://huggingface.co/Wan-AI/Wan2.2-TI2V-5B), [HF I2V-A14B](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B)
- Wan2.2 models: T2V-A14B and I2V-A14B (MoE, 480p/720p), TI2V-5B (720p at 1280×704 or 704×1280, 24 fps, high-compression VAE), S2V-14B (speech-to-video) and Animate-14B. The 14B single-GPU commands "can run on a GPU with at least 80GB VRAM". TI2V-5B needs at least 24 GB (e.g. RTX 4090) with offload and makes a 5 s 720p clip in under 9 minutes on one consumer GPU. Latest README news: Animate-14B added to Diffusers on 2025-11-13 — [Wan2.2 README](https://github.com/Wan-Video/Wan2.2)
- The open Wan line appears to have ended at 2.2. Alibaba's Wan2.6 press release describes access via Model Studio and the Wan website. A third-party listing says open weights are frozen at 2.2 and 2.5+ is closed/API-only, but MindStudio's model page calls Wan 2.6 open source, so the sources conflict — [Alibaba Wan2.6 press release](https://www.alibabacloud.com/press-room/alibaba-unveils-wan2-6-series-enabling-everyone), [Vivideo listing](https://vivideo.ai/ai-models/wan-video), [MindStudio blog](https://www.mindstudio.ai/blog/what-is-wan-2-6-image)
- LTX-2: 10,443 stars, Apache-2.0 code, pushed 2026-11-24. LTX-Video: 11,516 stars, Apache-2.0, pushed 2026-11-02. Both weights repos on Hugging Face are tagged `license:other` — [LTX-2](https://github.com/Lightricks/LTX-2), [LTX-Video](https://github.com/Lightricks/LTX-Video), [HF LTX-2](https://huggingface.co/Lightricks/LTX-2)
- LTX-2 README: LTX-2.5 is the recommended model, and LTX-2.3 is "legacy" and needs a separate Gemma 3 text encoder. It produces synchronised audio and video. Pipelines cover T2V, I2V, V2V, audio-to-video, retake and dubbing. The DFR pipeline defaults to 1024×1536 at 24 fps, with optional 2x/4x fps and 4K. The distilled pipeline uses 8+4 steps. The 2.5 download is about 66 GiB, `fp8-cast` plus CPU/disk offload is suggested for small GPUs, and no VRAM figures are published — [LTX-2 README](https://github.com/Lightricks/LTX-2)
- LTX-2 Community License (dated 2026-01-05, also shipped in ComfyUI-LTXVideo): entities with annual revenue of at least $10,000,000 must get a paid commercial licence, and affiliates are counted together. Lightricks' licence page says companies under $10M can self-host and use it commercially for free. A third-party guide notes some marketing says "ARR", which is a possible ambiguity — [ComfyUI-LTXVideo LICENSE](https://github.com/Lightricks/ComfyUI-LTXVideo/blob/master/LICENSE), [ltx.io licence page](https://ltx.io/model/license), [ScanCode entry](https://scancode-licensedb.aboutcode.org/ltx-2-cla-2026.html), [Layer3 guide](https://www.layer3labs.io/guides/ltx-2-5-pricing)
- HunyuanVideo: 12,839 stars, pushed 2026-10-08. HunyuanVideo-1.5: 4,621 stars, pushed 2026-04-10. Both use a custom licence — [HunyuanVideo](https://github.com/Tencent-Hunyuan/HunyuanVideo), [HunyuanVideo-1.5](https://github.com/Tencent-Hunyuan/HunyuanVideo-1.5)
- Tencent Hunyuan Community License (HunyuanVideo 1.5): a royalty-free licence within the "Territory", which excludes the EU, UK and South Korea. A separate licence is needed above 100M MAU. Outputs may not be used to improve other AI models. The AUP requires machine-generated content in public contexts to be identified as such. Tencent claims no rights in outputs — [HF LICENSE](https://huggingface.co/tencent/HunyuanVideo-1.5/blob/main/LICENSE)
- CogVideo (now zai-org): 13,235 stars, Apache-2.0 code, last push 2025-11-04 (slowing). CogVideoX1.5-5B-I2V weights are tagged `license:other` — [CogVideo](https://github.com/zai-org/CogVideo), [HF](https://huggingface.co/zai-org/CogVideoX1.5-5B-I2V)
- Open-Sora: 29,958 stars, Apache-2.0, pushed 2026-04-09 — [Open-Sora](https://github.com/hpcaitech/Open-Sora)
- SkyReels-V2: 7,852 stars, custom Skywork terms, pushed 2026-01-29. The LICENSE asks users not to use the model for internet services without proper safety review and filing. The weights are tagged `license:other` — [SkyReels-V2 LICENSE](https://github.com/SkyworkAI/SkyReels-V2/blob/main/LICENSE.txt), [HF](https://huggingface.co/Skywork/SkyReels-V2-I2V-14B-720P)
- Mochi: 3,769 stars, Apache-2.0, pushed 2026-10-22. The mochi-1-preview weights are apache-2.0 — [mochi](https://github.com/genmoai/mochi), [HF](https://huggingface.co/genmo/mochi-1-preview)

**Optimisers / runners**
- ComfyUI (now Comfy-Org/ComfyUI): 148,969 stars, GPL-3.0, pushed 2026-11-28. ComfyUI-Manager and KJNodes are also GPL-3.0 — [ComfyUI](https://github.com/Comfy-Org/ComfyUI), [Manager](https://github.com/Comfy-Org/ComfyUI-Manager), [KJNodes](https://github.com/kijai/ComfyUI-KJNodes)
- kijai/ComfyUI-WanVideoWrapper: 6,839 stars, Apache-2.0, pushed 2026-11-13. city96/ComfyUI-GGUF (quantised GGUF loaders): 4,293 stars, Apache-2.0, pushed 2026-01-12 — [WanVideoWrapper](https://github.com/kijai/ComfyUI-WanVideoWrapper), [ComfyUI-GGUF](https://github.com/city96/ComfyUI-GGUF)
- WanGP (deepbeepmeep/WanGP, formerly Wan2GP): 12,339 stars, pushed 2026-11-26, version v20.21 (24 Nov 2026). It supports Wan 2.1/2.2, LTX-2/2.3/2.5, Hunyuan 1/1.5, Qwen Image, Flux Klein, Z-Image and more. "Select models" run in as little as 4 GB VRAM — [WanGP README](https://github.com/deepbeepmeep/Wan2GP)
- **WanGP Community License 2.0:** free to use, including at a company, and outputs may be sold. However, you "may not sell WanGP itself, white-label it, embed it in a paid product, or offer paid API / SaaS / hosted / OEM access to it without a separate written reseller or commercial license" — [WanGP LICENSE.txt](https://github.com/deepbeepmeep/WanGP/blob/main/LICENSE.txt)
- huggingface/diffusers: 34,986 stars, Apache-2.0, pushed 2026-11-28 — [diffusers](https://github.com/huggingface/diffusers)
- ModelTC/LightX2V (video-generation inference acceleration framework): 3,035 stars, Apache-2.0, pushed 2026-11-27 — [LightX2V](https://github.com/ModelTC/LightX2V)
- nunchaku (4-bit SVDQuant inference; repo now under nunchux-ai): 3,967 stars, Apache-2.0, pushed 2026-09-06 — [nunchaku](https://github.com/nunchux-ai/nunchaku)
- thu-ml/SageAttention: 4,027 stars, Apache-2.0, pushed 2026-01-17 — [SageAttention](https://github.com/thu-ml/SageAttention)
- ali-vilab/TeaCache: 1,396 stars, Apache-2.0, **last push 2025-06-08 (stale)** — [TeaCache](https://github.com/ali-vilab/TeaCache)
- ostris/ai-toolkit (LoRA training for brand/product LoRAs): 12,731 stars, MIT, pushed 2026-11-27 — [ai-toolkit](https://github.com/ostris/ai-toolkit)

### Inferences
- Best commercial-safe pick for VIDZO: Wan2.2 TI2V-5B (Apache weights, native 704×1280 portrait, 24 GB) via diffusers or ComfyUI-WanVideoWrapper. Use I2V-A14B on rented 80 GB GPUs (A100/H100) for the hero quality tier.
- LTX-2.x is likely the fastest and best-featured option (distilled, audio). It is free for VIDZO while revenue is under $10M, but it is not OSI-open, so record the licence version you accept.
- HunyuanVideo 1.5 is usable for India-only customers. Exclude it if VIDZO might serve EU/UK/Korean users or resell outputs there.
- ComfyUI's GPL-3.0 is not network copyleft, so running it unmodified as a backend service is generally fine. Any distributed modified build would carry GPL duties.
- WanGP can serve as an internal R&D/testing tool. It must not be the production engine behind paid generation without a commercial licence from its author. Use ComfyUI or diffusers in production.
- Native outputs are 24 fps at around 720p, so a 30 fps 1080×1920 delivery needs the upscaling and interpolation step (section 3).

### Gaps
- No primary-source VRAM numbers for LTX-2.5, HunyuanVideo 1.5, SkyReels-V2 or Mochi were gathered. The LTX README publishes none.
- Full terms of the CogVideoX weights licence and the SkyReels "other" licence were not read in full.
- Per-clip GPU-seconds for each model on L40S/A100/H100 were not measured. They are needed to compare against fal.ai pricing.

## 2. Open image generation / editing for storyboard frames and product fidelity; background removal

### Takeaway
**Qwen-Image and Qwen-Image-Edit (2509/2511), Z-Image-Turbo, FLUX.1 schnell and FLUX.2 klein 4B are Apache-2.0 weights** and safe for commercial self-hosting. **FLUX.1 Kontext dev and FLUX.2 dev weights are non-commercial**: outputs may be used commercially, but running the weights in a paid service needs a BFL licence. For cutouts, **BiRefNet (MIT code and weights) and rembg (MIT)** are safe. **BRIA RMBG-2.0 is CC BY-NC 4.0** and needs a paid agreement.

### Cited Findings
- QwenLM/Qwen-Image: 8,504 stars, Apache-2.0, pushed 2026-02-10. Weights for Qwen-Image, Qwen-Image-Edit-2509 and Qwen-Image-Edit-2511 (updated 2025-12-23) are all apache-2.0 — [repo](https://github.com/QwenLM/Qwen-Image), [HF Qwen-Image](https://huggingface.co/Qwen/Qwen-Image), [HF Edit-2509](https://huggingface.co/Qwen/Qwen-Image-Edit-2509), [HF Edit-2511](https://huggingface.co/Qwen/Qwen-Image-Edit-2511)
- Tongyi-MAI/Z-Image: 12,195 stars, Apache-2.0. Z-Image-Turbo weights are apache-2.0 — [repo](https://github.com/Tongyi-MAI/Z-Image), [HF](https://huggingface.co/Tongyi-MAI/Z-Image-Turbo)
- black-forest-labs/flux code: 26,087 stars, Apache-2.0, last push 2025-07-31. FLUX.1-schnell weights are apache-2.0 and FLUX.2-klein-4B weights are apache-2.0. FLUX.1-Kontext-dev, FLUX.2-dev and FLUX.2-klein-9B weights are `license:other` — [flux](https://github.com/black-forest-labs/flux), [HF schnell](https://huggingface.co/black-forest-labs/FLUX.1-schnell), [HF klein-4B](https://huggingface.co/black-forest-labs/FLUX.2-klein-4B), [HF FLUX.2-dev](https://huggingface.co/black-forest-labs/FLUX.2-dev)
- FLUX.1 Kontext dev is under the "FLUX.1 [dev] Non-Commercial License". Generated outputs "can be used for personal, scientific, and commercial purposes". It is a 12B BF16 model, and the card gives no self-serve commercial pricing — [HF Kontext-dev](https://huggingface.co/black-forest-labs/FLUX.1-Kontext-dev)
- SDXL base 1.0 weights: openrail++ (commercial use allowed with use-based restrictions) — [HF SDXL](https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0)
- tencent-ailab/IP-Adapter: 6,721 stars, Apache-2.0, **last push 2024-06-28 (stale; superseded by edit models)** — [IP-Adapter](https://github.com/tencent-ailab/IP-Adapter)
- danielgatis/rembg: 25,721 stars, MIT, pushed 2026-11-24 — [rembg](https://github.com/danielgatis/rembg)
- ZhengPeng7/BiRefNet: 4,466 stars, MIT, pushed 2026-10-25. Weights are MIT — [BiRefNet](https://github.com/ZhengPeng7/BiRefNet), [HF](https://huggingface.co/ZhengPeng7/BiRefNet)
- BRIA RMBG-2.0 weights: CC BY-NC 4.0. "Commercial use is subject to a commercial agreement with BRIA", either a self-host licence via the sales form or the Bria API — [HF RMBG-2.0](https://huggingface.co/briaai/RMBG-2.0)
- SAM2 (Apache-2.0, already in the earlier shortlist) remains the masking option.

### Inferences
- For "keep the real product exact", the cheapest reliable path is still a deterministic composite: cut out with BiRefNet or rembg, then composite the real product PNG and logo in FFmpeg over generated backgrounds, rather than trusting any generative edit model. Qwen-Image-Edit-2511 is the best Apache option for scene and background edits around the product.
- Avoid Kontext-dev and FLUX.2-dev in self-hosted production unless a BFL licence is bought. Calling them through fal.ai is a different arrangement (provider terms), so check fal's terms separately.

### Gaps
- FLUX.2-klein-9B licence text was not read (tag only). BFL's commercial-licence price was not found.
- No VRAM or latency numbers for Qwen-Image-Edit-2511 or Z-Image-Turbo were gathered from primary sources.

## 3. Upscaling and frame interpolation (720p/24 fps to 1080×1920 at 30 fps)

### Takeaway
Use **SeedVR2 (Apache code and weights)** or **FlashVSR (Apache)** for diffusion-based video upscaling on GPU, **Real-ESRGAN (BSD-3)** for cheap per-frame upscaling, and **Practical-RIFE (MIT)** for 24 to 30 fps. All are commercial-safe. Real-ESRGAN is unmaintained but stable.

### Cited Findings
- ByteDance-Seed/SeedVR: 1,469 stars, Apache-2.0, pushed 2026-01-27. SeedVR2-3B weights are apache-2.0 — [SeedVR](https://github.com/ByteDance-Seed/SeedVR), [HF SeedVR2-3B](https://huggingface.co/ByteDance-Seed/SeedVR2-3B)
- numz/ComfyUI-SeedVR2_VideoUpscaler: 3,007 stars, Apache-2.0, pushed 2026-11-26 (active community wrapper) — [repo](https://github.com/numz/ComfyUI-SeedVR2_VideoUpscaler)
- OpenImagingLab/FlashVSR: 1,987 stars, Apache-2.0, pushed 2026-10-16. Weights are apache-2.0 — [FlashVSR](https://github.com/OpenImagingLab/FlashVSR), [HF](https://huggingface.co/JunhaoZhuang/FlashVSR)
- xinntao/Real-ESRGAN: 37,713 stars, BSD-3-Clause, **last push 2024-08-06 (unmaintained)** — [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN)
- hzwer/Practical-RIFE: 1,054 stars, MIT, pushed 2026-08-27 — [Practical-RIFE](https://github.com/hzwer/Practical-RIFE)
- LTX-2's DFR pipeline has built-in optional 2x/4x fps and 4K modes — [LTX-2 README](https://github.com/Lightricks/LTX-2)

### Inferences
- The lowest-cost path to 30 fps is FFmpeg `minterpolate` or a simple frame-rate conversion from 24 fps, with RIFE only if motion judder is visible. Upscaling 704×1280 to 1080×1920 (about 1.5x) can often be done with Lanczos plus mild sharpening in FFmpeg. Reserve SeedVR2/FlashVSR for a "premium" render.

### Gaps
- No measured GPU time per 10 s clip for SeedVR2 or FlashVSR was found.

## 4. Video understanding / scene detection alternatives to paid Gemini

### Takeaway
A self-hosted pipeline can replace most Gemini reference analysis: **PySceneDetect (BSD-3)** cuts shots, **faster-whisper / WhisperX / whisper.cpp (MIT/BSD)** transcribe, and **Qwen3-VL (Apache-2.0 weights)** writes shot descriptions and structured JSON. Given how cheap Gemini Flash-class calls are per video, self-hosting mainly pays off at volume or for privacy. That inference is not priced here.

### Cited Findings
- Breakthrough/PySceneDetect: 5,677 stars, BSD-3-Clause, pushed 2026-11-28 (active) — [PySceneDetect](https://github.com/Breakthrough/PySceneDetect)
- soCzech/TransNetV2: 1,084 stars, MIT, **last push 2023-12-04 (unmaintained)** — [TransNetV2](https://github.com/soCzech/TransNetV2)
- QwenLM/Qwen3-VL: 20,270 stars, Apache-2.0, pushed 2026-01-30. Qwen3-VL-8B-Instruct and Qwen2.5-VL-7B-Instruct weights are apache-2.0 — [Qwen3-VL](https://github.com/QwenLM/Qwen3-VL), [HF Qwen3-VL-8B](https://huggingface.co/Qwen/Qwen3-VL-8B-Instruct), [HF Qwen2.5-VL-7B](https://huggingface.co/Qwen/Qwen2.5-VL-7B-Instruct)
- OpenGVLab/InternVL: 10,172 stars, MIT code, last push 2025-09-22 (slowing). InternVL3.5-8B weights are apache-2.0 — [InternVL](https://github.com/OpenGVLab/InternVL), [HF](https://huggingface.co/OpenGVLab/InternVL3_5-8B)
- Serving: vLLM 97,737 stars (Apache-2.0), SGLang 39,146 (Apache-2.0), Ollama 188,353 (MIT), all pushed 2026-11-28 — [vLLM](https://github.com/vllm-project/vllm), [SGLang](https://github.com/sgl-project/sglang), [Ollama](https://github.com/ollama/ollama)
- SYSTRAN/faster-whisper: 27,077 stars, MIT, pushed 2026-11-25. faster-whisper-large-v3 weights are MIT — [faster-whisper](https://github.com/SYSTRAN/faster-whisper), [HF](https://huggingface.co/Systran/faster-whisper-large-v3)
- m-bain/whisperX (word timestamps, useful for captions): 26,019 stars, BSD-2-Clause, pushed 2026-11-21 — [whisperX](https://github.com/m-bain/whisperX)
- ggml-org/whisper.cpp (CPU-friendly): 55,592 stars, MIT, pushed 2026-11-26. openai/whisper: 113,620 stars, MIT. whisper-large-v3-turbo weights are MIT — [whisper.cpp](https://github.com/ggml-org/whisper.cpp), [whisper](https://github.com/openai/whisper), [HF turbo](https://huggingface.co/openai/whisper-large-v3-turbo)
- Flags: linto-ai/whisper-timestamped is **AGPL-3.0**, and jianfch/stable-ts is **archived** — [whisper-timestamped](https://github.com/linto-ai/whisper-timestamped), [stable-ts](https://github.com/jianfch/stable-ts)

### Inferences
- A cheap hybrid for the beta: run PySceneDetect and faster-whisper on the existing Python FFmpeg worker (CPU is fine for short reference clips with smaller Whisper models). Send Gemini only keyframes plus the transcript instead of the full video, which cuts input tokens. Swap in Qwen3-VL-8B on a GPU only if Gemini cost or privacy becomes a problem.

### Gaps
- No primary benchmark comparing Qwen3-VL-8B and Gemini on ad-structure extraction. No measured GPU cost per reference video.

## 5. Programmatic video assembly, templating and captions

### Takeaway
Keep the FFmpeg worker as the core. Add **HyperFrames (Apache-2.0)**, **Revideo or Motion Canvas (MIT)**, or **MoviePy (MIT)** for templated motion graphics. **Remotion is free only for companies of up to 3 people.** Automated SaaS rendering above that costs $0.01 per render with a $100/month minimum.

### Cited Findings
- Remotion licence: the free licence covers "individuals and companies of up to 3 people". Company "Remotion for Automators" costs $0.01 per render, billed per 1,000 renders, with a $100/month minimum — [Remotion pricing](https://www.remotion.dev/docs/license/pricing)
- heygen-com/hyperframes (HTML to video): 91,703 stars, Apache-2.0, pushed 2026-11-28 — [hyperframes](https://github.com/heygen-com/hyperframes)
- Revideo (now midrender/revideo): 4,248 stars, MIT, pushed 2026-07-15 — [revideo](https://github.com/midrender/revideo)
- motion-canvas/motion-canvas: 20,434 stars, MIT, pushed 2026-07-02 — [motion-canvas](https://github.com/motion-canvas/motion-canvas)
- Zulko/moviepy: 15,227 stars, MIT, pushed 2026-08-26 — [moviepy](https://github.com/Zulko/moviepy)
- mifi/editly: 5,660 stars, MIT, **last push 2025-05-12 (slowing)** — [editly](https://github.com/mifi/editly)
- kkroening/ffmpeg-python: 11,023 stars, Apache-2.0, **last push 2024-08-04 (unmaintained)**. Alternatives: PyAV (3,351 stars, BSD-3, pushed 2026-11-27) and vidgear (3,742 stars, Apache-2.0, pushed 2026-11-23) — [ffmpeg-python](https://github.com/kkroening/ffmpeg-python), [PyAV](https://github.com/PyAV-Org/PyAV), [vidgear](https://github.com/abhiTronix/vidgear)
- Puppeteer (Apache-2.0, 95,913 stars) for headless HTML frame capture — [puppeteer](https://github.com/puppeteer/puppeteer)

### Inferences
- Captions: generate ASS/SRT from WhisperX word timestamps (or from the known script/voiceover text) and burn them in with FFmpeg's `subtitles`/`ass` filter. No paid caption API is needed.
- HyperFrames (Apache, very active) is a Remotion-like HTML template layer without a per-render fee, so it fits branded end-cards and kinetic text. It needs a headless Chromium render step on the worker, not on Cloudflare Workers.
- Remotion's $100/month minimum is a fixed cost. Avoid it during beta unless the team stays at 3 people or fewer (then it is free).

### Gaps
- Render throughput (seconds per 15 s 1080×1920 clip) for HyperFrames, Revideo and MoviePy on a small CPU VM was not measured.

## 6. Open TTS / voiceover and music generation (commercial licensing)

### Takeaway
Commercial-safe: **Kokoro-82M (Apache-2.0), Chatterbox (MIT), CosyVoice2 (Apache-2.0)** for voice, and **ACE-Step 1.5 (MIT) and YuE (Apache-2.0)** for music. **Non-commercial or restricted:** F5-TTS weights (CC BY-NC), XTTS-v2 (CPML, non-commercial, and the licensor is defunct), MusicGen weights (CC BY-NC), Fish Speech (revenue-capped, and hosted services excluded), IndexTTS (bilibili licence). Stable Audio Open is free only under $1M revenue.

### Cited Findings
- hexgrad/kokoro: 10,430 stars, Apache-2.0, last push 2025-08-06 (stable, quiet). Kokoro-82M weights are apache-2.0 with about 13.8M downloads — [kokoro](https://github.com/hexgrad/kokoro), [HF](https://huggingface.co/hexgrad/Kokoro-82M)
- resemble-ai/chatterbox: 28,173 stars, MIT, pushed 2026-11-04. Weights are MIT — [chatterbox](https://github.com/resemble-ai/chatterbox), [HF](https://huggingface.co/ResembleAI/chatterbox)
- CosyVoice (now QwenAudio/CosyVoice): 24,550 stars, Apache-2.0, pushed 2026-05-25. CosyVoice2-0.5B weights are apache-2.0 — [CosyVoice](https://github.com/QwenAudio/CosyVoice), [HF](https://huggingface.co/FunAudioLLM/CosyVoice2-0.5B)
- SWivid/F5-TTS: code is MIT (15,675 stars, pushed 2026-11-26), but **weights are cc-by-nc-4.0** — [F5-TTS](https://github.com/SWivid/F5-TTS), [HF](https://huggingface.co/SWivid/F5-TTS)
- XTTS-v2: Coqui Public Model License, "allows only non-commercial use of a machine learning model and its outputs". Coqui shut down around Dec 2023 to Jan 2024, and users report no response from the licensing email. The coqui-ai/TTS code is MPL-2.0 and last pushed 2024-08-16. The maintained fork idiap/coqui-ai-TTS (MPL-2.0) was pushed 2026-11-26 — [HF XTTS-v2 discussion](https://huggingface.co/coqui/XTTS-v2/discussions/65), [coqui-ai/TTS #4145](https://github.com/coqui-ai/TTS/discussions/4145), [idiap fork](https://github.com/idiap/coqui-ai-TTS)
- Piper: rhasspy/piper (MIT) is **archived**. Its successor OHF-Voice/piper1-gpl is **GPL-3.0** (pushed 2026-11-28) — [rhasspy/piper](https://github.com/rhasspy/piper), [piper1-gpl](https://github.com/OHF-Voice/piper1-gpl)
- fishaudio/fish-speech: Fish Audio Community License (2026-10-13). Commercial use is allowed only under a revenue threshold, and "any Hosted Service" needs a separate written licence — [fish-speech LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE)
- index-tts/index-tts: bilibili Model Use License Agreement (custom) — [index-tts LICENSE](https://github.com/index-tts/index-tts/blob/main/LICENSE)
- facebookresearch/audiocraft: code is MIT (23,983 stars, pushed 2026-03-03). musicgen-small **weights are cc-by-nc-4.0** — [audiocraft](https://github.com/facebookresearch/audiocraft), [HF musicgen-small](https://huggingface.co/facebook/musicgen-small)
- Stable Audio Open 1.0: weights under the Stability AI Community License. It makes up to 47 s of 44.1 kHz stereo and was trained on CC0/CC-BY/CC-Sampling+ audio from Freesound and FMA. The Community License is free for under $1M annual revenue, with an Enterprise licence above that. stable-audio-tools code is MIT — [HF](https://huggingface.co/stabilityai/stable-audio-open-1.0), [Stability licence](https://stability.ai/license), [stable-audio-tools](https://github.com/Stability-AI/stable-audio-tools)
- ACE-Step 1.5: 15,252 stars, MIT, pushed 2026-11-08, with MIT weights. ACE-Step v1 is Apache-2.0 (5,121 stars, pushed 2026-02-15) — [ACE-Step-1.5](https://github.com/ace-step/ACE-Step-1.5), [HF](https://huggingface.co/ACE-Step/Ace-Step1.5), [ACE-Step](https://github.com/ace-step/ACE-Step)
- YuE: 13,780 stars, Apache-2.0, pushed 2026-11-01. Weights are apache-2.0 — [YuE](https://github.com/multimodal-art-projection/YuE), [HF](https://huggingface.co/m-a-p/YuE-s1-7B-anneal-en-cot)
- HunyuanVideo-Foley (video-to-sound effects) weights are `license:other`, presumably Tencent-style and territory-limited (unverified) — [HF](https://huggingface.co/tencent/HunyuanVideo-Foley)

### Inferences
- Kokoro is the lowest-cost voiceover option because it is tiny (82M params) and practical on CPU. Chatterbox is the MIT choice when expressive or cloned voices are needed (voice cloning needs consent controls). For Indian languages, verify coverage per model, since Kokoro's Hindi support is limited (unverified here).
- For music beds, a curated royalty-free library is still cheaper and lower-risk than generation. ACE-Step 1.5 (MIT) is the best commercial-safe generator if one is wanted.

### Gaps
- Hindi, Tamil, Telugu and other Indian-language quality and licences for Kokoro, Chatterbox and CosyVoice were not verified.
- The exact Fish Audio revenue threshold figure was not captured.

## 7. SaaS plumbing that is free or self-hostable

### Takeaway
Most needs have MIT/Apache options: Better Auth, react-email, Postal, pg-boss / Graphile Worker / pgmq on the existing Supabase Postgres, tusd, Umami, PostHog (MIT outside `ee/`), Flagsmith (BSD-3), GrowthBook (MIT core), Refine, Uptime Kuma. **Flags:** listmonk, Grafana, Plausible, Unleash and openstatus are AGPL-3.0. Inngest is SSPL. Sentry self-hosted is FSL (no competing use). SigNoz and GrowthBook have proprietary `ee/` folders.

### Cited Findings
- Auth: better-auth/better-auth 30,911 stars, MIT, pushed 2026-11-27. nextauthjs/next-auth 28,392 stars, ISC, pushed 2026-07-22 — [better-auth](https://github.com/better-auth/better-auth), [next-auth](https://github.com/nextauthjs/next-auth)
- Email: resend/react-email 20,017 stars, MIT, pushed 2026-11-27. postalserver/postal (self-hosted mail server) 16,987 stars, MIT, pushed 2026-11-20. knadh/listmonk 24,490 stars, **AGPL-3.0** — [react-email](https://github.com/resend/react-email), [postal](https://github.com/postalserver/postal), [listmonk](https://github.com/knadh/listmonk)
- Queues: timgit/pg-boss 4,168 stars, MIT, pushed 2026-11-27. graphile/worker 2,455 stars, MIT, pushed 2026-11-25. pgmq/pgmq 5,420 stars, PostgreSQL licence, pushed 2026-11-18 — [pg-boss](https://github.com/timgit/pg-boss), [graphile worker](https://github.com/graphile/worker), [pgmq](https://github.com/pgmq/pgmq)
- inngest/inngest: 6,084 stars. LICENSE is "Server Side Public License, Version 1.0 … Apache 2.0 Future License" — [inngest LICENSE](https://github.com/inngest/inngest/blob/main/LICENSE.md)
- Trigger.dev (Apache-2.0) is already in the earlier shortlist.
- Uploads: tus/tusd 3,928 stars, MIT, pushed 2026-11-27 (the server the earlier shortlist said tus-js-client would need) — [tusd](https://github.com/tus/tusd)
- Observability: opentelemetry-js Apache-2.0 (pushed 2026-11-28). grafana/grafana 78,213 stars, **AGPL-3.0**. SigNoz 32,754 stars, MIT except `ee/` and `cmd/enterprise/`. getsentry/self-hosted 9,659 stars, **FSL-1.1-Apache-2.0** (any purpose other than "Competing Use"). GlitchTip (GitLab glitchtip-backend) 367 GitLab stars, last activity 2026-11-28 — [otel-js](https://github.com/open-telemetry/opentelemetry-js), [grafana](https://github.com/grafana/grafana), [SigNoz LICENSE](https://github.com/SigNoz/signoz/blob/main/LICENSE), [sentry self-hosted LICENSE](https://github.com/getsentry/self-hosted/blob/master/LICENSE.md), [GlitchTip](https://gitlab.com/glitchtip/glitchtip-backend)
- Uptime: louislam/uptime-kuma 94,980 stars, MIT. openstatus **AGPL-3.0** — [uptime-kuma](https://github.com/louislam/uptime-kuma), [openstatus](https://github.com/openstatusHQ/openstatus)
- Analytics: PostHog 41,210 stars, MIT except `ee/`. umami-software/umami 40,449 stars, MIT, pushed 2026-11-28. plausible/analytics 29,955 stars, **AGPL-3.0** — [PostHog LICENSE](https://github.com/PostHog/posthog/blob/master/LICENSE), [umami](https://github.com/umami-software/umami), [plausible](https://github.com/plausible/analytics)
- Feature flags: Flagsmith 10,464 stars, BSD-3-Clause. GrowthBook 8,666 stars, MIT except enterprise directories. Unleash 14,346 stars, **AGPL-3.0** — [flagsmith](https://github.com/Flagsmith/flagsmith), [GrowthBook LICENSE](https://github.com/growthbook/growthbook/blob/main/LICENSE), [unleash](https://github.com/Unleash/unleash)
- Admin: refinedev/refine 36,086 stars, MIT, pushed 2026-09-10 — [refine](https://github.com/refinedev/refine)
- Payments: razorpay/razorpay-node (official) 243 stars, MIT, pushed 2026-08-28 — [razorpay-node](https://github.com/razorpay/razorpay-node)
- Infra helpers on the current stack: cloudflare/workers-sdk (Apache-2.0), honojs/hono (MIT, 33,130 stars), drizzle-orm (Apache-2.0, 36,422 stars), supabase/supabase (Apache-2.0, 115,505 stars) — [workers-sdk](https://github.com/cloudflare/workers-sdk), [hono](https://github.com/honojs/hono), [drizzle](https://github.com/drizzle-team/drizzle-orm), [supabase](https://github.com/supabase/supabase)

### Inferences
- VIDZO already pays for nothing extra if it uses Supabase Auth plus pgmq or pg-boss on its existing Postgres for the render queue. This avoids a separate queue SaaS. Better Auth matters only if VIDZO leaves Supabase Auth.
- AGPL tools (Grafana, Plausible, listmonk, Unleash) are generally fine to self-host unmodified for internal use. Modifying them and exposing them to users triggers source-sharing duties. Prefer the MIT/BSD equivalents (Umami, Flagsmith, Uptime Kuma).
- Inngest under SSPL and Sentry under FSL are fine for internal self-hosting but are not OSI-open.

### Gaps
- Magic-link email cost: free SMTP options (Postal needs a dedicated IP, warm-up and DNS) were not costed against the current provider.
- No maintained open-source Razorpay webhook/subscription helper beyond the official SDKs was found.

## 8. GPU-runner tooling for occasional self-hosted generation

### Takeaway
**Modal examples (MIT), runpod-python (MIT), SkyPilot (Apache-2.0)** and **SaladTechnologies/comfyui-api (MIT)** make on-demand GPU jobs feasible for a tiny team. **runpod-workers/worker-comfyui is AGPL-3.0** and its template repo is stale.

### Cited Findings
- modal-labs/modal-examples: 1,296 stars, MIT, pushed 2026-11-26 — [modal-examples](https://github.com/modal-labs/modal-examples)
- runpod/runpod-python (serverless worker SDK): 319 stars, MIT, pushed 2026-11-25. runpod-workers/worker-template: 137 stars, MIT, **last push 2025-05-09**. runpod-workers/worker-comfyui: 750 stars, **AGPL-3.0**, pushed 2026-09-21 — [runpod-python](https://github.com/runpod/runpod-python), [worker-template](https://github.com/runpod-workers/worker-template), [worker-comfyui](https://github.com/runpod-workers/worker-comfyui)
- skypilot-org/skypilot (multi-cloud GPU launcher, spot instances): 10,899 stars, Apache-2.0, pushed 2026-11-28 — [skypilot](https://github.com/skypilot-org/skypilot)
- SaladTechnologies/comfyui-api (stateless REST wrapper around ComfyUI): 462 stars, MIT, pushed 2026-09-18 — [comfyui-api](https://github.com/SaladTechnologies/comfyui-api)
- fal-ai/fal (Python SDK for deploying your own apps on fal): 985 stars, Apache-2.0, pushed 2026-11-27 — [fal](https://github.com/fal-ai/fal)

### Inferences
- The pragmatic low-ops path is to package Wan2.2 TI2V-5B (or LTX-2 distilled) plus SeedVR2 as a diffusers or ComfyUI headless container. Wrap it with comfyui-api (MIT) rather than the AGPL RunPod worker, and deploy on Modal or RunPod serverless, which scale to zero. Then route only a "budget" tier there while fal.ai stays the default, and compare the real cost per clip.
- Cold starts with 20–66 GB of weights are the main hidden cost. Keep the weights on a network volume.

### Gaps
- No primary per-second GPU prices (Modal, RunPod, India-region providers such as E2E Networks) were gathered. That belongs to the pricing workstream and is needed before any break-even claim against fal.ai.
- No data on cold-start times for these images.
