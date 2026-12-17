export const TASKS = ["chat", "classification", "summarisation", "code", "rag", "agentic"] as const;
export type TaskType = (typeof TASKS)[number];

export const QUALITIES = ["frontier", "good_enough", "cheapest"] as const;
export type Quality = (typeof QUALITIES)[number];

/** 1 = frontier-grade for the task, 2 = strong, 3 = adequate for simple cases */
export type Tier = 1 | 2 | 3;
export type Size = "flagship" | "mid" | "small";

export interface Model {
  id: string;
  provider: string;
  name: string;
  size: Size;
  inputPer1M: number;
  outputPer1M: number;
  /** price of a cache-read token as a fraction of the input price (1 = no caching) */
  cacheReadMult: number;
  /** fraction off for the provider's batch API (0 = no batch API) */
  batchDiscount: number;
  tiers: Record<TaskType, Tier>;
  pricingUrl: string;
  checkedOn: string;
  /** false until a human re-confirmed the row on the official page */
  verified: boolean;
  note?: string;
}

export interface WorkloadLine {
  id: string;
  label: string;
  modelId: string;
  requestsPerMonth: number;
  inputTokens: number;
  outputTokens: number;
  task: TaskType;
  quality: Quality;
  /** 0..1 share of input that is a repeated prefix */
  cachedPrefixShare: number;
  /** 0..1 share of requests that can wait up to 24h */
  batchableShare: number;
  /** field names whose values were guessed by the AI intake */
  inferred?: string[];
}

export type LeverName = "downgrade" | "routing" | "caching" | "batch" | "commit";

export interface LeverStep {
  lever: LeverName;
  saving: number;
  costAfter: number;
}

export interface ModelOption {
  modelId: string;
  monthly: number;
  tier: Tier;
  tradeoff: string;
}

export interface LineResult {
  lineId: string;
  label: string;
  currentModelId: string;
  currentMonthly: number;
  optimisedMonthly: number;
  recommendedModelId: string;
  routedModelId: string | null;
  routeShare: number;
  steps: LeverStep[];
  reason: string;
  options: ModelOption[];
}

export type Verdict = "high" | "medium" | "low";

export interface WorkloadAnalysis {
  lines: LineResult[];
  currentMonthly: number;
  optimisedMonthly: number;
  monthlySavings: number;
  annualSavings: number;
  byLever: Record<LeverName, number>;
  verdict: Verdict;
}
