# Model tiers

Tier 1 = frontier-grade for the task, 2 = strong / near-frontier, 3 = adequate for simple cases.
A user who says **must stay frontier** is only offered tier 1, **good enough** tier 1-2, **cheapest that works** tier 1-3.

> **STATUS: DRAFT.** Placements follow each provider's own size class (flagship / mid / small). Where I used judgment it says so. Replace the generic references with the exact leaderboard rows you checked and link them.

## Evidence used per task type

| Task | Reference to check | Judgment note |
|---|---|---|
| chat | https://lmarena.ai (text leaderboard) | Size class tracks Arena rank within a provider; cross-provider order is judgment. |
| classification | Provider model-selection docs, e.g. https://platform.claude.com/docs/en/about-claude/models/overview | Small models are fine for easy label sets, but small is capped at tier 2 so that 'must stay frontier' never routes here. |
| summarisation | Provider model-selection docs | Small models can drop detail on long inputs, so tier 3. |
| code | https://aider.chat/docs/leaderboards/ and https://www.swebench.com | Mid models trail flagships on hard repo tasks, so tier 2. |
| rag | Provider docs on grounded Q&A | Judgment: faithfulness to context drops with size. |
| agentic | https://gorilla.cs.berkeley.edu/leaderboard.html (BFCL) | Multi-step tool use degrades fastest with size, so only flagships are tier 1. |

## Placement by model

| Model | Size class | chat | classification | summarisation | code | rag | agentic |
|---|---|---|---|---|---|---|---|
| Claude Fable 5.2 | flagship | 1 | 1 | 1 | 1 | 1 | 1 |
| Claude Opus 5.5 | flagship | 1 | 1 | 1 | 1 | 1 | 1 |
| Claude Sonnet 5.5 | mid | 2 | 2 | 2 | 2 | 2 | 2 |
| Claude Haiku 5.5 | small | 3 | 2 | 3 | 3 | 3 | 3 |
| Claude Haiku 4.5 | small | 3 | 2 | 3 | 3 | 3 | 3 |
| GPT-5.4 | flagship | 1 | 1 | 1 | 1 | 1 | 1 |
| GPT-5.4 mini | mid | 2 | 2 | 2 | 2 | 2 | 2 |
| GPT-5 mini (shutdown) | mid | 2 | 2 | 2 | 2 | 2 | 2 |
| GPT-5 nano (shutdown) | small | 3 | 2 | 3 | 3 | 3 | 3 |
| GPT-4.1 (legacy) | mid | 2 | 2 | 2 | 2 | 2 | 2 |
| Gemini 3.1 Pro (preview) | flagship | 1 | 1 | 1 | 1 | 1 | 1 |
| Gemini 3 Flash (preview) | mid | 2 | 2 | 2 | 2 | 2 | 2 |
| Gemini 3.1 Flash-Lite | small | 3 | 2 | 3 | 3 | 3 | 3 |
| Mistral Large 4 | flagship | 1 | 1 | 1 | 1 | 1 | 1 |
| Mistral Medium 3.5 | mid | 2 | 2 | 2 | 2 | 2 | 2 |
| Mistral Small 4 | small | 3 | 2 | 3 | 3 | 3 | 3 |
| DeepSeek V4 Pro | flagship | 1 | 1 | 1 | 1 | 1 | 1 |
| DeepSeek V4 Flash | mid | 2 | 2 | 2 | 2 | 2 | 2 |
| DeepSeek V4.1 Flash | small | 3 | 2 | 3 | 3 | 3 | 3 |
| gpt-oss-120b on Groq | flagship | 1 | 1 | 1 | 1 | 1 | 1 |

## Where I had to use judgment
- Tiers are uniform per size class. That is a simplification: some mid models beat older flagships on specific tasks. Run your own eval before acting on a recommendation.
- GPT-4.1 is shown as mid because newer OpenAI flagships replaced it.
- Open-weight models on Groq are tiered by parameter count and published leaderboard rank, not by Groq itself.
