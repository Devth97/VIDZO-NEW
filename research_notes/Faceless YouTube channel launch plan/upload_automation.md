# Upload automation for 16 YouTube videos/day across 4 channels (Zernio and YouTube Data API)

Research date: 2026-12-02. Several YouTube API rules changed in Dec 2025 – Nov 2026. Many third-party blogs, including Zernio's own blog, are now out of date (for example, they still quote "1,600 units per upload, about 6 uploads/day" and "unverified projects = private only"). Prefer the Google developer docs cited below.

## 1. What Zernio is and what it supports for YouTube

### Takeaway
Zernio is the March 2026 rebrand of "Late" (getlate.dev). It is a unified social-media posting REST API. It supports YouTube long-form and Shorts uploads with scheduling, thumbnails, title, description, tags, category, privacy, made-for-kids and playlists. Each YouTube channel is one connected account, priced per account ($0 for the first 2, then $6 each), so 4 channels cost about $12/month. Its docs mention "AI disclosure flags" but document no field for them, so the altered/synthetic flag needs to be verified before you rely on it.

### Cited Findings
- Zernio is the new name for Late / getlate.dev. The company says the API, team and infrastructure did not change and there were no breaking changes. Old URLs redirect, and existing `sk_` keys work on both domains. The SDKs were renamed, with a 6-month grace period. — [Zernio rebrand page](https://zernio.com/rebrand)
- Sources disagree on the rebrand date: Zernio's marketing page says March 2026, while directories say "early 2026". — [Zernio rebrand](https://zernio.com/rebrand); [everydev.ai](https://www.everydev.ai/tools/zernio)
- Each post carries exactly one video, in MP4, MOV, AVI, WMV, FLV, 3GP or WebM, up to 256 GB. Unverified channels are limited to 15-minute videos; phone verification raises this to 12 hours. — [Zernio YouTube docs](https://docs.zernio.com/platforms/youtube)
- Shorts are not chosen with a flag: "Shorts are detected from duration and aspect ratio." The marketing page lists Shorts as MP4/MOV, up to 60 s, 9:16. — [Zernio docs](https://docs.zernio.com/platforms/youtube); [zernio.com/youtube-api](https://zernio.com/youtube-api)
  - Uncertainty: YouTube itself has allowed Shorts up to 3 minutes since Oct 2024. Zernio's "60 s" figure may be outdated or may be its own limit. Test it.
- Scheduling works by uploading a public video as private and letting YouTube release it at the scheduled time. `POST /v1/posts` takes `scheduledFor` and `timezone`; `DELETE /v1/posts/{id}` cancels. Premieres are also listed. — [Zernio docs](https://docs.zernio.com/platforms/youtube); [zernio.com/youtube-api](https://zernio.com/youtube-api)
- Multiple channels and Brand Accounts: there is no channel picker. You connect whichever channel belongs to the Google identity chosen in Google's account chooser. For a Brand Account channel, pick the Brand Account entry; you need owner or manager access to it. Editor or manager access granted only inside YouTube Studio does not allow an API connection. One profile holds one channel, so 4 channels need 4 profiles, each with its own `accountId`. — [Zernio docs](https://docs.zernio.com/platforms/youtube)
- Metadata fields:
  - Title: `platformSpecificData.title`, up to 100 characters.
  - Description: up to 5,000 characters.
  - Tags: a `tags` array, up to 100 characters per tag and 500 characters in total.
  - Thumbnail: on the media item, JPEG, PNG or GIF up to 50 MB.
  - Also: `visibility`, `categoryId`, `madeForKids`.
  - After publishing, the description can be edited; title and tags need a separate endpoint.

  — [Zernio docs](https://docs.zernio.com/platforms/youtube)
- Playlists are listed as supported ("set on every video"). — [zernio.com/youtube-api](https://zernio.com/youtube-api)
- The docs intro mentions "AI disclosure flags", but no field name or detail is documented. The marketing API page does not mention containsSyntheticMedia or made-for-kids. — [Zernio docs](https://docs.zernio.com/platforms/youtube); [zernio.com/youtube-api](https://zernio.com/youtube-api)
- Quota: Zernio says it "manages your quota usage and queues uploads to avoid hitting limits". It markets "Live in three steps, no YouTube app review", which suggests uploads go through Zernio's own Google Cloud project, but this is not stated explicitly. The docs say only "Daily upload quotas vary by channel." — [zernio.com/youtube-api](https://zernio.com/youtube-api); [Zernio docs](https://docs.zernio.com/platforms/youtube)
- Pricing (graduated, per connected account per month):
  - Accounts 1–2 are free, with no card required. Accounts 3–10 cost $6 each, 11–100 cost $3 each, and 101+ cost $1 each.
  - Posts, scheduling and first comments are "unlimited".
  - Each YouTube channel counts as one account.
  - Enterprise starts at 2,000 accounts.
  - From Dec 1, 2026, a prepaid balance is required for metered add-ons (SMS, calls, X API and similar).

  — [Zernio pricing](https://zernio.com/pricing.md)
- The MCP server is free; tool calls are billed like the API calls behind them. — [Zernio YouTube MCP](https://zernio.com/youtube-mcp)
- Reliability: Zernio claims "99.97% uptime", has webhooks for processing finished and for post failed, and runs a status page at status.zernio.com. — [zernio.com/youtube-api](https://zernio.com/youtube-api)
- Zernio's own YouTube upload-API blog (updated 2026-10-12) still says 1,600 units per upload, about 6 uploads/day. That contradicts Google's Dec 2025 change (see section 2), so the blog is stale. — [Zernio blog](https://zernio.com/blog/youtube-upload-api); contradicted by [YouTube API revision history](https://developers.google.com/youtube/v3/revision_history)

### Inferences
- For 4 channels, Zernio would cost 2 free accounts + 2 × $6 = **about $12/month**, before any add-ons. (Calculated from the published tiers.)
- If Zernio uploads through its own shared Google project, its upload capacity is pooled across all Zernio customers. Your throughput then depends on Zernio's quota grant and queueing, which can add delays at busy times. Ask Zernio before committing.
- Because the altered/synthetic disclosure is undocumented in Zernio, a safe fallback is to set it afterwards in YouTube Studio ("AI use" attribute), or through your own `videos.update` call with `status.containsSyntheticMedia`.

### Gaps
- I found no independent reliability reports (Reddit, Stack Overflow, G2) specifically about Zernio YouTube uploads.
- Whether Zernio exposes `containsSyntheticMedia` is unconfirmed.
- Whether Zernio uses its own Google project and quota is not stated explicitly.
- Zernio's API rate limits are not published.
- Whether Zernio enforces the 60-second Shorts limit itself is unclear.

## 2. YouTube Data API v3 quota, uploads per day, and quota increases

### Takeaway
As of June 2026, a default Google Cloud project gets **100 `videos.insert` calls/day** in a dedicated bucket, plus 10,000 units/day for all other methods. `thumbnails.set` costs 50 units. A single default project can therefore cover 16 uploads/day across 4 channels with a lot of headroom; you do not need an audit for quota at this volume. The old "1,600 units per upload, about 6 uploads/day" math is obsolete.

### Cited Findings
- Default allocation: "100 `search.list` calls, 100 `videos.insert` calls, and 10,000 units per day combined for all other endpoints." "A video upload costs 1 unit." The docs also say default quota "is subject to change." — [YouTube API Getting Started](https://developers.google.com/youtube/v3/getting-started); [Quota calculator](https://developers.google.com/youtube/v3/determine_quota_cost)
- Revision history:
  - **Dec 4, 2025:** the upload cost dropped "from approximately 1600 units to approximately 100 units".
  - **Jun 1, 2026:** granular quotas began; `videos.insert` and `search.list` were moved into their own buckets.

  — [YouTube API revision history](https://developers.google.com/youtube/v3/revision_history)
- Other costs: `thumbnails.set` = 50 units, `videos.update` = 50, `playlistItems.insert` = 50. — [Quota calculator](https://developers.google.com/youtube/v3/determine_quota_cost)
- Quota increases require passing an audit that shows compliance with the YouTube API Services Terms of Service and Developer Policies. You apply through the "YouTube API Services – Audit and Quota Extension Form". If you passed an audit in the last 12 months, the same form covers more quota. There is an Appeals Form, periodic audits, and a Change of Control form. The only stated timeline is that the team contacts you "as soon as possible". — [Quota and Compliance Audits](https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits)

### Inferences
- Daily need for 16 uploads: 16 `videos.insert` calls (16% of the 100-call bucket). Plus 16 × `thumbnails.set` = 800 units, and perhaps 16 × `playlistItems.insert` = 800 units. That is roughly 1,600 of 10,000 units, so it fits a single default project.
- Quota belongs to the Google Cloud project, not the channel. One self-built project with OAuth tokens for 4 channels is enough at this volume.
- Third-party tools generally upload with their own project's quota (the user authorizes the tool's OAuth client), so your own quota does not apply. Zernio implies this but does not state it (see section 1).

### Gaps
- I found no official or anecdotal 2026 data on how long quota-extension audits take; older community reports mention weeks to months.
- Search snippets claimed that some tools cite per-channel API upload caps; I found no official per-channel API number.

## 3. Unverified or unaudited API projects and private-only uploads

### Takeaway
The July 2020 rule that locked uploads from unverified or unaudited projects to private was **reversed on Nov 2, 2026**. Public and unlisted uploads now work from unaudited projects within the default quota. An audit is now needed only for more quota (and is subject to periodic review).

### Cited Findings
- **Nov 2, 2026:** videos uploaded via `videos.insert` from unverified projects "are no longer restricted to private viewing mode". If no privacy status is set, the default is `public`, though some uploads may default to `private` based on the creator's account settings. — [YouTube API revision history](https://developers.google.com/youtube/v3/revision_history)
- **July 28, 2020 (original rule):** uploads from unverified projects created after that date were restricted to private "until the project completed an audit". — [YouTube API revision history](https://developers.google.com/youtube/v3/revision_history)
- The audit page now says: "Videos uploaded through unverified projects aren't limited to private viewing, so you don't need an audit to upload public or unlisted videos within the default quota." — [Quota and Compliance Audits](https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits)
- Separately, the OAuth consent screen for the `youtube.upload` scope (a sensitive scope) still needs Google OAuth app verification for external users. Testing-mode apps limit users and expire refresh tokens. — not verified in this session; see Gaps.

### Inferences
- Many 2024–2026 tutorials and vendor blogs that still say "private-only until audit" are outdated as of Nov 2026.
- Setting `status.privacyStatus` explicitly on every upload (plus `publishAt` for scheduling) avoids surprises from account-level defaults.

### Gaps
- I did not fetch current Google OAuth verification rules for the `youtube.upload` sensitive scope, or the refresh-token expiry in "Testing" publishing status (commonly reported as 7 days). Confirm these before building a self-hosted uploader; an expiring token would silently break scheduled uploads.

## 4. Per-channel upload limits, verification, and channels per account

### Takeaway
YouTube enforces an **undisclosed per-channel 24-hour upload limit** that covers desktop, mobile and API together. It varies with channel history, region and feature access. Phone verification unlocks videos longer than 15 minutes. Four uploads/day per channel is modest, but brand-new channels may hit lower limits, so ramp up gradually.

### Cited Findings
- Upload limit, in YouTube's words: "There's a limit to how many videos a channel can upload each day across desktop, mobile and YouTube API." Hitting it shows the error "Daily upload limit reached"; try again in 24 hours. — [YouTube Help: Upload videos](https://support.google.com/youtube/answer/57407?hl=en-GB); [Common uploading errors](https://support.google.com/youtube/answer/10383400?hl=en)
- Limits may vary by country/region or channel history. Higher feature access (intermediate or advanced) affects allowances. — [Feature access for creators](https://support.google.com/youtube/answer/9890437); summarized by third-party guides such as [lilachbullock.com](https://www.lilachbullock.com/youtube-daily-upload-limit/)
- Studio's 15-file batch limit is an interface limit, not the daily quota. — [lilachbullock.com](https://www.lilachbullock.com/youtube-daily-upload-limit/) (third-party)
- Length and size: unverified accounts are limited to 15 minutes. The maximum is 256 GB or 12 hours, whichever is less. Verify by SMS or voice call; check status under Studio > Settings > Channel > Feature eligibility. — [YouTube Help: Upload videos longer than 15 minutes](https://support.google.com/youtube/answer/71673)
- Brand Accounts: a Brand Account channel can have multiple owners and managers. A Brand Account that already has a channel cannot create another. The Help page gives no number for channels per Google Account. — [YouTube Help: Create a channel](https://support.google.com/youtube/answer/1646861)

### Inferences
- Plan: 4 Brand Account channels under one owner Google account (or separate owners). Phone-verify each channel, and confirm Feature eligibility before automation starts.
- Ramp each new channel from 1–2 uploads/day to 4/day, to reduce the chance of hitting undisclosed limits or spam signals. This is a judgment call, not an official YouTube recommendation.

### Gaps
- The widely repeated "100 Brand Accounts / channels per Google Account" limit was not confirmed on an official page in this session.
- How many accounts one phone number can verify is not confirmed officially. It is commonly reported as about 2 per year, but treat that as unverified.
- YouTube does not publish exact daily upload numbers.

## 5. Risks of automated uploading (spam, duplicates, linked-account termination)

### Takeaway
The biggest risk is policy, not technical: YouTube's "inauthentic content" rule (formerly "repetitious content") demonetizes mass-produced, template-based or near-duplicate videos. Its circumvention policy bans all of a person's channels once one is terminated. Four faceless channels run by the same operator are effectively linked.

### Cited Findings
- On July 15, 2025, the "repetitious content" monetization policy was renamed "inauthentic content". It targets repetitive or mass-produced videos, such as narrated slideshows or stories with only superficial differences, "regardless of how the content was made". YouTube said reaction and commentary channels are not specifically targeted. — [TechCrunch, Jul 2025](https://techcrunch.com/2025/07/09/youtube-prepares-crackdown-on-mass-produced-and-repetitive-videos-as-concern-over-ai-slop-grows); [Search Engine Journal](https://www.searchenginejournal.com/youtube-clarifies-monetization-update-targeting-spam-not-reaction-channels/550123/); [YPP policies](https://support.google.com/youtube/answer/1311392?hl=en)
- July 2026: YouTube clarified the "AI slop" policies further. Per headline-level reporting, the inauthentic category now includes generic, repetitive or template-based content; off-putting or distressing content; and content using AI personas. I only saw a summary. — [TechCrunch, Jul 20, 2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)
- Circumvention: after a termination, you may not use, possess or create other channels. This covers existing channels, new or acquired channels, and channels where you are repeatedly or prominently featured. — [YouTube Help: Circumvention policy](https://support.google.com/youtube/answer/2802168)
- Altered or synthetic disclosure is required for realistic AI-generated or altered content: real people saying or doing things they didn't, altered real events, realistic scenes that never happened. It is not required for clearly unrealistic content or minor edits. Repeated failure to disclose can lead to labels, content removal or YPP suspension. Disclosure itself does not limit reach or monetization. — [YouTube Help: Disclosing altered or synthetic content](https://support.google.com/youtube/answer/14328491)
- In the API, set `status.containsSyntheticMedia` on `videos.insert` or `videos.update` (added Oct 30, 2024). — [YouTube API revision history](https://developers.google.com/youtube/v3/revision_history)
- Spam policies cover repetitive or misleading metadata, such as tags, titles and descriptions. — [Spam, deceptive practices policy](https://support.google.com/youtube/answer/2801973) (cited from general knowledge of the policy page; not re-fetched this session)

### Inferences
- One termination (for example, for spam or inauthentic content) can cascade to all 4 channels under the circumvention policy if they share an owner. Keep each channel's content distinct and substantive, and avoid template-identical titles and descriptions across channels.
- The same IP or device for multiple channels is not prohibited by any policy I found. Agencies and MCNs routinely manage many channels from one place. YouTube links channels mainly through ownership and accounts, and the real risk is content quality and policy violations, not IP addresses.

### Gaps
- I found no official source on IP-based channel association; claims on forums are speculative.
- There is no official data on whether automated or API uploads are scored differently for spam than manual uploads.

## 6. Alternatives (brief)

### Takeaway
At 4 channels and 16 uploads/day, the options are:
- YouTube Studio's built-in scheduling: free, manual, and the most compliant.
- A self-hosted YouTube Data API uploader: free, and fits the default quota.
- A paid API or scheduler. Zernio is cheapest at about $12/month for 4 channels. Upload-Post starts at about $16–24/month but its basic plan is capped at 5 profiles. Ayrshare starts at about $149/month.

All are bound by YouTube's per-channel limits regardless of tool.

### Cited Findings
- Upload-Post: cheapest paid plan $24/month ($16/month annual), unlimited posts. A third party reports the basic plan is capped at 5 connected profiles. — [Upload-Post pricing](https://www.upload-post.com/pricing.md); [postpeer.dev](https://www.postpeer.dev/blog/best-youtube-posting-api) (vendor and third-party claims)
- Ayrshare: entry plan $149/month, billed per customer profile. — [Ayrshare pricing](https://www.ayrshare.com/pricing); [Upload-Post on Ayrshare pricing](https://www.upload-post.com/ayrshare-pricing/) (competitor-authored)
- Publer: free tier covers 3 social accounts; paid is about $12 at 3 accounts per a Blotato comparison. — [Blotato comparisons](https://www.blotato.com/blog/category/tool-comparisons) (competitor-authored)
- Post for Me: reported at $10 per 1,000 YouTube posts. — [postpeer.dev](https://www.postpeer.dev/blog/best-youtube-posting-api) (third-party)
- Whatever the tool, YouTube's per-channel upload cap still applies. — [YouTube Help: Common uploading errors](https://support.google.com/youtube/answer/10383400?hl=en)

### Inferences
Recommended setup (my synthesis):
1. Four Brand Account channels, each phone-verified and owned by an account you control.
2. A self-hosted uploader in one Google Cloud project (OAuth app in production, scope `youtube.upload`). Set `privacyStatus=private` plus `publishAt` for scheduling, set `containsSyntheticMedia` and `selfDeclaredMadeForKids` explicitly, then call `thumbnails.set`.
3. Optionally use Zernio (about $12/month) as the poster if you would rather not maintain OAuth and resumable uploads, but verify AI-disclosure support first.
4. Ramp volume per channel gradually, keep metadata unique, and keep a human review step before upload.

### Gaps
- Buffer and Metricool YouTube pricing and limits were not fetched this session.
- Competitor prices come mostly from vendor-authored comparison pages, dated Jul–Oct 2026. Verify them on official pricing pages.
