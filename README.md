# Token Ledger: LLM cost optimizer

A free web app that takes a plain-English or form description of an LLM workload and returns a line-by-line cost report: cheaper models that meet the quality bar, missed caching and batch savings, and total monthly and annual savings. Built for engineers and founders whose API bill keeps growing, and as a lead-generation tool for Meterline (a fictional company created for the assignment).

**Live:** TODO add your deployed URL  
**Demo video:** TODO add link  
**Screenshots:** TODO add at least 3 (`docs/screenshot-home.png`, `docs/screenshot-report.png`, `docs/screenshot-share.png`)

## Quick start

```bash
npm install
cp .env.example .env.local      # fill in keys, see table below
npm run dev                     # http://localhost:3000
npm test && npm run lint && npm run typecheck
```

The app works with **no keys at all**: AI intake falls back to the manual form, reports are kept in memory, and email is skipped. Add keys one at a time.

### Environment variables

| Variable | Needed for | Notes |
|---|---|---|
| `ANTHROPIC_API_KEY` | AI intake | Server only. Without it the manual form is used. |
| `INTAKE_MODEL` | AI intake | Default `claude-haiku-4-5`. |
| `INTAKE_PRICE_IN` / `INTAKE_PRICE_OUT` | spend cap | USD per 1M tokens for the model above. Keep them a bit high. |
| `LLM_DAILY_CAP_USD` | spend cap | Default `2`. Must stay under the $5/day rule. |
| `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` | saved reports and leads | Run `supabase/schema.sql` once. Without them reports live in memory and vanish on restart. |
| `RESEND_API_KEY`, `RESEND_FROM` | report email | Without a key the lead is still stored; the UI shows the link instead. |
| `NEXT_PUBLIC_APP_URL` | OG tags, emails | Your public URL. |

### Deploy (Vercel)
1. Push to GitHub, import the repo in Vercel.
2. Add the environment variables above (never commit `.env.local`).
3. Run `supabase/schema.sql` in your Supabase project.
4. In the Anthropic console, set a **workspace spend limit** too. The in-app cap is per server instance, so the console limit is the real hard stop.
5. Run Lighthouse on the deployed URL (mobile) and record the scores here: TODO.

### Before you submit: update the prices
Prices are the riskiest part of this project. Every row is marked unverified.
1. `npm run check:prices` lists unverified rows.
2. Open each URL in `PRICING_SOURCES.md`, confirm or fix the numbers in `scripts/gen-data.py`, set `CHECKED` to today.
3. `python3 scripts/gen-data.py` regenerates `src/data/models.ts`, `PRICING_SOURCES.md` and `MODEL_TIERS.md`. Then set `verified: true` on rows you confirmed.

## Decisions (trade-offs)
1. **Next.js + TypeScript on Vercel.** One repo for UI, API routes and OG images, and the same types in the engine and the forms. Cost: heavier than vanilla for a two-page app.
2. **Engine is pure functions; the LLM only does intake.** Money maths must be testable and repeatable. Cost: intake is less flexible than letting an LLM "explain" savings.
3. **Fixed lever order: downgrade, routing, caching, batch, commit.** Each lever is priced on the state the previous one left, so savings cannot double-count. Cost: order is a modelling choice; another order gives slightly different splits (the total is what matters).
4. **Uniform quality tiers per size class.** Defensible, cheap to maintain, honest about its limits in the report footer. Cost: it ignores that a strong mid model can beat an older flagship on a specific task.
5. **No Supabase SDK, plain REST + in-memory fallback.** Fewer dependencies and the app runs with zero setup. Cost: the fallback and in-memory rate limiter are single-instance only (see ARCHITECTURE.md for the 10k/day path).

## Project map
`src/lib/engine` cost engine · `src/lib/intake` prompt, schema, model matching · `src/app/api` intake, report, lead, og routes · `src/data/models.ts` generated price table · other `*.md` files are the assignment deliverables.
