# VIDZO low-cost beta stack: database, auth, transactional email, payments (researched 2026-11-28)

Conversion used: ~Rs 85 / USD. Figures are from vendor pages fetched 2026-11-28 unless marked otherwise. Treat third-party figures as unverified.

## 1. Supabase Free: limits, pausing, email, and the Pro upgrade

### Takeaway
Supabase Free (2 active projects, 500 MB DB, 50k MAU, 1 GB storage, 5 GB egress, no backups) covers a 10-tester beta easily. The real risks are: (a) the project pauses after about one week of low database activity, (b) there are no backups, and (c) the built-in auth mailer sends only **2 emails per hour**, so magic-link sign-in needs custom SMTP from day one. Pro is $25/mo (about Rs 2,125). It adds daily backups kept 7 days, removes pausing, and has a spend cap on by default.

### Cited Findings
- Free plan: up to 2 active projects; pauses after 1 week of inactivity; 500 MB database; 5 GB egress + 5 GB cached egress; 50,000 MAU; 1 GB file storage; **no backups**; 500k Edge Function invocations; Realtime 200 concurrent / 2M messages — [Supabase pricing](https://supabase.com/pricing)
- Pro, from $25/mo: $10 compute credit (covers one Micro instance); daily backups kept 7 days; "Spend caps are on by default on the Pro Plan"; 100k MAU; 100 GB storage; 250 GB egress; 8 GB disk per project; extra projects from $10/mo. Overage: $0.00325/MAU, $0.125/GB disk, $0.09/GB egress — [Supabase pricing](https://supabase.com/pricing)
- Pausing applies only to Free. A project is paused if its database sees too little activity over a week. Supabase emails a warning about a week before the pause and again when it happens. Dashboard views and real app requests count as activity. "A few requests a day" usually keeps a project running, but this is not guaranteed. Data and settings are kept while paused. Paid projects are "never paused for inactivity". If people rely on the project, Supabase says to upgrade — [Supabase KB: free project pausing](https://supabase.com/kb/faqs/platform/free-project-pausing)
- Keep-alive: many community tools ping the database on a schedule (GitHub Actions, cron), for example [supabase-pause-prevention](https://github.com/travisvn/supabase-pause-prevention) and a [DEV guide](https://dev.to/jps27cse/how-to-prevent-your-supabase-project-database-from-being-paused-using-github-actions-3hel). A non-official reply in a GitHub discussion says only real queries or writes count, not idle connections — [Supabase discussion](https://github.com/orgs/supabase/discussions/13121). I found no Supabase statement that either bans or endorses keep-alive jobs.
- Auth email limit: "2 emails per hour with the built-in email provider". With custom SMTP or a Send Email hook, the limit is configurable. The OTP/magic-link endpoint defaults to 30 requests per 5 minutes per IP, with a 60 s per-user resend window. Both are customizable — [Supabase Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits)
- Connections on Free (Nano compute): 60 direct connections; pooler (Supavisor) 200 max clients, default pool size 15. Shared pooler limits are fixed by compute size, and Supavisor is IPv4 — [Supabase pooling and limits](https://supabase.com/docs/guides/database/connecting-to-postgres/pooling-and-limits); [Compute and Disk](https://supabase.com/docs/guides/platform/compute-and-disk)

### Inferences
- With 10 testers, MAU, DB size, storage and egress are not a constraint. Generated videos should not be stored in Supabase's 1 GB storage (R2 or similar is better). This belongs to another research track.
- The 2/hour built-in mailer makes magic-link sign-in unusable for the beta. Custom SMTP (Resend, Brevo, SES, ZeptoMail) is effectively required.
- Pausing is low risk while testers are active. A daily real query (for example from an existing Worker cron) is the common mitigation. Pausing is gone entirely once the project moves to Pro.
- No backups on Free: run scheduled `pg_dump` exports yourself during the beta, or upgrade to Pro before the public launch, when paying users' credit balances live in the database.

### Gaps
- I could not find the restore window for paused Free projects (often cited as 90 days) on the fetched KB page. Unverified.
- I did not read Supabase's ToS clauses on keep-alive or automation. No explicit prohibition was found.

## 2. Free Postgres alternatives behind Cloudflare Hyperdrive, and auth implications

### Takeaway
Neon Free is the strongest alternative: 100 CU-hours per project per month, 0.5 to 1 GB storage per project (1 GB stated), scale-to-zero after 5 minutes, 10 branches, and Neon Auth up to 60k MAU. Prisma Postgres Free gives 2 GB but only 200k operations per month and 10 connections. Hyperdrive itself is free up to 100k queries per day. Leaving Supabase also means replacing Supabase Auth. Better Auth (open source, $0) or Clerk (free up to 50k MRU) would work. For one small beta, **staying on Supabase Free (DB and auth in one place) plus custom SMTP is the cheapest and simplest option.** Neon is the better fallback if pausing or the 2-project limit becomes a problem.

### Cited Findings
- Neon Free: 100 projects; 10 branches per project; 100 CU-hours per project per month, autoscaling up to 2 CU; scale-to-zero after 5 minutes of inactivity, which cannot be turned off; 1 GB per project and 20 GB in total; 5 GB egress per project; Auth up to 60k MAU per project; 6 h restore history; 1 manual snapshot. Hitting the compute or egress limit suspends compute until the next period, and hitting storage blocks writes — [Neon pricing](https://neon.com/pricing)
- Neon Launch: pay-as-you-go with no minimum; $0.106 per CU-hour, $0.35 per GB-month storage, 500 GB egress included; scale-to-zero can be disabled; Neon estimates about $15/mo for a small intermittent workload — [Neon pricing](https://neon.com/pricing)
- Prisma Postgres Free: $0; PostgreSQL 17; 2 GB storage shared across the workspace; 200,000 operations per month; 50 databases; 10 pooled and 10 direct connections; no automated backups; unclaimed databases are deleted after 24 h — [Prisma free Postgres hosting](https://www.prisma.io/postgres/free-postgresql-hosting); third-party pages list older figures of 500 MB and 100k operations ([saas4that](https://www.saas4that.com/tools/prisma-postgres)). Treat those as stale.
- Hyperdrive is included on Workers Free with 100,000 database queries per day, reset at 00:00 UTC. Over the limit, queries error. Workers Paid has unlimited queries, and pooling, caching and egress are free — [Hyperdrive pricing](https://developers.cloudflare.com/hyperdrive/platform/pricing/). Hyperdrive supports "PostgreSQL and PostgreSQL-compatible databases" — [Hyperdrive connect to Postgres](https://developers.cloudflare.com/hyperdrive/examples/connect-to-postgres/)
- Clerk: the free tier was raised to 50,000 monthly retained users on 2026-02-05 (previously 10,000). Pro is $25/mo — [Clerk pricing explained](https://clerk.com/articles/clerk-pricing-explained)
- Better Auth is an open-source library with $0 licence cost; users live in your own database. Auth.js maintenance has moved under the Better Auth team (Sept 2025) — [DEV: Clerk vs Better Auth 2026](https://dev.to/thiago_alvarez_a7561753aa/clerk-vs-better-auth-2026-we-verified-every-price-so-you-dont-have-to-13pk); third-party, unverified. A claim that Vercel acquired Better Auth in July 2026 was seen in one search result only. Unverified.

### Inferences
- Neon plus Better Auth costs $0, but you take on auth code yourself (sessions, magic links via your SMTP). Neon Auth (60k MAU) is another option, but I did not research its maturity.
- Neon's 5-minute scale-to-zero means cold starts of a few hundred ms on the first query, but it has no weekly "pause" risk like Supabase.
- Prisma Postgres's 200k operations per month could be used up by polling job status during video generation. It is a weaker fit.
- Hyperdrive's 100k queries per day on Free is far beyond beta needs.

### Gaps
- Not researched within the tool budget: Xata, Nile, Aiven free Postgres, and CockroachDB Basic free tiers, plus their Hyperdrive compatibility. Verify on each vendor's pricing page before relying on them. CockroachDB is Postgres wire-compatible but not full Postgres, so Hyperdrive and ORM compatibility needs checking.
- I did not find the Hyperdrive free-plan limit on configurations or connections in the fetched page.

## 3. Transactional email for sign-in links

### Takeaway
For about 10 testers and a small launch, **Resend Free (3,000/month, 100/day, 3 domains)** or **Brevo Free (300/day, but with a "Sent with Brevo" branding sticker)** cost $0. The cheapest paid options per email are **ZeptoMail (about $2.50 per 10k, pay-as-you-go credits valid 6 months)** and **Amazon SES ($0.10 per 1k)**. Cloudflare Email Service sending is in public beta (since 2026-04-16) and requires Workers Paid (3,000/month included, then $0.35 per 1k). Whichever you pick, publish SPF, DKIM and DMARC records for vidzo.tech.

### Cited Findings
- Resend Free: 3,000 emails/month, 100/day, 3 domains, 30-day retention. Pro is $20/mo for 50k emails (or $35/mo for 100k) with no daily limit and 10 domains; overage $0.90 per 1k — [Resend pricing](https://resend.com/pricing)
- Brevo Free: 300 emails/day, no time limit, no card. Transactional email counts toward the same cap, and free sends carry the "Sent with Brevo" sticker — [Brevo help: free plan limits](https://help.brevo.com/hc/en-us/articles/208580669)
- Amazon SES: $0.10 per 1,000 outbound emails (à la carte); $0.12/GB of attachments; dedicated IP $24.95/mo. New AWS customers get up to $200 in Free Tier credits, and the free plan lasts 6 months — [AWS SES pricing](https://aws.amazon.com/ses/pricing/). The fetched page did not describe sandbox rules. New SES accounts start in a sandbox (verified recipients only, low quotas) until production access is requested. This is from prior knowledge, so verify in the SES docs.
- Cloudflare Email Service: outbound sending requires Workers Paid, with 3,000 emails/month included and then $0.35 per 1,000. Workers Free has no outbound sending to arbitrary recipients, though sends to verified destination addresses are free. Email Routing (inbound) is on Free and Paid — [Cloudflare Email Service pricing](https://developers.cloudflare.com/email-service/platform/pricing/). Email Sending entered public beta on 2026-04-16 — [Cloudflare changelog](https://developers.cloudflare.com/changelog/post/2026-04-16-email-sending-public-beta/)
- ZeptoMail: pay-as-you-go, 1 credit = 10,000 emails, credits valid 6 months, no subscription. About $2.50 per 10k per [ZeptoMail site](https://www.zoho.com/zeptomail/index.html) and [Capterra](https://www.capterra.co.uk/software/1018886/zeptomail); a Capterra India review cites EUR 2.50 (currency conflict). Zoho's CPaaS page says the first credit is free — [Zoho pricing page](https://www.zoho.com/zeptomail/pricing.html). I did not find an official INR price.
- Mailgun Free: 100 emails/day with no expiry; Basic is $15/mo for 10k — [Mailgun pricing via Activepieces](https://www.activepieces.com/blog/mailgun-pricing-2026-free-plan-tiers-and-costs.md) (third-party)
- Postmark: sources conflict. One lists a free 100 emails/month developer tier and Basic at $15/mo ([AutomationAtlas](https://automationatlas.io/answers/postmark-pricing-explained-2026/)); another says it has no permanent free tier ([Programming Insider](https://programminginsider.com/best-postmark-alternatives-for-email-delivery-in-2026/)). Unverified.

### Inferences
- With custom SMTP plus Supabase's 60 s per-user resend window, Resend Free's 100/day is enough for a 10-tester beta and probably for an early launch. Brevo's sticker looks unprofessional on sign-in mail for a premium brand.
- Cheapest at scale: SES ($1 per 10k) beats ZeptoMail (about $2.50 per 10k), which beats Cloudflare ($3.50 per 10k after the included 3k). ZeptoMail is popular in India and has no sandbox step. SES needs an AWS account and a production-access request.
- Deliverability: send from a subdomain (for example auth.vidzo.tech or mail.vidzo.tech). Publish the provider's SPF include and DKIM CNAME/TXT records, then a DMARC record that starts at `p=none` with reporting and tightens to quarantine or reject later. Gmail and Yahoo bulk-sender rules require SPF, DKIM and DMARC alignment. That last point is general knowledge and was not separately cited here.

### Gaps
- The official INR price for ZeptoMail and the current Postmark free tier could not be confirmed from primary pages.
- The SES sandbox details were not on the fetched pricing page.

## 4. Razorpay and alternatives for INR credit packs

### Takeaway
Razorpay test mode is free and needs no KYC. Live mode costs a **2% platform fee on most domestic methods (including UPI), 18% GST on the fee, about 3% on international cards, no setup fee and no annual fee, with T+2 settlement**. GST registration appears optional at onboarding: you can pick "I don't have GST" and use a savings account, but Razorpay's own pages conflict on this. **Cashfree is currently cheaper: 1.95% standard, and a 0% platform fee on the first Rs 20 lakh GMV for merchants who sign up after 21 July 2026, with T+1 settlement.** Stripe India remains invite-only. UPI MDR rules reportedly changed in autumn 2026 (0.4% on P2M above Rs 2,000), but the sources conflict on whether this is in force.

### Cited Findings
- Razorpay Standard: 2% on domestic Visa, Mastercard, Amex and Diners cards, UPI, RuPay debit, netbanking, wallets, Pay Later and EMI; corporate cards 2.15%; international cards up to 3%; 18% GST on the platform fee; setup Rs 0, AMC Rs 0, refund fee Rs 0; settlement T+2 standard, with instant settlement as a paid add-on. Razorpay calls UPI "MDR-free", but its 2% is a platform fee — [Razorpay pricing](https://razorpay.com/pricing/)
- Razorpay KYC: per the FAQ, GST and a current account are not mandatory. You can select "I don't have GST" and use a savings account, and website policies (Terms, Refund, Privacy) are no longer required at onboarding — [Razorpay FAQs](https://razorpay.com/docs/payments/faqs?preferred-country=IN). An older blog still lists GST and policy pages for proprietors — [Razorpay blog: documents required](https://razorpay.com/blog/documents-required-for-payment-gateway) (conflict). Proprietors need PAN, address proof and bank proof — [Razorpay business types KYC](https://razorpay.com/docs/payments/business-types-kyc-documents/). With a CKYC record in place, activation can take minutes without Video KYC — [Razorpay set-up docs](https://razorpay.com/docs/payments/set-up.md). Test keys work without a website; live keys require website verification — [Razorpay blog: instant activation](https://razorpay.com/blog/instant-payment-gateway-activation-india/)
- Cashfree: 1.95% platform fee on standard domestic methods; Amex 2.0%, Diners 2.95%, corporate cards 2.25%; international Visa/Mastercard 2.99%; zero setup fee; 18% GST on fees; T+1 settlement by 8 PM IST by default; instant settlement at 0.30%. Offer: new merchants signing up on or after 21 July 2026 get a 0% platform fee on up to Rs 20 lakh GMV. This excludes Amex, Diners, corporate cards, EMI, prepaid, Pay Later, subscriptions and international — [Cashfree PG charges](https://www.cashfree.com/payment-gateway-charges/)
- PhonePe PG: Standard Plan headline rate 1.99%, no setup fee — [PhonePe PG pricing](https://www.phonepe.com/business-solutions/payment-gateway/pricing/). Per-method detail was not confirmed.
- Stripe India: "Stripe services are invite-only in India". New accounts need an invite, and existing accounts continue to be supported — [Stripe support](https://support.stripe.com/questions/stripe-accounts-are-invite-only-in-india). From 2026-01-01, RBI rules require a liveness or video KYC check for new users — [Stripe video KYC](https://support.stripe.com/questions/video-kyc-for-india-onboarding)
- UPI MDR 2026: Cashfree reports that Parliament passed the Taxation and Other Laws (Amendment) Bill, 2026 (August 2026) and that NPCI then set merchant MDR rules. The rates: P2M up to Rs 2,000 at zero; above Rs 2,000 and below Rs 75,000 at 0.4%; Rs 75,000 and above capped at Rs 300. Small P2PM merchants receiving up to Rs 1 lakh/month by QR pay zero. MDR is separate from gateway platform fees — [Cashfree blog](https://www.cashfree.com/blog/upi-charges-new-mdr-rules/). Inc42 cites a 15 Oct 2026 start date — [Inc42](https://inc42.com/?p=572596). Razorpay described the July 2026 position as a proposal — [Razorpay blog](https://razorpay.com/blog/upi-mdr-for-merchants-in-payment-gateway-explained/). The sources conflict, and I did not see the NPCI circular.

### Inferences
- On a Rs 499 credit pack: Razorpay costs 2% (Rs 9.98) plus 18% GST (Rs 1.80), about Rs 11.78 or 2.36% in total. Cashfree inside the promo is Rs 0 platform fee. Outside the promo it is 1.95% plus GST, about 2.30%.
- Most credit packs will be under Rs 2,000, so under the reported new UPI MDR framework they would carry zero network MDR. Gateway platform fees still apply.
- Cheapest path: build against Razorpay test mode (free, which matches the existing plan), but keep the payment provider behind an adapter. Then compare Cashfree's 0% offer at live activation. Upfront INR pricing with GST shown clearly matches the project's honesty rules.
- If VIDZO is not GST-registered, it cannot charge GST to buyers. GST on gateway fees is still paid. Whether registration is needed depends on turnover thresholds and on supplies to foreign customers (OIDAR or exports). That needs a CA's advice and is outside this research.

### Gaps
- Not verified: Razorpay's exact international card fee and currency conversion markup, and whether its "Easy Submit KYC" flow differs for individuals versus proprietors versus Pvt Ltd companies.
- The PhonePe PG per-method rates and onboarding requirements were not confirmed.
- The exact legal status of the October 2026 UPI MDR change and the NPCI circular number were not confirmed.
