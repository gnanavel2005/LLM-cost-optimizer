# Metrics

> DRAFT. A lead-gen tool used a few times a year should not be judged on daily actives.

## North Star
**Qualified reports per week:** reports finished where the user's monthly spend is above $1,000 *and* who left an email or booked a call. It measures real buyer intent, not curiosity, and it moves only if traffic, completion and trust all work.

## Three input metrics
1. **Form-to-results completion rate** (visitors who press "Show my savings" / visitors who start). Shows whether the intake is easy enough.
2. **Results-to-email rate** (emails left / reports seen), split by savings band. Shows whether the output is trusted.
3. **Share-link visit rate** (visits to `/r/<id>` pages / reports shared), and the share of those visitors who start their own report. This is the growth loop.

## What I'd instrument first
- Events: `form_started`, `intake_used`, `intake_failed` (with reason), `results_viewed` (with savings band), `lead_submitted`, `share_created`, `share_visited`, `call_requested`.
- No raw prompts or emails in analytics. Store only bands and counts.
- A weekly view of intake failure reasons; if `invalid_output` is above 10% the prompt needs work.

## What number would change my direction
- If completion rate stays under 20% after the intake is tuned, drop the manual form's length or add CSV import.
- If fewer than 1 in 200 reports ends in an email, trust is the problem: show methodology earlier or add a live spot check.
- If under 10% of results show savings above $1,000 a month, the traffic is wrong. Stop broad channels and go after teams with big bills directly.
- If more than 40% of "savings" are caused by caching and batch alone (not model swaps), reposition around those levers.
