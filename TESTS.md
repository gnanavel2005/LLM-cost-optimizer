# Tests

Run everything: `npm test` (Vitest). CI also runs `npm run lint` and `npm run typecheck`.
22 tests in 3 files.

## tests/engine.test.ts: cost engine (12)
- computes the current monthly cost from per-token prices
- picks the cheapest model that meets the quality tier
- never recommends a model below the required tier
- **does not double-count: lever savings add up exactly to total savings** (and each step starts from the previous step's result)
- prices caching on the recommended model, not the one it replaced
- skips caching when the repeated prefix is below the provider minimum
- skips caching on models with no cache discount
- applies the batch discount only to the batchable share
- applies the flat 20% commit discount last, on what remains
- reports honestly when there is little to save
- classifies savings into high / medium / low
- returns at most three options and marks the current model

## tests/intake.test.ts: LLM output validation and mapping (7)
- accepts valid model output
- rejects bad enums, negative numbers and shares above 1
- rejects an empty or oversized lines array
- extracts JSON wrapped in code fences and chatter
- returns a failure, not an exception, for non-JSON or wrong-shape replies
- maps free-text model names to catalog ids and flags unknown ones as inferred
- validates the shared-report payload before it is stored

## tests/data.test.ts: pricing data integrity (3)
- covers at least six providers with flagship, mid and small models
- gives every model a positive price, an official https source and a check date
- has unique model ids

## Not covered yet
API routes and the React UI have no automated tests. Add route tests for rate limiting and the spend cap if you have time.
