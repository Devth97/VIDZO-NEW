# Low-cost hosting for the VIDZO FFmpeg render worker and Cloudflare Workers platform pieces (researched 2026-11-28)

Assumptions used in every cost estimate below (my own arithmetic, not vendor figures):
- Baseline workload: 100 renders/month × 2 min = 12,000 s of active render time at 2 vCPU / 4 GB. That is 24,000 vCPU-s and 48,000 GiB-s per month.
- Worst case: each render runs alone and the instance idles about 5 min before it sleeps. That gives 100 × 7 min = 42,000 s of instance time per month.
- Output: 100 videos × ~20 MB is about 2 GB/month of egress, which is negligible.
- INR is at ₹85/USD. The EUR→USD rate of ~1.10 is my assumption and was not sourced. Always confirm the price in the vendor console before you pay.

## (a) Python + FFmpeg render container: free allowance, cost for ~100 two-minute renders/month, cold start, HTTPS, disk, caveats

### Takeaway
Two options cover this workload at no cost or near it, and both scale to zero behind an HTTPS endpoint:
- **Google Cloud Run** (request-based billing): the free tier covers it entirely, at $0 (₹0). The free tier stretches to roughly 750 two-minute renders/month.
- **Cloudflare Containers:** the $5/mo Workers Paid plan includes enough usage that the overage is under $1. Total ≈ $5–6/mo (₹425–510), and it sits on the same platform as the Workers.

Other options:
- **Fly.io** costs about $0.30–$1.10 of machine time per month, plus rootfs storage. That may fall inside its $5/mo usage credit for card-verified accounts, which needs verifying.
- **Hetzner CPX22** is the cheapest fixed-price always-on VPS, at about €17–27/mo.
- **Not suitable:** Render, Koyeb, Railway Free, Oracle Always Free and GitHub Actions. The reasons are price, retired free tiers, reclamation risk or terms of service.

### Cited Findings

