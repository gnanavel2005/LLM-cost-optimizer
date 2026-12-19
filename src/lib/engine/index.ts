import type {
  LeverName, LeverStep, LineResult, Model, ModelOption, Quality,
  TaskType, Verdict, WorkloadAnalysis, WorkloadLine,
} from "../types";

/** Every assumption the engine makes is named here so the UI and docs can quote it. */
export const ASSUMPTIONS = {
  /** Meterline's flat discount on list price (given in the assignment brief). */
  COMMIT_DISCOUNT: 0.2,
  /** Share of cacheable tokens that actually hit the cache once warm. */
  CACHE_HIT_RATE: 0.9,
  /** Providers only cache prefixes above roughly this size. */
  CACHE_MIN_PREFIX_TOKENS: 1024,
  /** Share of requests assumed "easy" enough for a small model, by task. */
  ROUTING_SHARE: {
    chat: 0.4, classification: 0.5, summarisation: 0.3,
    code: 0.2, rag: 0.3, agentic: 0.1,
  } as Record<TaskType, number>,
  /** Ignore savings smaller than this per line per month. */
  MIN_SAVING_USD: 0.01,
  HIGH_SAVINGS_USD: 1000,
  LOW_SAVINGS_USD: 50,
};

/** Lever order. Each lever is priced on the state left by the previous one. */
export const LEVER_ORDER: LeverName[] = ["downgrade", "routing", "caching", "batch", "commit"];

interface Plan {
  primary: Model;
  small: Model | null;
  routeShare: number;
  cache: boolean;
  batch: boolean;
  commit: boolean;
}

export const requiredTier = (q: Quality): 1 | 2 | 3 => (q === "frontier" ? 1 : q === "good_enough" ? 2 : 3);

function perRequest(m: Model, line: WorkloadLine, plan: Plan): number {
  const prefix = line.inputTokens * line.cachedPrefixShare;
  const cacheUsable =
    plan.cache && m.cacheReadMult < 1 && prefix >= ASSUMPTIONS.CACHE_MIN_PREFIX_TOKENS;
  const cachedTokens = cacheUsable ? prefix * ASSUMPTIONS.CACHE_HIT_RATE : 0;
  const inputCost =
    ((line.inputTokens - cachedTokens) + cachedTokens * m.cacheReadMult) * m.inputPer1M;
  let cost = (inputCost + line.outputTokens * m.outputPer1M) / 1e6;
  if (plan.batch) {
  const batchDiscount =
    m.provider === "Groq (open-weight)" && plan.cache
      ? 0
      : m.batchDiscount;

  cost *= 1 - line.batchableShare * batchDiscount;
}
  return cost;
}

export function monthlyCost(line: WorkloadLine, plan: Plan): number {
  const r = plan.small ? plan.routeShare : 0;
  const mix =
    (1 - r) * perRequest(plan.primary, line, plan) +
    (r > 0 && plan.small ? r * perRequest(plan.small, line, plan) : 0);
  return mix * line.requestsPerMonth * (plan.commit ? 1 - ASSUMPTIONS.COMMIT_DISCOUNT : 1);
}

const baseline = (m: Model): Plan => ({
  primary: m, small: null, routeShare: 0, cache: false, batch: false, commit: false,
});

/** Models whose tier for this task meets the quality requirement. */
export function eligibleModels(line: WorkloadLine, models: Model[]): Model[] {
  const need = requiredTier(line.quality);
  return models.filter(
  (m) =>
    !m.note?.toLowerCase().includes("shut down") &&
    m.tiers[line.task] <= need
);
}

/** Cheapest eligible model with no levers applied (a fair like-for-like comparison). */
export function cheapestEligible(line: WorkloadLine, models: Model[]): Model | null {
  const sorted = eligibleModels(line, models)
    .map((m) => ({ m, c: monthlyCost(line, baseline(m)) }))
    .sort((a, b) => a.c - b.c);
  return sorted[0]?.m ?? null;
}

const pct = (x: number) => `${Math.round(x * 100)}%`;

