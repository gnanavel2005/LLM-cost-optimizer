# Token Ledger – LLM Cost Optimizer

A free web application that helps engineers and founders estimate and optimize their Large Language Model (LLM) API costs.

Token Ledger analyzes an LLM workload and generates a line-by-line cost report, suggesting cheaper models, caching, batch processing, and other optimization opportunities.

## Live Demo

**Live Website:** https://llm-cost-optimizer-ndifh3kmh-gnanavel2005.vercel.app/

**Sample Cost Report:** https://llm-cost-optimizer-ndifh3kmh-gnanavel2005.vercel.app/r/l07om7v2

**Demo Video:** Coming soon.

## Screenshots

### Home Page
![Home](docs/screenshot-home.png.png)

### Cost Report
![Report](docs/screenshot-report.png.png)

### Shareable Report
![Share](docs/screenshot-share.png...png)
## Features

- LLM workload cost estimation.
- Manual workload entry (AI-assisted intake currently disabled on the live deployment).
- Model cost comparison and optimization suggestions.
- Monthly and annual savings estimates.
- Report generation and sharing.
- Persistent report storage using Supabase.
- Optional email report delivery using Resend (requires deployment configuration).
- Responsive web interface.
- No login required to use the application.

## Tech Stack

- **Frontend:** Next.js, React, TypeScript
- **Backend:** Next.js API Routes
- **Database:** Supabase
- **Email Service:** Resend
- **Deployment:** Vercel
- **Testing:** Vitest

## Quick Start

Clone the repository:

```bash
git clone https://github.com/gnanavel2005/LLM-cost-optimizer.git
cd LLM-cost-optimizer
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env.local
```

Add the required environment variables and start the development server:

```bash
npm run dev
```

Open http://localhost:3000

Run tests:

```bash
npm test
npm run lint
npm run typecheck
```

## Environment Variables

| Variable | Purpose |
|---|---|
| `ANTHROPIC_API_KEY` | AI workload intake |
| `INTAKE_MODEL` | AI intake model |
| `INTAKE_PRICE_IN` | Input token pricing |
| `INTAKE_PRICE_OUT` | Output token pricing |
| `LLM_DAILY_CAP_USD` | Daily spend cap |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_KEY` | Secure server-side database access |
| `RESEND_API_KEY` | Email delivery |
| `RESEND_FROM` | Sender email address |
| `NEXT_PUBLIC_APP_URL` | Public application URL |

Never commit API keys or `.env.local` to GitHub.

## Database

Supabase is used to store saved reports and lead information.

The application uses Supabase REST API for database operations.

## Deployment

The application is deployed using Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Set up the Supabase database tables.
5. Configure Resend for email delivery.
6. Deploy the application.

## Project Structure

- `src/lib/engine` – Cost calculation engine.
- `src/lib/intake` – Workload intake and validation.
- `src/app/api` – API routes for intake, reports, leads and OG images.
- `src/data/models.ts` – Model pricing data.
- `supabase/` – Database schema.
- `tests/` – Application tests.

## Testing

The project includes automated tests for pricing data and cost calculation logic.

Latest confirmed test result: **22 tests passed.**

## Future Improvements

- Add more AI model providers.
- Improve pricing verification and updates.
- Add dashboard analytics.
- Add downloadable PDF reports.
- Add detailed cost comparison charts.

---

**Built as an LLM cost optimization project using Next.js, TypeScript, Supabase and Resend.**
