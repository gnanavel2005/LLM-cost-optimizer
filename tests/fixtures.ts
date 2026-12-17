import type { Model, Size, Tier, WorkloadLine } from "@/lib/types";

export const mk = (
  id: string, size: Size, inp: number, out: number, tier: Tier,
  extra: Partial<Model> = {},
): Model => ({
  id, provider: "T", name: id, size, inputPer1M: inp, outputPer1M: out,
  cacheReadMult: 0.1, batchDiscount: 0.5,
  tiers: { chat: tier, classification: tier, summarisation: tier, code: tier, rag: tier, agentic: tier },
  pricingUrl: "https://example.com", checkedOn: "2026-12-15", verified: true, ...extra,
});

export const MODELS_FIX: Model[] = [
  mk("big", "flagship", 10, 30, 1),
  mk("mid", "mid", 3, 9, 2),
  mk("tiny", "small", 0.5, 1.5, 3),
];

export const line = (over: Partial<WorkloadLine> = {}): WorkloadLine => ({
  id: "l1", label: "test", modelId: "big", requestsPerMonth: 100_000, inputTokens: 2000,
  outputTokens: 200, task: "classification", quality: "cheapest",
  cachedPrefixShare: 0.5, batchableShare: 0.5, ...over,
});