export function analyseLine(line: WorkloadLine, models: Model[]): LineResult {
  const current = models.find((m) => m.id === line.modelId);
  if (!current) throw new Error(`Unknown model: ${line.modelId}`);

  let plan = baseline(current);
  const currentMonthly = monthlyCost(line, plan);
  let prev = currentMonthly;
  const steps: LeverStep[] = [];

  const apply = (lever: LeverName, next: Plan) => {
    const cost = monthlyCost(line, next);
    if (prev - cost > ASSUMPTIONS.MIN_SAVING_USD) {
      steps.push({ lever, saving: prev - cost, costAfter: cost });
      prev = cost;
      plan = next;
    }
  };

  // 1. Downgrade first: every later lever is priced on the model we actually recommend.
  const best = cheapestEligible(line, models);
  if (best && best.id !== current.id) apply("downgrade", { ...plan, primary: best });

  // 2. Routing: never for "must stay frontier"; sends an assumed share of easy traffic to the cheapest model.
  if (line.quality !== "frontier") {
    const cheapest = models
    .filter(
  (m) =>
    !m.note?.toLowerCase().includes("shut down") &&
    m.tiers[line.task] <= 3
)
      .map((m) => ({ m, c: monthlyCost(line, baseline(m)) }))
      .sort((a, b) => a.c - b.c)[0]?.m;
    if (cheapest && cheapest.id !== plan.primary.id) {
      apply("routing", {
        ...plan, small: cheapest, routeShare: ASSUMPTIONS.ROUTING_SHARE[line.task],
      });
    }
  }

  // 3-5. Caching, batch, commit act on whatever models are left after steps 1-2.
  apply("caching", { ...plan, cache: true });
  apply("batch", { ...plan, batch: true });
  apply("commit", { ...plan, commit: true });

  const optimisedMonthly = prev;
  const need = requiredTier(line.quality);
  const options: ModelOption[] = eligibleModels(line, models)
    .concat(current.tiers[line.task] <= need ? [] : [current])
    .map((m) => ({
      modelId: m.id,
      monthly: monthlyCost(line, { ...baseline(m), cache: true, batch: true }),
      tier: m.tiers[line.task],
      tradeoff: "",
    }))
    .sort((a, b) => a.monthly - b.monthly)
    .slice(0, 3);
  const currentWithLevers = monthlyCost(line, { ...baseline(current), cache: true, batch: true });
  for (const o of options) {
    if (o.modelId === current.id) o.tradeoff = "Your current model, with caching and batch applied.";
    else {
      const diff = currentWithLevers > 0 ? 1 - o.monthly / currentWithLevers : 0;
      const name = models.find((m) => m.id === o.modelId)?.name ?? o.modelId;
      o.tradeoff =
        `${diff >= 0 ? pct(diff) + " cheaper" : pct(-diff) + " pricier"} than your current model; ` +
        `tier ${o.tier} for ${line.task} (${name}).`;
    }
  }

  const recName = plan.primary.name;
  const parts: string[] = [];
  if (steps.some((s) => s.lever === "downgrade"))
    parts.push(`move from ${current.name} to ${recName}, which still meets your "${line.quality.replace("_", " ")}" bar for ${line.task}`);
  if (steps.some((s) => s.lever === "routing") && plan.small)
    parts.push(`send about ${pct(plan.routeShare)} of easy requests to ${plan.small.name}`);
  if (steps.some((s) => s.lever === "caching")) parts.push("cache the repeated prefix");
  if (steps.some((s) => s.lever === "batch")) parts.push(`batch the ${pct(line.batchableShare)} that can wait`);
  if (steps.some((s) => s.lever === "commit")) parts.push("add the 20% committed-capacity discount");
  const reason = parts.length
    ? parts[0].charAt(0).toUpperCase() + parts.join(", ").slice(1) + "."
    : "Already efficient: no lever saves a meaningful amount on this line.";

  return {
    lineId: line.id,
    label: line.label,
    currentModelId: current.id,
    currentMonthly,
    optimisedMonthly,
    recommendedModelId: plan.primary.id,
    routedModelId: plan.small && steps.some((s) => s.lever === "routing") ? plan.small.id : null,
    routeShare: plan.small && steps.some((s) => s.lever === "routing") ? plan.routeShare : 0,
    steps,
    reason,
    options,
  };
}

export function verdictFor(monthlySavings: number, currentMonthly: number): Verdict {
  if (monthlySavings >= ASSUMPTIONS.HIGH_SAVINGS_USD) return "high";
  if (monthlySavings < ASSUMPTIONS.LOW_SAVINGS_USD || monthlySavings < currentMonthly * 0.05) return "low";
  return "medium";
}

export function analyseWorkload(lines: WorkloadLine[], models: Model[]): WorkloadAnalysis {
  const results = lines.map((l) => analyseLine(l, models));
  const currentMonthly = results.reduce((a, r) => a + r.currentMonthly, 0);
  const optimisedMonthly = results.reduce((a, r) => a + r.optimisedMonthly, 0);
  const byLever: Record<LeverName, number> = { downgrade: 0, routing: 0, caching: 0, batch: 0, commit: 0 };
  for (const r of results) for (const s of r.steps) byLever[s.lever] += s.saving;
  const monthlySavings = currentMonthly - optimisedMonthly;
  return {
    lines: results,
    currentMonthly,
    optimisedMonthly,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    byLever,
    verdict: verdictFor(monthlySavings, currentMonthly),
  };
}
