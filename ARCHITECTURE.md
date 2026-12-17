# Architecture

## System diagram

```mermaid
flowchart LR
  V[Visitor browser] -->|text| I[/api/intake/]
  I --> RL[Rate limit + length cap + daily spend cap]
  RL --> LLM[(LLM: Haiku-class)]
  LLM --> Z[Zod schema + model-name matcher]
  Z -->|workload lines, inferred fields marked| V
  V -->|user reviews and edits| E[Cost engine: pure TypeScript, runs in browser]
  E --> R[Results page]
  R -->|share| RP[/api/report/]
  R -->|email| LP[/api/lead/]
  RP --> DB[(Supabase: reports, leads)]
  LP --> DB
  LP --> M[Resend email]
  S[/r/:id public page/] --> DB
  S --> E2[Same engine, server-side]
  OG[/api/og/:id/] --> DB
  OG --> E2
```

## Data flow: plain-English input to final report
1. User types a description (max 1,500 characters) and presses "Fill the form for me".
2. `/api/intake` checks the per-IP limits, the length cap, and reserves worst-case cost against the daily cap.
3. One Haiku-class call returns JSON. `parseIntakeReply` extracts it and Zod validates it. A matcher maps model names to the catalog.
4. The form is filled. Values the model guessed are labelled "AI guess". Nothing is priced yet.
5. The user edits and presses "Show my savings". The engine runs in the browser: current cost, then lever steps in a fixed order.
6. The results view shows headline numbers, the lever chart, per-line detail and top-3 options. Over $1,000/month savings surface Meterline; under $50 the page says so and offers a price-drop alert.
7. "Get a shareable link" stores only the workload (no email) and returns `/r/<id>`. The public page recomputes from the stored workload, so prices stay consistent with the engine version.
8. "Email me the report" stores the lead and sends the link through Resend.

## Why this stack
Next.js gives pages, serverless routes and OG image generation in one deployable. TypeScript types are shared by engine, forms and routes. Tailwind keeps the UI small. No UI kit or chart library: the lever chart is plain HTML bars (accessible, zero JS). Supabase is accessed over REST to avoid an SDK.

## How LLM cost and latency are bounded
- Only one LLM call exists, and it is optional.
- Input capped at 1,500 characters; output capped at 1,500 tokens; temperature 0; 15 s timeout.
- Small model by default.
- Per-IP limits: 5 calls / 10 min and 20 / day.
- Daily spend cap (`LLM_DAILY_CAP_USD`, default $2): worst-case cost is reserved before the call and settled with real usage after. At the cap, intake returns a clear message and the manual form keeps working.
- Cap is per server instance, so also set the Anthropic workspace spend limit as the real hard stop.
- The engine is local arithmetic: no network, no cost, instant.

## What I'd change for 10,000 reports a day
- Replace the in-memory rate limiter and spend counter with Redis (e.g. Upstash) so limits are global.
- Put the spend cap in one shared counter and alert at 80%.
- Cache OG images at the CDN (already `s-maxage`) and render them from stored totals instead of recomputing.
- Store computed totals with each report to avoid recomputing on every page view.
- Queue email sends and retries instead of sending inline.
- Add a Postgres index on `leads(created_at)` and a nightly job for price-change alerts.
- Add bot protection (Turnstile) to the lead form.
