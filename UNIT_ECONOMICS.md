# Unit economics

> DRAFT with stated assumptions. Replace numbers you can improve with real ones from your conversations.

## What a converted customer is worth
Assumptions: a typical qualified lead spends **$5,000/month** on LLM APIs ($60k/year). Meterline resells committed capacity. Customer gets 20% off list, and Meterline buys at a deeper discount, keeping about **10% of billed revenue as gross margin**.
- Revenue per customer: $60,000/year.
- Gross profit: $6,000/year.
- Average life: 2 years, so **lifetime gross profit about $12,000**.

## Customer acquisition cost by channel
Founder time valued at $50/hour; no ad spend.
| Channel | Effort for 30 days | Paying customers (est.) | CAC |
|---|---|---|---|
| Reddit/HN answers | 20 hours = $1,000 | 1 | $1,000 |
| Founder DMs | 15 hours = $750 | 1 | $750 |
| Launch (PH/Show HN) | 20 hours = $1,000 | 1 | $1,000 |
| Share loop (organic) | 5 hours = $250 | 0.5 | $500 |
Blended: about $3,000 for 3.5 customers, so **CAC roughly $860**. Against $12,000 lifetime gross profit that is a 14x ratio, healthy even if these guesses are 3x too optimistic.

## Conversion rates needed
Funnel: report → call booked → paying.
- Break-even CAC is $12,000. At $860 CAC the funnel can be weak and still profit.
- Working assumption: **report → call 2%, call → paying 20%**, so 0.4% of reports become customers.
- 1,000 reports give 4 customers. Customers acquired cost $860 each, so at 0.4% conversion the cost per report is about $3.40. Profit is positive while cost per report stays under $48 (= 0.004 × $12,000).
- High-savings reports (over $1,000/month) will convert much better than the 0.4% average; segmenting them is the main lever.

## What must be true for $1M ARR in 18 months
ARR here means billed revenue.
- $1,000,000 / $60,000 = **about 17 customers**.
- At 0.4% report-to-customer conversion: 17 / 0.004 = **4,250 reports** over 18 months, about 235 a month. That is low. The real constraint is not volume but whether qualified buyers (spend over $3k/month) are in the traffic.
- Assume only 10% of reports come from qualified buyers: 42,500 reports needed, about 2,360 a month. Needs a working share loop (each report brings 1.3 new visitors) plus launch spikes.
- Sales cycle for committed capacity is likely 1 to 3 months, so customers must start by month 14 at the latest.
- Risks: price transparency makes the tool a commodity; providers change pricing; enterprise buyers need security review before committing spend.

## Sensitivity
If call → paying is 10% instead of 20%, CAC doubles to about $1,700 and the ratio is still above 7x. If average spend is $2,000/month, lifetime gross profit falls to $4,800 and the ratio drops to about 5x.
