import { describe, expect, it } from "vitest";
import { ASSUMPTIONS, analyseLine, analyseWorkload, cheapestEligible, monthlyCost, verdictFor } from "@/lib/engine";
import { MODELS_FIX as models, line, mk } from "./fixtures";

const plain = { small: null, routeShare: 0, cache: false, batch: false, commit: false };

describe("cost engine", () => {
  it("computes the current monthly cost from per-token prices", () => {
    // (2000*10 + 200*30) / 1e6 = 0.026 per request * 100k = 2600
    expect(monthlyCost(line(), { primary: models[0], ...plain })).toBeCloseTo(2600, 6);
  });

  it("picks the cheapest model that meets the quality tier", () => {
    expect(cheapestEligible(line({ quality: "good_enough" }), models)?.id).toBe("mid");
    expect(cheapestEligible(line({ quality: "frontier" }), models)?.id).toBe("big");
    expect(cheapestEligible(line({ quality: "cheapest" }), models)?.id).toBe("tiny");
  });

  it("never recommends a model below the required tier", () => {
    const r = analyseLine(line({ quality: "frontier" }), models);
    expect(r.recommendedModelId).toBe("big");
    expect(r.routedModelId).toBeNull();
  });

  it("does not double-count: lever savings add up exactly to total savings", () => {
    const r = analyseLine(line(), models);
    const sum = r.steps.reduce((a, s) => a + s.saving, 0);
    expect(sum).toBeCloseTo(r.currentMonthly - r.optimisedMonthly, 6);
    // each step starts from the previous step's result
    let prev = r.currentMonthly;
    for (const s of r.steps) { expect(s.costAfter).toBeCloseTo(prev - s.saving, 6); prev = s.costAfter; }
  });

  it("prices caching on the recommended model, not the one it replaced", () => {
    const l = line({ quality: "good_enough", batchableShare: 0, cachedPrefixShare: 0.8 });
    const r = analyseLine(l, models);
    expect(r.recommendedModelId).toBe("mid");
    const downgrade = r.steps.find((s) => s.lever === "downgrade")!;
    const caching = r.steps.find((s) => s.lever === "caching")!;
    // cached tokens on "mid" (3/M) save less than they would have on "big" (10/M)
    const savedOnBig = monthlyCost(l, { primary: models[0], ...plain }) - monthlyCost(l, { primary: models[0], ...plain, cache: true });
    expect(caching.saving).toBeLessThan(savedOnBig);
    expect(downgrade.costAfter).toBeGreaterThan(caching.costAfter);
  });

  it("skips caching when the repeated prefix is below the provider minimum", () => {
    const small = line({ inputTokens: 1000, cachedPrefixShare: 0.5, quality: "frontier", batchableShare: 0 });
    expect(analyseLine(small, models).steps.some((s) => s.lever === "caching")).toBe(false);
  });

  it("skips caching on models with no cache discount", () => {
    const noCache = [mk("nc", "flagship", 5, 15, 1, { cacheReadMult: 1 })];
    const r = analyseLine(line({ modelId: "nc", quality: "frontier", batchableShare: 0 }), noCache);
    expect(r.steps.some((s) => s.lever === "caching")).toBe(false);
  });

  it("applies the batch discount only to the batchable share", () => {
    const l = line({ quality: "frontier", cachedPrefixShare: 0, batchableShare: 0.5 });
    const base = monthlyCost(l, { primary: models[0], ...plain });
    const batched = monthlyCost(l, { primary: models[0], ...plain, batch: true });
    expect(batched).toBeCloseTo(base * (1 - 0.5 * 0.5), 6);
  });

  it("applies the flat 20% commit discount last, on what remains", () => {
    const r = analyseLine(line({ quality: "frontier" }), models);
    const commit = r.steps[r.steps.length - 1];
    expect(commit.lever).toBe("commit");
    expect(commit.saving).toBeCloseTo((commit.costAfter / (1 - ASSUMPTIONS.COMMIT_DISCOUNT)) * ASSUMPTIONS.COMMIT_DISCOUNT, 6);
  });

  it("reports honestly when there is little to save", () => {
    const l = line({ modelId: "tiny", cachedPrefixShare: 0, batchableShare: 0, requestsPerMonth: 100 });
    const a = analyseWorkload([l], models);
    expect(a.monthlySavings).toBeLessThan(ASSUMPTIONS.LOW_SAVINGS_USD);
    expect(a.verdict).toBe("low");
    expect(a.lines[0].steps.some((s) => s.lever === "downgrade")).toBe(false);
  });

  it("classifies savings into high / medium / low", () => {
    expect(verdictFor(5000, 10000)).toBe("high");
    expect(verdictFor(200, 1000)).toBe("medium");
    expect(verdictFor(20, 30)).toBe("low");
    expect(verdictFor(60, 5000)).toBe("low");
  });

  it("returns at most three options and marks the current model", () => {
    const r = analyseLine(line({ quality: "cheapest" }), models);
    expect(r.options.length).toBeLessThanOrEqual(3);
    expect(r.options.some((o) => o.modelId === "big" && o.tradeoff.includes("current"))).toBe(true);
  });
});
