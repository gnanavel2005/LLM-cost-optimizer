import { describe, expect, it } from "vitest";
import { MODELS } from "@/data/models";

describe("pricing data integrity", () => {
  it("covers at least six providers with flagship, mid and small models", () => {
    const providers = new Set(MODELS.map((m) => m.provider));
    expect(providers.size).toBeGreaterThanOrEqual(6);
    for (const p of providers) {
      const sizes = new Set(MODELS.filter((m) => m.provider === p).map((m) => m.size));
      expect(["flagship", "mid", "small"].every((s) => sizes.has(s as never))).toBe(true);
    }
  });

  it("gives every model a positive price, an official https source and a check date", () => {
    for (const m of MODELS) {
      expect(m.inputPer1M).toBeGreaterThan(0);
      expect(m.outputPer1M).toBeGreaterThan(0);
      expect(m.pricingUrl.startsWith("https://")).toBe(true);
      expect(m.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(m.cacheReadMult).toBeGreaterThan(0);
      expect(m.cacheReadMult).toBeLessThanOrEqual(1);
    }
  });

  it("has unique model ids", () => {
    expect(new Set(MODELS.map((m) => m.id)).size).toBe(MODELS.length);
  });
});
