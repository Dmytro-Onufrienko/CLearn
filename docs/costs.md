# Costs

Rule (constitution §4): every external service has a confirmed free tier without a payment card. No card is attached to any account. Without a card a provider cannot bill.

Honest limitation: nobody guarantees free tiers forever. The architecture (provider-agnostic adapters, fallback chain, graceful degradation, JSON export of progress) matters more than any single provider. Re-check this file at Gate 8 and whenever a provider changes terms.

Last full check: 2026-10-24 (Gate 8). Neon was planned and then dropped: the site has no database (progress is in the browser, the access password and the AI counter are signed cookies).

## Services in use

| Service | Purpose | Card required | Free limits relevant to us | Over-limit behavior | Source | Checked |
|---|---|---|---|---|---|---|
| Vercel Hobby | hosting, functions, CDN | No (card only to upgrade to Pro) | 100 GB Fast Data Transfer, 10 GB Fast Origin Transfer, 1M function invocations, 4 CPU-h Active CPU, 360 GB-h memory; hard caps, no overage billing; non-commercial personal use only | feature paused until 30 days pass; no billing | [Hobby plan](https://vercel.com/docs/plans/hobby), [Limits](https://vercel.com/docs/limits) | 2026-10-24 |
| GitHub (personal) | repos (the site, `clearn-assets` with the Linux image), Actions CI | No | private repo Actions: 2,000 min/month on Free (quotas unchanged by the 2026 runner price changes; the self-hosted runner fee does not apply, we use GitHub-hosted runners); public repos free | jobs stop when minutes run out | [GitHub billing docs](https://docs.github.com/en/billing/managing-billing-for-your-products/managing-billing-for-github-actions/about-billing-for-github-actions), [heise, 2025-12](https://heise.de/-11118027) | 2026-10-24 |
| npm registry | source of compiler/emulator assets at build time | No | public packages | — | — | 2026-10-24 |

## AI providers (fallback chain, Gate 5)

| Provider | Card required | Free limits | Over-limit | Source | Checked |
|---|---|---|---|---|---|
| Google AI Studio (Gemini API) | No; billing must be set up explicitly to leave free tier | not published; shown per project in AI Studio. Secondary sources (Sep–Oct 2026): ~20 RPD for 3.x Flash, ~500–1,500 RPD for Flash-Lite. Ukraine is a supported region. The chain uses the alias `gemini-flash-lite-latest` | 429 | [Rate limits](https://ai.google.dev/gemini-api/docs/rate-limits), [Regions](https://ai.google.dev/gemini-api/docs/available-regions) | 2026-10-24 |
| Groq | No (Groq community answer: no card required) | per-org limits shown in the console; secondary sources: 30 RPM, 1,000–14,400 RPD and 6,000–12,000 tokens/min depending on the model | 429 | [Rate limits](https://console.groq.com/docs/rate-limits), [Community](https://community.groq.com/t/is-there-a-free-tier-and-what-are-its-limits/790) | 2026-10-24 |
| Cloudflare Workers AI | No (Workers Free plan) | 10,000 Neurons/day shared by all models, reset 00:00 UTC (roughly 80 answers of a 70B model) | requests fail with error, no charge on Free | [Pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/) | 2026-10-24 |
| OpenRouter `:free` models | No | 20 RPM, 50 RPD per account without purchased credits (we never buy credits) | 429/402 | [Limits](https://openrouter.ai/docs/api-reference/limits) | 2026-10-24 |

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
- Linux image: published as a GitHub release asset of the public `clearn-assets` repo, downloaded at build time only.
