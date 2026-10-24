# Costs

Rule (constitution §4): every external service has a confirmed free tier without a payment card. No card is attached to any account. Without a card a provider cannot bill.

Honest limitation: nobody guarantees free tiers forever. The architecture (provider-agnostic adapters, fallback chain, graceful degradation, JSON export of progress) matters more than any single provider. Re-check this file at Gate 8 and whenever a provider changes terms.

Last full check: 2026-10-20.

## Services in use

| Service | Purpose | Card required | Free limits relevant to us | Over-limit behavior | Source | Checked |
|---|---|---|---|---|---|---|
| Vercel Hobby | hosting, functions, CDN | No (card only to upgrade to Pro) | 100 GB Fast Data Transfer, 1M function invocations, 4 CPU-h, 100 deployments/day, 300 s function max; non-commercial personal use only | feature paused until 30 days pass; no billing | [Hobby plan](https://vercel.com/docs/plans/hobby), [Limits](https://vercel.com/docs/limits) | 2026-10-20 |
| Neon Free | Postgres | No ("no credit card required", permanent) | 1 GB storage/project, 100 CU-h/project/month, 5 GB egress, scale-to-zero after 5 min | compute suspended until next period; storage-increasing writes fail; "none of these limits delete your data" | [Pricing](https://neon.com/pricing), [Plans](https://neon.com/docs/introduction/plans) | 2026-10-20 |
| GitHub (personal) | repo, OAuth app, Actions CI | No | private repo Actions: 2,000 min/month on Free | jobs stop when minutes run out | [GitHub billing docs](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions) | 2026-10-20 [verify at Gate 1] |
| npm registry | source of compiler/emulator assets at build time | No | public packages | — | — | 2026-10-20 |

## AI providers (fallback chain, Gate 5)

| Provider | Card required | Free limits | Over-limit | Source | Checked |
|---|---|---|---|---|---|
| Google AI Studio (Gemini API) | No; billing must be set up explicitly to leave free tier | not published; shown per project in AI Studio. Secondary sources (Sep–Oct 2026): ~20 RPD for 3.x Flash, ~500 RPD for Flash-Lite. Ukraine is a supported region | 429 | [Rate limits](https://ai.google.dev/gemini-api/docs/rate-limits), [Regions](https://ai.google.dev/gemini-api/docs/available-regions) | 2026-10-20 |
| Groq | No [verify at Gate 5] | per-org limits shown in console; secondary sources: ~30 RPM, ~1,000 RPD on mid-size models | 429 | [Rate limits](https://console.groq.com/docs/rate-limits) | 2026-10-20 |
| Cloudflare Workers AI | No (Workers Free plan) | 10,000 Neurons/day, reset 00:00 UTC | requests fail with error, no charge on Free | [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) | 2026-10-20 |
| OpenRouter `:free` models | No | 20 RPM, 50 RPD without purchased credits (we never buy credits) | 429/402 | [Limits](https://openrouter.ai/docs/api-reference/limits) | 2026-10-20 |

Rejected:

| Service | Reason |
|---|---|
| Supabase Free | pauses projects after 7 days of low activity; restore is manual within 90 days. Violates "does not switch off without my knowledge" | 
| GitHub Models | closed to new customers in June 2026, retirement reported July 2026 |
| Cloudflare R2 | not needed; would require a payment method to enable [verify if ever reconsidered] |
| Server-side compilation (own server, Compiler Explorer API) | not needed; everything compiles in the browser |

## Own limits (so provider quotas are never hit)

- AI: own daily request cap (default 100/day, env `AI_DAILY_LIMIT`), below the sum of free quotas; the count lives in a cookie signed with the access password (no DB). Requests are cut to ~5k tokens to stay under Groq's free tokens-per-minute.
- Vercel: compiler and VM assets are served once and cached with `immutable`; for one user, monthly transfer is well under 1 GB.
- Neon: progress writes are small; drafts autosave debounced (≥ 5 s) to stay far below CU-hours.
