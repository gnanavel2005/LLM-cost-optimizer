# Pricing sources

Every price in `src/data/models.ts` is listed here with the official page it comes from.

> **STATUS: DRAFT.** Rows were gathered from official pages and secondary summaries on 2026-12-15. Provider lineups and prices changed many times in 2026. Before submitting, open each URL, confirm the numbers, update `ROWS` in `scripts/gen-data.py`, set the date you checked, and re-run it.

## Anthropic
- Claude Opus 5.5: input $4.000 / output $20.000 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-15 (unverified by a human)
- Claude Sonnet 5.5: input $2.000 / output $10.000 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-15 (unverified by a human)
- Claude Haiku 4.5: input $1.000 / output $5.000 per 1M tokens — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-15 (unverified by a human)
- Prompt caching (cache read as multiple of input price): Claude Opus 5.5 0.05x, Claude Sonnet 5.5 0.05x, Claude Haiku 4.5 0.1x — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-15
- Batch API discount: Claude Opus 5.5 50%, Claude Sonnet 5.5 50%, Claude Haiku 4.5 50% — https://platform.claude.com/docs/en/about-claude/pricing — checked 2026-12-15
- Notes:
  - Claude Opus 5.5: Cache hit 0.05x per Anthropic pricing docs.
  - Claude Sonnet 5.5: Cache hit 0.05x per Anthropic pricing docs.
  - Claude Haiku 4.5: Check whether Haiku 5.5 is now the smallest model and update price.

## OpenAI
- GPT-5.4: input $2.500 / output $15.000 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-15 (unverified by a human)
- GPT-5.4 mini: input $0.750 / output $4.500 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-15 (unverified by a human)
- GPT-5 mini: input $0.250 / output $2.000 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-15 (unverified by a human)
- GPT-5 nano: input $0.050 / output $0.400 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-15 (unverified by a human)
- GPT-4.1 (legacy): input $2.000 / output $8.000 per 1M tokens — https://developers.openai.com/api/docs/pricing — checked 2026-12-15 (unverified by a human)
- Prompt caching (cache read as multiple of input price): GPT-5.4 0.1x, GPT-5.4 mini 0.1x, GPT-5 mini 0.1x, GPT-5 nano 0.1x, GPT-4.1 (legacy) 0.25x — https://developers.openai.com/api/docs/pricing — checked 2026-12-15
- Batch API discount: GPT-5.4 50%, GPT-5.4 mini 50%, GPT-5 mini 50%, GPT-5 nano 50%, GPT-4.1 (legacy) 50% — https://developers.openai.com/api/docs/pricing — checked 2026-12-15
- Notes:
  - GPT-5.4: Check whether a newer OpenAI flagship replaced it.
  - GPT-5 mini: Older, cheaper mid model.
  - GPT-4.1 (legacy): Included so teams still on GPT-4-class models can select it.

## Google
- Gemini 3.1 Pro (preview): input $2.000 / output $12.000 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-15 (unverified by a human)
- Gemini 3 Flash (preview): input $0.500 / output $3.000 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-15 (unverified by a human)
- Gemini 3.1 Flash-Lite: input $0.250 / output $1.500 per 1M tokens — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-15 (unverified by a human)
- Prompt caching (cache read as multiple of input price): Gemini 3.1 Pro (preview) 0.1x, Gemini 3 Flash (preview) 0.1x, Gemini 3.1 Flash-Lite 0.2x — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-15
- Batch API discount: Gemini 3.1 Pro (preview) 50%, Gemini 3 Flash (preview) 50%, Gemini 3.1 Flash-Lite 50% — https://ai.google.dev/gemini-api/docs/pricing — checked 2026-12-15
- Notes:
  - Gemini 3.1 Pro (preview): Prices double above 200K-token prompts; engine ignores that cliff.
  - Gemini 3 Flash (preview): Cache multiplier assumed 0.1x: verify.

## Mistral
- Mistral Large 4: input $0.700 / output $2.100 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-15 (unverified by a human)
- Mistral Medium 3.5: input $1.500 / output $7.500 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-15 (unverified by a human)
- Mistral Small 4: input $0.150 / output $0.600 per 1M tokens — https://docs.mistral.ai/models/pricing — checked 2026-12-15 (unverified by a human)
- Prompt caching (cache read as multiple of input price): Mistral Large 4 0.1x, Mistral Medium 3.5 0.1x, Mistral Small 4 0.1x — https://docs.mistral.ai/models/pricing — checked 2026-12-15
- Batch API discount: Mistral Large 4 50%, Mistral Medium 3.5 50%, Mistral Small 4 50% — https://docs.mistral.ai/models/pricing — checked 2026-12-15
- Notes:
  - Mistral Large 4: Regular rate; launch promos ignored.
  - Mistral Medium 3.5: Costs more than Large 4: the engine will simply not pick it.

## DeepSeek
- DeepSeek V4 Pro: input $1.320 / output $3.960 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-15 (unverified by a human)
- DeepSeek V4 Flash: input $0.440 / output $1.320 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-15 (unverified by a human)
- DeepSeek V4.1 Flash: input $0.300 / output $1.200 per 1M tokens — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-15 (unverified by a human)
- Prompt caching (cache read as multiple of input price): DeepSeek V4 Pro 0.03x, DeepSeek V4 Flash 0.03x, DeepSeek V4.1 Flash 0.02x — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-15
- Batch API discount: DeepSeek V4 Pro 0%, DeepSeek V4 Flash 0%, DeepSeek V4.1 Flash 0% — https://api-docs.deepseek.com/quick_start/pricing — checked 2026-12-15
- Notes:
  - DeepSeek V4 Pro: Peak-hour rate used (conservative); off-peak is half. No batch API.
  - DeepSeek V4 Flash: Peak-hour rate used. Prices changed several times in 2026: verify.
  - DeepSeek V4.1 Flash: Peak-hour rate used.

## Groq (open-weight)
- gpt-oss-120b on Groq: input $0.150 / output $0.600 per 1M tokens — https://groq.com/pricing — checked 2026-12-15 (unverified by a human)
- Llama 3.3 70B on Groq: input $0.590 / output $0.790 per 1M tokens — https://groq.com/pricing — checked 2026-12-15 (unverified by a human)
- Llama 3.1 8B on Groq: input $0.050 / output $0.080 per 1M tokens — https://groq.com/pricing — checked 2026-12-15 (unverified by a human)
- Prompt caching (cache read as multiple of input price): gpt-oss-120b on Groq 0.5x, Llama 3.3 70B on Groq 1.0x, Llama 3.1 8B on Groq 1.0x — https://groq.com/pricing — checked 2026-12-15
- Batch API discount: gpt-oss-120b on Groq 50%, Llama 3.3 70B on Groq 50%, Llama 3.1 8B on Groq 50% — https://groq.com/pricing — checked 2026-12-15
- Notes:
  - gpt-oss-120b on Groq: Open-weight model hosted by Groq. Cached input at half price.
  - Llama 3.3 70B on Groq: Some sources list Llama on Groq as enterprise-only now: verify.
  - Llama 3.1 8B on Groq: Some sources list this as enterprise-only now: verify.

## Meterline committed capacity
- Flat 20% off list price. This is an assumption stated in the assignment brief, not a provider price.
