# Agent-era software gaps (2025-2026) that people already pay to solve

Method note: the scan date is Dec 2026. The Agent Reach CLI (`agent-reach.exe`) could not be used because Windows Application Control blocked it ("An Application Control policy has blocked this file"). I did not try to get around the block. As a result there is **no first-hand Reddit, GitHub-stars or X evidence** in these notes. The evidence comes from web search and fetch, using vendor blogs, DEV.to posts, Indie Hackers, funding news and comparison sites. Many sources are self-promotional or affiliate pages, and I flag those inline. Revenue figures are self-reported or third-party estimates unless stated otherwise.

### Ranked shortlist (for a solo founder in India with Next.js/Supabase/Cloudflare, credits, Razorpay and a job queue)

| Rank | Gap | Demand / WTP evidence | Competition | Solo-founder fit |
|---|---|---|---|---|
| 1 | **AI visibility / GEO tracking for an under-served niche** (local businesses, agencies in one vertical, solo SaaS founders, non-English or Indian markets) | Proven WTP: tools priced $29-$1,000+/mo. A bootstrapped incumbent (Otterly) is estimated at ~$770K revenue. A solo founder (LLM Pulse) self-reports mid-five-figure MRR within a year | High and crowded at the general level (Ahrefs, Semrush, Profound, Peec, Scrunch, Otterly). Room is in niches and low price points | **Strong.** It matches the existing stack (job queue = scheduled prompt runs, credits = per-prompt metering). Can ship in 2-4 weeks. Distribution through SEO, agencies and free audit tools. The main cost is LLM API calls per tracked prompt |
| 2 | **Claude Code / coding-agent spend and usage dashboard for small teams** | ccusage (an OSS CLI) is widely used. Community spin-offs such as ccusage-live are adding team features. Pro/Max users get no cost view from `/cost` | Low to medium for the small-team, Claude-Code-specific niche. General LLM observability is consolidating (Langfuse to ClickHouse; Helicone to Mintlify, now in maintenance mode) | **Good.** Ship as an OSS CLI collector plus a paid team dashboard. Distribute through GitHub and HN. Risk: Anthropic or OpenAI ship first-party team analytics |
| 3 | **Vertical "agent-ready" MCP connector for one SaaS or data domain**, sold as a paid hosted MCP | Fewer than 5% of 16k+ MCP servers earn anything (author estimate). The earning categories are finance data, security/DevSecOps and DB/query tools. One dev charges $19/mo | Infrastructure layer is dominated by funded players (Composio ~$25M+, Arcade $60M Series A, which acquired Smithery). Long-tail niches are still open | **Medium.** Cheap to build, but monetization is weak unless the connector unlocks valuable data or workflow. Best as a SaaS with an MCP interface, not a standalone MCP |
| 4 | **Human-approval / guardrail layer for agent tool calls (SMB-sized)** | Many 2026 seed rounds ($3M-$7M: Pretxt, CodeIntegrity, Asymptote, Kontext, HelmGuard, Catch) and Onyx Security's $113M Series B show enterprise demand | **Very high and funded** at enterprise level. OSS entrants (withHuman) exist | **Weak to medium.** The enterprise buyer and security trust bar are a poor fit for a new solo founder. A dev-tool niche (for example a Slack/WhatsApp approval relay for n8n or agent workflows) is possible but unproven |
| 5 | **Paid skills / prompt marketplace with verified quality** | Fragmented: Agensi (70% creator share, security-scanned), bundles at $29-$99, skills.sh (Vercel Labs) as the free install channel | Medium, with many directories. Risk that Anthropic or Vercel own distribution | **Weak as a marketplace** (two-sided cold start). **OK as a seller:** publish niche skills as a funnel to a SaaS |
| 6 | **Done-for-you vertical automation templates (n8n etc.)** | Anecdotes of ~$1,200 over 6 months from 5 templates. Commenters say templates mostly act as lead generation for paid setup services | Crowded, low price | **Low as SaaS revenue.** Useful only as a distribution funnel or service add-on |
| 7 | **Managed MCP hosting / monitoring** | Generic hosts (Cloudflare Workers from $5/mo, Vercel, AWS AgentCore) already cover hosting | High. Commodity hosting plus funded MCP infrastructure (Arcade/Smithery, Composio) | **Weak.** Margin is squeezed by Cloudflare, Vercel and AWS |

