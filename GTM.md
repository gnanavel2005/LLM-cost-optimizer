# Go-to-market

> DRAFT. Rewrite this in your own words and replace the placeholders with places you actually checked. You will be asked about it in the interview.

## Target user
A **founding engineer or CTO at a seed to Series A startup (5 to 40 people)** whose product calls an LLM API and whose monthly bill has passed roughly $3k. They own the bill but have no time to compare models.

## The moment they need it
The invoice jumps again, or a founder or finance lead asks "why is OpenAI our third biggest cost?". They search things like "reduce OpenAI API cost", "GPT-4 vs mini cost", "LLM cost calculator", "prompt caching savings" and "is Claude cheaper than GPT".

## Where they spend time
Hacker News (Show HN and Ask HN), r/LocalLLaMA, r/ChatGPTCoding, r/SaaS, the Latent Space and TLDR AI newsletters, AI-engineer Discords, Indie Hackers, and X lists of AI founders and infra engineers. TODO: add 3 specific Discord servers and 2 X lists you joined.

## First 100 users in 30 days, no paid budget
- **Week 1:** run the tool on 10 public example workloads (support bot, RAG over docs, nightly tagging, coding agent) and publish each report URL. Each shareable report is a post: "A support bot on GPT-4-class models can save about $X a year. Here's the breakdown."
- **Week 2:** answer 15 "how do I cut my LLM bill" threads on Reddit and HN with a real calculation for the asker's numbers, with the report link, not a pitch. Target 40 visitors per thread.
- **Week 3:** DM 30 founders who publicly complained about API bills and offer to run their numbers. Ask for a 10-minute call (this also feeds CUSTOMER_CONVERSATIONS).
- **Week 4:** Product Hunt and Show HN launch with a launch post of the three biggest savings found.
- Expect about 2,000 visits, 400 reports, 100 emails if the funnel below holds.

## One channel only Meterline could use
**The gateway itself.** Meterline's routing gateway sees real traffic. With a customer's consent, it can show them the same report using their actual token counts, so the first call starts with measured savings instead of estimates. No outside tool can do that. A second version: put a "see your savings" link in Meterline's invoices.

## Good week-1 numbers
- 300 unique visitors, 25% start the form (75), 60% of those reach results (45), 20% save or share (9 emails), at least 3 shared report links opened by someone else, 1 customer conversation booked.
- Qualitative: at least 5 people who say "this matched what I suspected" or "this was wrong because...". Wrong feedback is the most valuable.
