# Token Ledger – LLM Cost Optimizer

A free web application that helps developers, engineers, and founders understand and reduce their Large Language Model (LLM) API costs.

Token Ledger analyzes LLM workloads and generates detailed cost reports with recommendations for cheaper models, prompt caching, batch processing, model routing, and other cost optimization opportunities.

## Demo Video

[Watch Token Ledger – LLM Cost Optimizer Demo](https://drive.google.com/file/d/1Yci0eHFmj20WqsEiEXjZk3zi7k0EGKt2/view?usp=sharing)

**Live Website:** https://llm-cost-optimizer-orcin.vercel.app/

**Sample Cost Report:** https://llm-cost-optimizer-ndifh3kmh-gnanavel2005.vercel.app/r/l07om7v2

**GitHub Repository:** https://github.com/gnanavel2005/LLM-cost-optimizer

## Screenshots

## Screenshots

### Home Page
![Token Ledger Home Page](docs/screenshot-home.png)

### Cost Report
![Token Ledger Cost Report](docs/screenshot-report.png)

### Shareable Report
![Token Ledger Shareable Report](docs/screenshot-share.png)

## Features

- LLM workload cost estimation.
- Manual workload entry.
- AI-assisted workload intake.
- Model cost comparison.
- Cheaper model recommendations based on quality requirements.
- Prompt caching savings estimation.
- Batch processing savings estimation.
- Model routing recommendations.
- Committed-capacity savings estimation.
- Monthly and annual savings reports.
- Line-by-line cost breakdown.
- Save reports using Supabase.
- Email report delivery using Resend.
- Shareable reports with email and company details hidden.
- Responsive web interface.
- No login required to calculate costs.

## Tech Stack

| Category | Technology |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Backend | Next.js API Routes |
| Database | Supabase |
| Email Service | Resend |
| AI Integration | Groq |
| Deployment | Vercel |
| Testing | Vitest |

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/gnanavel2005/LLM-cost-optimizer.git
cd LLM-cost-optimizer
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local environment file:

```bash
cp .env.example .env.local
```

Add the required API keys and configuration values using `.env.example` as the reference.

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Testing

Run automated tests:

```bash
npm test
```

Run TypeScript checks:

```bash
npm run typecheck
```

Run lint checks:

```bash
npm run lint
```

**Latest confirmed automated test result: 22 tests passed.**

## Database

Token Ledger uses Supabase to store saved reports and related information.

Database operations are handled through the Supabase REST API.

## Deployment

The application is deployed using Vercel.

Deployment steps:

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Set up the Supabase database tables.
5. Configure Resend for email delivery.
6. Deploy the application.

## Project Structure

```text
llm-cost-optimizer/
├── docs/
│   ├── screenshot-home.png.png
│   ├── screenshot-report.png.png
│   └── screenshot-share.png
├── scripts/
├── src/
│   ├── app/
│   │   └── api/
│   ├── data/
│   │   └── models.ts
│   └── lib/
│       ├── engine/
│       └── intake/
├── supabase/
├── tests/
├── PRICING_SOURCES.md
└── README.md
```

## Pricing Methodology

- Uses public LLM provider pricing as the basis for cost estimates.
- Estimates savings from cheaper models, routing, caching, batch processing, and committed capacity.
- Applies configurable assumptions to optimization calculations.
- Provider pricing may change over time.
- Some model prices still require human verification.

Savings are estimates, not guaranteed results. Users should test recommended models against their own workloads before making production changes.

Refer to `PRICING_SOURCES.md` for pricing references and verification status.

## Future Improvements

- Add more AI model providers.
- Improve automated pricing verification.
- Add dashboard analytics.
- Support downloadable PDF reports.
- Add detailed cost comparison visualizations.

---

**Built as an LLM cost optimization project using Next.js, TypeScript, Supabase, and Resend.**