AI-output QA and compliance checks: I found no specific 2025-2026 evidence of small-player pricing or revenue in this scan (see Gaps).

---

## Which agent-era problems show repeated pain and existing willingness to pay in 2025-2026, and which are already dominated by funded players?

### Takeaway
The clearest WTP with room for small players is **AI visibility/GEO tracking**. Many paid tools exist at $29-$1,000+/mo, a bootstrapped incumbent has meaningful estimated revenue, and solo founders report real MRR. Agent guardrails/governance and MCP infrastructure (integration catalogs, registries, hosting) show strong demand but are dominated by VC-funded companies. LLM observability is consolidating into larger players, which opens a narrow "small-team coding-agent spend" niche.

### Cited Findings
**AI visibility / GEO**
- Entry plans for AI visibility trackers are ~$29-$300/mo, and several enterprise tools publish no price. Rankability reports a $99 median and $328.90 average across 21 historical price records — [Rankability](https://www.rankability.com/blog/how-much-should-you-pay-for-ai-search-visibility-tracking-tools/); [Gracker pricing comparison](https://gracker.ai/blog/ai-visibility-tools-pricing-compared-2026) (vendor-affiliated)
- Otterly.AI: Starter $99/mo (ChatGPT-only), Growth $399/mo. Peec €89-€499+/mo. Scrunch AI $300-$1,000+/mo. Profound from $499/mo or custom, with enterprise deals of $2,000+/mo. Sources conflict on Profound — [Detailed.com](https://detailed.com/ai-visibility-tools-pricing/); [Brand24](https://brand24.com/blog/ai-visibility-tools/); [Ahrefs blog](https://ahrefs.com/blog/best-ai-visibility-tools)
- Incumbent SEO suites entered the space. Ahrefs Brand Radar is reported at $199/mo per AI platform or $699 for all, though sources conflict. Semrush's AI tracking starts around $199/mo for 50 prompts (one source) — [Ahrefs blog](https://ahrefs.com/blog/best-ai-visibility-tools); [Demandsage](https://demandsage.com/ai-visibility-tools/)
- Otterly.AI is bootstrapped. Latka estimates 2025 revenue at ~$770K with a team of 7 (third-party estimate) — [Latka](https://getlatka.com/companies/otterly.ai/customers); [Startups Magazine](https://startupsmagazine.co.uk/article-industry-first-ai-search-monitoring-company-otterlyai-exits-stealth)
- Caveat: trackers work "more like an opinion poll than a rank tracker" because LLM answers vary — [search summary of comparison sources](https://gauravtiwari.org/best-ai-visibility-tools/)

**Agent guardrails / approvals (funded)**
- 2026 seed rounds for runtime supervision or approval of agent actions: Pretxt $5M, CodeIntegrity ~$4.8-5M (May 2026), Asymptote Labs $5.5M, Kontext $4M, HelmGuard $7.3M, Catch $5M — [SecurityWeek (Pretxt)](https://securityweek.com/pretxt-emerges-stealth-with-5m-seed-and-an-ai-supervision-tool); [GeekWire (CodeIntegrity)](https://www.geekwire.com/2026/codeintegrity-raises-4-8m-to-put-permanent-guardrails-on-unpredictable-ai-agents/); [Dealroom (Asymptote)](https://dealroom.co/news/164333-asymptote-labs-raises-5-5m-to-put-guardrails-on-enterprise-ai-agents/); [SecurityWeek (Kontext)](https://www.securityweek.com/kontext-security-emerges-with-4-million-for-ai-agent-runtime-controls/amp/); [SecurityWeek (HelmGuard)](https://www.securityweek.com/helmguard-raises-7-3-million-for-agentic-grc-and-security/amp/)
- Onyx Security raised a $113M Series B (Bessemer) for an AI-agent control plane, valued at ~$640M — [The Next Web](https://thenextweb.com/news/onyx-security-113m-series-b-ai-agent-control-plane)
- withHuman is an open-source approval layer that intercepts agent tool calls, with Dealroom listing a $125k seed — [Dealroom](https://app.dealroom.co/companies/withhuman)

**MCP / agent integrations (funded)**
- Arcade acquired Smithery (a registry with 17,300+ MCPs listed in Aug 2026) six weeks after a $60M Series A — [RuntimeWire](https://runtimewire.com/article/arcade-acquires-smithery-agent-tool-supply-chain)
- Composio raised $25M (July 2025) and reports 230+ app connectors — [SiliconANGLE](https://siliconangle.com/?p=704588); [Composio blog](https://composio.dev/blog/ai-agent-integration-platforms) (vendor)

**LLM observability (consolidating)**
- ClickHouse acquired Langfuse (announced Jan 16, 2026). Mintlify acquired Helicone (Mar 3, 2026), which is now in maintenance mode — [DevelopersDigest](https://www.developersdigest.tech/blog/llm-observability-acquisitions-2026); [HackerNoon](https://hackernoon.com/two-acquisitions-deep-two-still-standing-whats-really-happening-to-open-source-llm-observability)

**Coding-agent cost visibility (grassroots pain)**
- ccusage is a community CLI that parses Claude Code's local JSONL logs into daily, monthly, session and 5-hour-block cost reports. Its costs are estimates and it runs per machine — [npm ccusage](https://npmjs.com/package/ccusage); [Simon Willison](https://simonwillison.net/2025/Jul/14/ccusage/)
- cccost README: Claude Code does not show cost to Pro/Max users via `/cost`, and transcript parsing can miss requests — [GitHub badlogic/cccost](https://github.com/badlogic/cccost)
- ccusage-live advertises team monitoring features (not verified) — [npm ccusage-live](https://npmjs.com/package/ccusage-live)

### Inferences
- GEO/AI visibility has the strongest "already paying" signal among small buyers (marketers, agencies), but the generic product is crowded. The opening is in segments and price points that enterprise-oriented tools ignore.
- Guardrails and MCP infrastructure are where VC money is concentrating in 2026. A solo founder would compete against teams with $5M-$100M+ and enterprise sales motions.
- Helicone's maintenance mode and Langfuse's acquisition may push some small teams toward simpler tools. The niche of "team-level Claude Code/Codex spend, seat optimization and per-developer budgets" looks under-served based on the community-tool sprawl. This is an inference: I found no WTP data specific to it.

### Gaps
- No Reddit, HN or GitHub-velocity data (Agent Reach blocked). Star counts and growth rates for ccusage, MCP gateways and similar projects could not be checked.
- Whether Anthropic now ships a first-party team usage or cost dashboard for Claude Code: not confirmed in this scan. This is a key risk for gap #2.
- No pricing or revenue evidence found for AI-output QA/compliance checking tools for small teams.

---

## What are price points and revenue indicators for small players in these spaces?

### Takeaway
Small players price at $19-$99/mo (MCP servers, GEO tools for solo founders) and upgrade to $300-$500/mo for agencies. Most MCP servers make nothing, while GEO is the one category with credible small-player MRR. Template and skill sales are side income, not businesses.

### Cited Findings
- **GEO, solo founders:** LLM Pulse (solo founder) reportedly launched an MVP in ~2 months and reached mid-five-figure MRR in under a year (self-reported; post not readable, 403) — [Indie Hackers](https://www.indiehackers.com/post/growing-a-geo-tool-to-a-mid-five-figure-mrr-within-a-year-FkhE79ioFu4EpEpJOXsA)
- **GEO, solo founders:** GEOScore AI offers a free scan and a $29 Pro tier, with 2,500+ sites scanned and ~8% free-to-paid conversion. The founder notes that measuring actual citations is harder than measuring "readiness" (self-reported) — [Indie Hackers search results](https://www.indiehackers.com/post/if-chatgpt-doesnt-mention-your-product-this-tool-is-for-you-f2b8c1d3de)
- **GEO, solo founders:** One founder counted 24 GEO tools, mostly enterprise-oriented, with the cheapest at $29/mo and most at $300+/mo. WryveAI reported $130 MRR after 7 months (a counterexample showing it is not automatic) — [Indie Hackers](https://www.indiehackers.com/post/geo-for-indie-founders-how-ai-search-changes-your-distribution-461a5b34ed)
- **MCP servers:** 16,000+ servers. Under 5% earn >$0/mo, under 0.5% earn >$1K/mo and under 0.05% earn >$10K/mo (author's estimates, Feb 2026). Median monthly revenue among monetizing servers is $2,000 for financial data, $1,500 for security/DevSecOps, $800 for DB/query, $400 for API integration, $200 for dev utilities and $100 for content tools. Agent Bazaar takes an 18% fee on per-call pricing. The author has a commercial interest in an ad network — [DEV.to, Fainstein](https://dev.to/nicolas_fainstein/the-state-of-mcp-monetization-in-2026-28i4)
- **MCP servers:** A developer charges $19/mo for a paid MCP server after dropping a lifetime tier because of infra costs — [DEV.to](https://dev.to/whoffagents/pricing-an-mcp-server-in-2026-why-we-charge-19mo-when-the-market-average-is-0-nig)
- **MCP servers:** One blogger claims MCP-adjacent security scanners sell at $99-149/mo and monitoring at $49+ (anecdotal) — [DEV.to](https://dev.to/whoffagents/pricing-an-mcp-server-in-2026-why-we-charge-19mo-when-the-market-average-is-0-nig)
- **LLM observability benchmarks:** Helicone Hobby free (10k requests), Pro $79/mo, Team $799/mo (single June 2026 source). Langfuse Enterprise $2,500+/mo, with RBAC and audit logs Enterprise-only — [inference.net](https://inference.net/content/helicone-pricing-alternatives/); [DEV.to Langfuse teardown](https://dev.to/beton/langfuse-pricing-teardown-2026-2pi9)
- **Skills:** Agensi pays creators 70% and security-scans skills. Bundles sell at $29/skill (KissMySkills) and $99 for a 501-file bundle (Claude Protocol). No single official Anthropic skills store; reports of an Anthropic paid-skill flow with a 15% cut look speculative — [Agensi comparison](https://www.agensi.io/learn/best-ai-agent-skills-marketplaces-2026) (vendor); [Ryan Doser](https://ryandoser.com/claude-skills-marketplace/)
- **n8n templates:** Only verified creators (3 approved templates) can sell paid templates. One creator reports ~$1,200 over 6 months from 5 templates, and others say templates are mainly lead generation for setup services — [n8n docs](https://docs.n8n.io/contribute/create-templates); [Latenode community](https://community.latenode.com/t/can-you-actually-build-a-profitable-marketplace-by-selling-automation-templates-if-everyones-on-the-same-platform/57862); [n8n community](https://community.n8n.io/t/do-people-actually-pay-for-n8n-templates-or-only-for-someone-to-set-them-up/326627)
- **Hosting baselines:** Cloudflare Workers paid plan from $5/mo. Vercel Pro from $20/mo — [Findstack](https://findstack.com/resources/best-mcp-server-hosting); [MintMCP](https://www.mintmcp.com/blog/mcp-server-hosting-platforms)

### Inferences
- A realistic solo GEO price ladder (estimate): free one-off audit, then $29-$49/mo (single brand, ~25-50 prompts, weekly runs), then $99-$199/mo for agencies (multi-client, white-label PDF). This undercuts Otterly ($99) and Ahrefs/Semrush (~$199). Gross margin depends on LLM API cost per prompt-run per engine, which should be modelled before setting prompt quotas (not verified here).
- A coding-agent team spend dashboard could plausibly price at $5-$10 per developer per month, benchmarked loosely against Helicone Pro at $79/team. This is an estimate with no direct comparable found.
- Standalone MCP servers should be treated as a distribution channel ("MCP interface on a SaaS"), not as the business.

### Gaps
- No audited revenue for any small GEO or MCP player. LLM Pulse's exact MRR and pricing could not be read (403).
- Per-query API cost of tracking ChatGPT, Perplexity and Gemini answers (some lack official search-answer APIs) was not researched, and it is critical for GEO margins.

---

## Which can a solo founder ship in weeks and distribute via GitHub, marketplaces (MCP directories, Claude/ChatGPT app stores), communities or SEO?

### Takeaway
The best fits are (1) a niche GEO/AI-visibility tracker with a free audit as an SEO and lead magnet, and (2) an open-source Claude Code/Codex usage collector with a paid team dashboard distributed via GitHub and HN. Both reuse the existing auth, credits ledger, job queue and Razorpay stack and can ship in 2-4 weeks (estimate). Selling an MCP server, skill or template works better as a distribution add-on than as the core product.

### Cited Findings
- LLM Pulse's solo founder reportedly shipped an MVP in about two months — [Indie Hackers](https://www.indiehackers.com/post/growing-a-geo-tool-to-a-mid-five-figure-mrr-within-a-year-FkhE79ioFu4EpEpJOXsA)
- A GEO founder landed clients through Reddit marketing before building the product — [Indie Hackers](https://www.indiehackers.com/post/from-0-reddit-marketing-to-landing-geo-clients-before-building-any-product-heres-the-exact-framework-VIFJdfzIB0gHHZqyXyio)
- Free-scan funnel with ~8% free-to-paid conversion (GEOScore AI, self-reported) — [Indie Hackers](https://www.indiehackers.com/post/if-chatgpt-doesnt-mention-your-product-this-tool-is-for-you-f2b8c1d3de)
- Distribution channels for skills: skills.sh (Vercel Labs) as the install channel; Agensi as a paid, vetted marketplace with skills that work across Claude Code, Cursor, Codex CLI and 20+ tools — [Agensi](https://www.agensi.io/learn/best-ai-agent-skills-marketplaces-2026); [DEV.to skills.sh](https://dev.to/nishilbhave/claude-skills-marketplace-skillssh-shipping-your-own-skill-9a5)
- MCP discovery: Smithery (now Arcade-owned) listed 17,300+ MCPs, with registries reported at 10k-17k+ servers. Being listed is easy, but standing out is hard — [RuntimeWire](https://runtimewire.com/article/arcade-acquires-smithery-agent-tool-supply-chain)
- The n8n Creator Hub is said to give free exposure and rank well on Google — [n8n community](https://community.n8n.io/t/where-can-i-sell-my-n8n-workflow-i-am-looking-for-marketplaces-not-the-creator-hub/212963)
- ccusage spread through GitHub, npm and Simon Willison's blog, showing the OSS CLI to blog to HN path for dev tools — [Simon Willison](https://simonwillison.net/2025/Jul/14/ccusage/)

### Inferences
- **Fit with the founder's stack:** a GEO tracker maps directly onto the job queue (scheduled prompt runs per engine), credits ledger (prompt-runs as credits), Supabase (time-series of mentions and citations) and Cloudflare (cheap cron and workers). Razorpay supports international USD cards, but check the international-payments activation and possibly add Paddle or Lemon Squeezy for global tax handling (not verified here).
- **Differentiation options (estimates):** (a) a vertical focus such as Indian D2C brands, clinics or local services, or agencies serving them, which US-centric tools ignore; (b) a "solo SaaS founder" tier at $19-$29; (c) action-oriented output ("which pages and Reddit threads LLMs cite instead of you, and what to fix") rather than just a share-of-voice chart; (d) an MCP or Claude skill exposing the tracker, as a second distribution channel through MCP directories and skills.sh.
- **Coding-agent spend dashboard:** quickest to build (parse local JSONL, push to Supabase, team view), with good GitHub/HN virality. The risks are first-party features from Anthropic or OpenAI and log-format changes. Ship it as OSS with a paid hosted team tier, and price in USD.
- **Avoid as core bets:** enterprise guardrails (funded, trust-heavy sales), generic MCP hosting (commoditized by Cloudflare, Vercel and AWS) and two-sided skills/template marketplaces (cold start, low prices).

### Gaps
- No direct Reddit or HN thread counts or quotes on these pains (Agent Reach blocked by OS policy; Reddit not fetched directly).
- ChatGPT Apps / Claude directory submission rules and revenue share for third-party apps were not researched.
- Not verified: whether Razorpay's international card acceptance is enough for USD SaaS subscriptions without a merchant of record.