**Cloudflare Containers**
- Containers require the Workers Paid plan ($5/mo). Memory, CPU and disk are "N/A" on the Free plan. — [CF Containers pricing](https://developers.cloudflare.com/containers/pricing/)
- Workers Paid includes per month: 25 GiB-hours of memory, 375 vCPU-minutes of CPU and 200 GB-hours of disk. — [CF Containers pricing](https://developers.cloudflare.com/containers/pricing/)
- Overage rates: memory $0.0000025/GiB-s, CPU $0.000020/vCPU-s, disk $0.00000007/GB-s. — [CF Containers pricing](https://developers.cloudflare.com/containers/pricing/)
- Instance types: lite (1/16 vCPU, 256 MiB, 2 GB), basic (1/4, 1 GiB, 4 GB), standard-1 (1/2, 4 GiB, 8 GB), standard-2 (1, 6 GiB, 12 GB), standard-3 (2, 8 GiB, 16 GB), standard-4 (4, 12 GiB, 20 GB). No type is exactly 2 vCPU / 4 GB, so the 2-vCPU choice is standard-3 with 8 GiB. — [CF Containers pricing](https://developers.cloudflare.com/containers/pricing/)
- Billing and scale to zero:
  - Billing is per 10 ms of active running.
  - Charges start when a request arrives or the container is started, and stop when the instance sleeps after a timeout.
  - Memory and disk are billed on the provisioned size; CPU is billed only on active usage.
  — [CF Containers pricing](https://developers.cloudflare.com/containers/pricing/)
- Egress: 500 GB/month included and then $0.04/GB for "everywhere else" (India falls here), versus 1 TB included and then $0.025/GB for North America and Europe. — [CF Containers pricing](https://developers.cloudflare.com/containers/pricing/)
- Each container has its own Durable Object, and Workers and Durable Objects are billed separately. Snapshots are free during the public beta, with pricing to come at GA, so the product is still partly beta. — [CF Containers pricing](https://developers.cloudflare.com/containers/pricing/)

**Fly.io**
- Free allowance:
  - New accounts start on the Free plan with $1 of credit and no card.
  - After you add a card, you get "$5 of usage each month" covering Machines, volumes, data transfer and more.
  - The Free plan is capped at 3 Machines.
  - Fly removed its free allowances for new orgs in 2024, so this monthly $5 credit is worth confirming in the dashboard (see Gaps).
  — [Fly.io pricing](https://docs.fly.io/about/pricing)
- Machine prices: shared-cpu-2x with 2 GB is $13.39/mo and performance-2x with 4 GB is $66.00/mo (Ashburn). Machines are billed per second while running. The page lists no 4 GB shared-cpu-2x price. — [Fly.io pricing](https://docs.fly.io/about/pricing)
- Stopped Machines are billed $0.15/GB-month for rootfs. Volumes are $0.15/GB-month, including while detached. — [Fly.io pricing](https://docs.fly.io/about/pricing)
- Outbound bandwidth is $0.12/GB in "Africa and India" versus $0.02/GB in North America and Europe. A dedicated IPv4 is $2/mo; shared IPv4 and IPv6 are free. — [Fly.io pricing](https://docs.fly.io/about/pricing)

**Google Cloud Run**
- Request-based billing free tier per month: 180,000 vCPU-s, 360,000 GiB-s and 2M requests. Beyond that, $0.000024/vCPU-s. — [Cloud Run pricing via search snippet](https://cloud.google.com/run/pricing)
- Instance-based billing free tier: 240,000 vCPU-s and 450,000 GiB-s, then $0.000018/vCPU-s. — [Cloud Run pricing via search snippet](https://cloud.google.com/run/pricing)
- The pricing page would not render in my fetch tool, so these figures come from search snippets that may be cached. A third-party claim of an "August 2026 refresh" that cut request-based rates is unverified.
- Limits: requests time out after at most 60 minutes. An instance can have up to 32 GiB of memory and 8 vCPUs. — [Cloud Run quotas](https://docs.cloud.google.com/run/quotas)

**Railway**
- Plans:
  - Free: $0, with $1/mo of credit, 1 vCPU / 0.5 GB per service, and services sleep after 5–10 min without outbound traffic.
  - Free Trial: $5 one-time, valid 30 days, 2 vCPU / 1 GB.
  - Hobby: $5/mo including $5 of usage, up to 48 vCPU / 48 GB, described as always-on.
  - Pro: $20/mo per workspace.
  — [Railway pricing](https://railway.com/pricing)
- Usage rates: CPU $0.00000772/vCPU-s (about $20/vCPU-mo), memory $0.00000386/GB-s (about $10/GB-mo), volumes about $0.15/GB-mo, egress $0.05/GB. — [Railway pricing](https://railway.com/pricing)

**Render**
- Free web services get 512 MB RAM, which is too small for 1080x1920 FFmpeg work. Background workers start at $7/mo. — [Render pricing](https://render.com/pricing)
- A 2 CPU / 4 GB service is $85/mo. Persistent disk is $0.25/GB-mo. Workspace plans: Hobby $0 + compute, Pro $25 + compute. — [Render pricing](https://render.com/pricing)

**Koyeb**
- Koyeb was acquired by Mistral AI on Feb 17, 2026. — [Koyeb blog](https://www.koyeb.com/blog/koyeb-is-joining-mistral-ai-to-build-the-future-of-ai-infrastructure); [SiliconANGLE](https://siliconangle.com/2026/02/17/mistral-ai-acquires-ai-infrastructure-startup-koyeb/)
- Koyeb said "The Starter plan will soon be removed and new users will instead need to subscribe to the Pro, Scale, or Enterprise plan." — [Koyeb blog](https://www.koyeb.com/blog/koyeb-is-joining-mistral-ai-to-build-the-future-of-ai-infrastructure)
- The pricing page now shows Pro at $29/mo with $10 of compute included, Scale at $299/mo, and Enterprise from $1,000/mo. No 2 vCPU / 4 GB general instance is listed. — [Koyeb pricing](https://www.koyeb.com/pricing)
- A third party reports that new accounts default to Pro with a card required (pricing check dated Sept 2026). — [SnapDeploy](https://snapdeploy.dev/blog/koyeb-vs-free-container-tier)

**Oracle Cloud Always Free**
- The current Oracle doc says the A1 Always Free allowance is 1,500 OCPU-hours and 9,000 GB-hours per month, "equivalent to 2 OCPUs and 12 GB of memory." That is half the commonly quoted 4 OCPU / 24 GB, so the brief's figure is outdated. — [Oracle Always Free resources](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- The allowance also includes 200 GB of total block/boot storage and 10 TB/month of outbound data. Instances must be in the home region. — [Oracle Always Free resources](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- Idle reclamation: Oracle may reclaim an instance if, over 7 days, 95th-percentile CPU is below 20%, network is below 20%, and memory is below 20% (memory applies to A1 only). — [Oracle Always Free resources](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- "Out of host capacity" errors happen. Oracle's remedies are to retry, try another availability domain, or upgrade to Pay As You Go (Always Free resources stay free after the upgrade). — [Oracle Always Free resources](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm)
- Users report Always Free A1 instances being administratively disabled after limit changes, including one Mumbai instance. This is anecdotal forum evidence. — [Oracle Community](https://community.oracle.com/customerconnect/discussion/972539/cannot-change-ampere-a1-compute-resource-allocation)
- India signup: card rejections are the usual cause of failure. RuPay, prepaid, virtual and PIN-debit cards tend to be refused. This comes from a single blog. — [DEV Community guide](https://dev.to/ashish-codejourney/getting-a-free-oracle-cloud-vps-from-india-the-full-guide-and-the-rupay-wall-nobody-warns-you-4p5o)

**Hetzner**
- Hetzner raised prices twice in 2026: on April 1 (new and existing products) and on June 15 (new orders and rescales). — [Hetzner price adjustment doc](https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/); [Tom's Hardware](https://www.tomshardware.com/tech-industry/hetzner-to-raise-prices-by-up-to-37-percent-from-april-1)
- The Cost-Optimized (CX) line is shown as "Currently not available." — [Hetzner Cloud](https://www.hetzner.com/cloud)
- Current Regular Performance prices, all excl. VAT and incl. IPv4:
  - CPX22 (2 vCPU AMD, 4 GB, 80 GB NVMe): €16.99/mo in Helsinki, €19.99/mo in Nuremberg, €26.99/mo in Singapore (with 1 TB of traffic). €0.0272/hour.
  - CPX32 (4 vCPU / 8 GB): €30.49/mo in Helsinki, €49.49/mo in Singapore.
  - EU plans include 20 TB of traffic.
  — [Hetzner Regular Performance](https://www.hetzner.com/cloud/regular-performance/)

**GitHub Actions as a render runner**
- GitHub's terms say: "don't use Actions as a content delivery network or as part of a serverless application." — [GitHub Additional Product Terms](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features)
- For GitHub-hosted runners, they also prohibit "any other activity unrelated to the production, testing, deployment, or publication of the software project" of the repository. — [GitHub Additional Product Terms](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features)
- They bar offering Actions as a service for commercial purposes. — [GitHub Additional Product Terms](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features)

**AWS**
- Accounts created on or after July 15, 2025 get $100 in credits, up to $200 after onboarding activities, instead of the 12-month free tier. The Free plan lasts at most 6 months. — [AWS What's New](https://aws.amazon.com/about-aws/whats-new/2025/07/aws-free-tier-credits-month-free-plan); [AWS News Blog](https://aws.amazon.com/blogs/aws/aws-free-tier-update-new-customers-can-get-started-and-explore-aws-with-up-to-200-in-credits)
- Older accounts stay on the legacy free tier. — [AWS News Blog](https://aws.amazon.com/blogs/aws/aws-free-tier-update-new-customers-can-get-started-and-explore-aws-with-up-to-200-in-credits)

### Inferences

These are my calculations from the cited rates.

**Cost and fit by option**

| Option | Monthly cost for 100 × 2 min renders (worst case in brackets) | Fit and main caveat |
|---|---|---|
| Cloud Run (request-based) | $0. Uses 24,000 vCPU-s of 180k and 48,000 GiB-s of 360k [84k / 168k, still free]. | Free ceiling is about 90,000 instance-seconds, roughly 750 renders/month. HTTPS *.run.app endpoint included; scales to zero. Needs a GCP billing account with a card. |
| Cloudflare Containers (standard-3) | $5 plan + about $0.05 [about $0.65]. Total about $5–6 (₹425–510). | Workers Paid also lifts the Worker cron and CPU limits, so it does double duty (see part b). Container product is partly beta. |
| Fly.io performance-2x 4 GB | About $0.31 machine time [about $1.07] + about $0.30 rootfs; under $2/mo, possibly $0 under the $5 credit. | Use performance CPUs, not shared, for sustained FFmpeg work. India egress is $0.12/GB. |
| Railway Hobby | $5/mo. Usage-only billing would be about $0.37 (CPU + memory for 12,000 s), inside the $5 credit; always-on 2 vCPU / 4 GB at list rate would be about $60/mo. | Hobby is described as always-on, so the usage-only figure needs verifying. |
| Hetzner CPX22 | About €17–20 (≈ $19–22, ₹1,600–1,900) in Helsinki or Nuremberg; €26.99 in Singapore. | Cheapest predictable always-on box with 80 GB disk. You manage TLS (e.g. Caddy or a Cloudflare Tunnel) and patching. |
| Render | $85/mo for 2 CPU / 4 GB. | Too expensive; free tier is too small. |
| Koyeb | At least $29/mo (Pro). | No longer a free option for a new beta. |
| Oracle Always Free | $0 for a 2 OCPU / 12 GB ARM box. | A low-volume render box will likely sit below the 20% idle thresholds and be reclaimed unless upgraded to Pay As You Go. Capacity and Indian card problems make it unreliable. Treat it as a backup or dev box only. |
| GitHub Actions | Not costed. | Rendering customer ads for a SaaS is "unrelated to" the repo's software project and is a serverless-style use, so it would breach the terms. Do not use it for production renders. |
| AWS Lambda / Fargate | Not costed. | New accounts only get time-limited credits, which do not make a durable free host. |

**Cloud Run notes**
- On request-based billing the HTTP request must stay open for the 1–3 min render, which is fine under the 60-min timeout. Alternatively, use Cloud Run Jobs triggered from a Worker or queue.
- Region choice matters. Mumbai (asia-south1) is believed to be a Tier 2 (pricier) region, which is unverified. The free tier makes that moot at this volume.

**Cloudflare Containers arithmetic (standard-3, 2 vCPU / 8 GiB / 16 GB)**
- Memory: 8 GiB × 12,000 s = 26.7 GiB-h, so 1.7 GiB-h over the included 25 ≈ $0.015. Worst case is 93 GiB-h ≈ $0.62 overage.
- CPU: 24,000 vCPU-s = 400 vCPU-min, so 25 min over the included 375 ≈ $0.03.
- Disk: 53 GB-h, or 187 GB-h worst case, both under the included 200 GB-h.
- Egress is negligible.

**Fly.io arithmetic**
- performance-2x at $66/mo ≈ $0.0000255/s, giving about $0.31 at baseline and $1.07 worst case.
- Rootfs storage for a ~2 GB image is about $0.30.

**Railway arithmetic**
- Usage-only: (2 × $0.00000772 + 4 × $0.00000386) × 12,000 s ≈ $0.37.
- Always-on 2 vCPU / 4 GB at list rate: $20 × 2 + $10 × 4 ≈ $60/mo.

**Free tiers and commercial use**
- None of the fetched pages for Cloudflare, Fly, Cloud Run, Railway or Render state a commercial-use ban on their free or included tiers.
- GitHub Actions' terms are the explicit restriction.
- Oracle Always Free is usable commercially, but it carries no SLA and can be reclaimed.

### Gaps
- **Fly.io:** whether the "$5 of usage each month after adding a card" applies to every new org in late 2026. It conflicts with reports that Fly ended free allowances in 2024, so confirm in the dashboard. Fly's per-second rates and the shared-cpu-2x 4 GB price did not load.
- **Cloud Run:**
  - The official pricing page did not render, so the free-tier numbers come from search snippets.
  - Not confirmed: whether the free tier applies in asia-south1, and asia-south1's tier.
  - Cold-start times and whether in-memory /tmp counts against the 4 GiB were not verified.
- **Cold starts:** I found no sourced cold-start figures for Cloudflare Containers or Fly, so measure them during the beta.
- **Railway:** whether Hobby bills by actual utilization or provisioned size, whether app sleeping is available on Hobby, and which regions it offers (Singapore or India).
- **AWS Lambda:** current always-free amounts (historically 1M requests and 400k GB-s) and its limits (historically 10 GB memory and 15 min) could not be verified from 2026 sources.
- **GitHub Actions:** runner pricing was not fetched.
- **Hetzner:** USD prices and Indian GST treatment were not checked.

## (b) Cloudflare Workers Free vs Paid, Hyperdrive and R2 for VIDZO's platform pieces

### Takeaway
A once-per-minute cron doing a few Postgres queries fits the Free plan's counts but is risky on its 10 ms CPU limit per invocation:
- **Counts:** 1,440 invocations/day against 100k requests/day, 5 crons allowed, and 100k Hyperdrive queries/day.
- **CPU:** time spent waiting on I/O may not count, but the database driver's setup and parsing can push past 10 ms.
- **Containers** need Paid anyway.

So budget for Workers Paid at $5/mo (₹425), which gives 5 min of CPU per cron, unlimited Hyperdrive queries and 1,000 crons. R2's free tier (10 GB, free egress) covers beta video storage at this volume.

### Cited Findings

**Workers: Free vs Paid**
- Free limits:
  - 100,000 requests/day.
  - 10 ms of CPU per HTTP request and per Cron Trigger.
  - 50 subrequests per invocation.
  - 5 Cron Triggers per account.
  - 100 Workers per account.
  - 128 MB of memory per isolate.
  — [CF Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
- Paid limits:
  - No daily request limit.
  - Up to 5 min of CPU per HTTP request (default 30 s).
  - Cron CPU: 5 min (default 30 s) for intervals under 1 hour, 15 min for intervals of 1 hour or more.
  - 10,000 subrequests per invocation (configurable up to 10M).
  - 1,000 Cron Triggers.
  - 500 Workers.
  — [CF Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
- On both plans, cron wall-clock duration is capped at 15 min, while HTTP wall time is unlimited. — [CF Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
- Paid pricing ($5/mo minimum): 10M requests/month included then $0.30 per million; 30M CPU-ms/month included then $0.02 per million CPU-ms. There are no egress or bandwidth charges, and static asset requests are free. — [CF Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)

**Hyperdrive**
- Free: 100,000 database queries/day, resetting at 00:00 UTC, and operations over the limit fail with an error. Paid: unlimited queries. — [CF Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)
- Hyperdrive limits:
  - Max origin connections per configuration: about 20 on Free versus up to 1,500 on Paid.
  - Configs: 10 per account on Free, 100 on Paid.
  - Max query duration 60 s; idle connection timeout 10 min; max cached response 50 MB.
  — [Hyperdrive limits](https://developers.cloudflare.com/hyperdrive/platform/limits/)

**R2 and other storage**
- R2 free tier per month: 10 GB-month of storage, 1M Class A operations, 10M Class B operations, free egress. Beyond that: $0.015/GB-month, $4.50 per million Class A, $0.36 per million Class B. — [CF Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)
- KV free tier: 100k reads/day and 1k writes/day.
- Queues free tier: 10k operations/day, with 24-hour message retention.
- D1 free tier: 5M rows read/day, 100k rows written/day, 5 GB.
— [CF Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)

### Inferences
- **Request budget:** a once-per-minute cron uses 1,440 invocations/day, about 1.4% of the Free 100k (if crons count toward that limit, which was not confirmed). Five queries per tick is 7,200 Hyperdrive queries/day, about 7% of the Free 100k.
- **CPU limit:** the binding constraint on Free is the 10 ms per cron invocation.
  - Waiting on the network for Postgres generally does not count as CPU.
  - Initialising the driver, parsing results and JSON work do count, and can exceed 10 ms. Exceeding it fails the invocation.
  - The Free plan is workable only for a very thin cron, and should be measured. It is a fragile basis for a job queue that drives renders.
- **Workers Paid at $5/mo:**
  - Removes the cron and Hyperdrive risks.
  - Unlocks Containers.
  - VIDZO's beta traffic will almost certainly stay within the included 10M requests and 30M CPU-ms, so the expected bill is a flat $5/mo (₹425).
  - Combined with Containers as the render worker, the whole Cloudflare side is likely about $5–6/mo.
  - The ~$0 alternative is Workers Free plus Cloud Run for renders, accepting the 10 ms cron risk. A Cloud Scheduler or Cloud Run Job could take over polling, but that was not researched here.
- **R2 at this volume:** 100 renders × ~20–40 MB adds 2–4 GB/month of output. Uploads and reference media add more. The 10 GB free storage lasts roughly 2–4 months unless old renders or uploads are expired with lifecycle rules. Free egress makes R2 the right store for delivering videos.
- **Hyperdrive connections:** the ~20 connections on Free are plenty for a beta.

### Gaps
- Not confirmed whether Cron Trigger invocations count toward the Free plan's 100k requests/day.
- Not confirmed whether the Workers Paid included usage (10M requests, 30M CPU-ms) is shared with the Durable Object requests that Containers use. Durable Objects pricing was not fetched.
- I found no measured CPU-ms figures for a Hyperdrive + postgres.js query inside a Worker, so benchmark this.
- The Workers Logs pricing that applies to container logs was not fetched.
