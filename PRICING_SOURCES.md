# Pricing sources

Every price in `src/data/models.ts` is listed here with the official page it comes from.

> **STATUS: DRAFT.** Rows were gathered from official pages and secondary summaries on 2026-12-18. Provider lineups and prices changed many times in 2026. Before submitting, open each URL, confirm the numbers, update `ROWS` in `scripts/gen-data.py`, set the date you checked, and re-run it.

## Anthropic
- Claude Fable 5.2: input $8.000 / output $40.000 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18 (unverified by a human)
- Claude Opus 5.5: input $4.000 / output $20.000 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18 (unverified by a human)
- Claude Sonnet 5.5: input $2.000 / output $10.000 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18 (unverified by a human)
- Claude Haiku 5.5: input $0.100 / output $0.500 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18 (unverified by a human)
- Claude Haiku 4.5: input $1.000 / output $5.000 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18 (unverified by a human)
- Prompt caching (cache read as multiple of input price): Claude Fable 5.2 0.025x, Claude Opus 5.5 0.05x, Claude Sonnet 5.5 0.05x, Claude Haiku 5.5 0.1x, Claude Haiku 4.5 0.1x — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Batch API discount: Claude Fable 5.2 50%, Claude Opus 5.5 50%, Claude Sonnet 5.5 50%, Claude Haiku 5.5 50%, Claude Haiku 4.5 50% — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-18
- Notes:
  - Claude Opus 5.5: Cache read is $0.20 per 1M tokens.
  - Claude Sonnet 5.5: Cache read is $0.10 per 1M tokens.
  - Claude Haiku 5.5: Cache read is $0.01/MTok up to 100K input tokens; higher rates above 100K.

## OpenAI
- GPT-5.4: input $2.500 / output $15.000 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18 (unverified by a human)
- GPT-5.4 mini: input $0.750 / output $4.500 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18 (unverified by a human)
- GPT-5 mini (shutdown): input $0.250 / output $2.000 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18 (unverified by a human)
- GPT-5 nano (shutdown): input $0.050 / output $0.400 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18 (unverified by a human)
- GPT-4.1 (legacy): input $2.000 / output $8.000 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-18 (unverified by a human)
- Prompt caching (cache read as multiple of input price): GPT-5.4 0.1x, GPT-5.4 mini 0.1x, GPT-5 mini (shutdown) 0.1x, GPT-5 nano (shutdown) 0.1x, GPT-4.1 (legacy) 0.25x — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- Batch API discount: GPT-5.4 50%, GPT-5.4 mini 50%, GPT-5 mini (shutdown) 50%, GPT-5 nano (shutdown) 50%, GPT-4.1 (legacy) 50% — https://developers.openai.com/api/docs/pricing — checked 2026-12-18
- Notes:
  - GPT-5.4: Check whether a newer OpenAI flagship replaced it.
  - GPT-5 mini (shutdown): Model shut down; retained for historical reference only.
  - GPT-5 nano (shutdown): Model shut down; retained for historical reference only.
  - GPT-4.1 (legacy): Included so teams still on GPT-4-class models can select it.

## Google
- Gemini 3.1 Pro (preview): input $2.000 / output $12.000 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18 (unverified by a human)
- Gemini 3 Flash (preview): input $0.500 / output $3.000 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18 (unverified by a human)
- Gemini 3.1 Flash-Lite: input $0.250 / output $1.500 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18 (unverified by a human)
- Prompt caching (cache read as multiple of input price): Gemini 3.1 Pro (preview) 0.1x, Gemini 3 Flash (preview) 0.1x, Gemini 3.1 Flash-Lite 0.2x — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- Batch API discount: Gemini 3.1 Pro (preview) 50%, Gemini 3 Flash (preview) 50%, Gemini 3.1 Flash-Lite 50% — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-18
- Notes:
  - Gemini 3.1 Pro (preview): Prices double above 200K-token prompts; engine ignores that cliff.
  - Gemini 3 Flash (preview): Cache multiplier assumed 0.1x: verify.

## Mistral
- Mistral Large 4: input $0.700 / output $2.100 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-18 (unverified by a human)
- Mistral Medium 3.5: input $1.500 / output $7.500 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-18 (unverified by a human)
- Mistral Small 4: input $0.150 / output $0.600 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-18 (unverified by a human)
- Prompt caching (cache read as multiple of input price): Mistral Large 4 0.1x, Mistral Medium 3.5 0.1x, Mistral Small 4 0.1x — https://docs.mistral.ai/models/pricing — checked 2026-12-18
- Batch API discount: Mistral Large 4 50%, Mistral Medium 3.5 50%, Mistral Small 4 50% — https://docs.mistral.ai/models/pricing — checked 2026-12-18
- Notes:
  - Mistral Large 4: Regular rate; launch promos ignored.
  - Mistral Medium 3.5: Costs more than Large 4: the engine will simply not pick it.

## DeepSeek
- DeepSeek V4 Pro: input $1.320 / output $3.960 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18 (unverified by a human)
- DeepSeek V4 Flash: input $0.440 / output $1.320 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18 (unverified by a human)
- DeepSeek V4.1 Flash: input $0.300 / output $1.200 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18 (unverified by a human)
- Prompt caching (cache read as multiple of input price): DeepSeek V4 Pro 0.03x, DeepSeek V4 Flash 0.03x, DeepSeek V4.1 Flash 0.02x — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- Batch API discount: DeepSeek V4 Pro 0%, DeepSeek V4 Flash 0%, DeepSeek V4.1 Flash 0% — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-18
- Notes:
  - DeepSeek V4 Pro: Peak-hour rate used (conservative); off-peak is half. No batch API.
  - DeepSeek V4 Flash: Peak-hour rate used. Prices changed several times in 2026: verify.
  - DeepSeek V4.1 Flash: Peak-hour rate used.

## Groq (open-weight)
- gpt-oss-120b on Groq: input $0.330 / output $0.710 per 1M tokens — https://groq.com/pricing — checked 2026-12-18 (unverified by a human)
- Prompt caching (cache read as multiple of input price): gpt-oss-120b on Groq 0.515x — https://groq.com/pricing — checked 2026-12-18
- Batch API discount: gpt-oss-120b on Groq 50% — https://groq.com/pricing — checked 2026-12-18
- Notes:
  - gpt-oss-120b on Groq: Open-weight model hosted by Groq.

## Meterline committed capacity
- Flat 20% off list price. This is an assumption stated in the assignment brief, not a provider price.
