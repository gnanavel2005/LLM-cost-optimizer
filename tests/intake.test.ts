import { describe, expect, it } from "vitest";
import { IntakeSchema } from "@/lib/intake/schema";
import { extractJson, parseIntakeReply } from "@/lib/intake/prompt";
import { matchModel, toWorkloadLines } from "@/lib/intake/match";
import { WorkloadLinesSchema } from "@/lib/schemas";
import { MODELS } from "@/data/models";

const good = {
  lines: [{
    label: "support bot", provider: "openai", model: "gpt-4", requestsPerMonth: 40000,
    inputTokens: 2000, outputTokens: 300, task: "chat", quality: "good_enough",
    cachedPrefixShare: 0.6, batchableShare: 0, inferredFields: ["inputTokens", "outputTokens"],
  }],
};

describe("intake validation", () => {
  it("accepts valid model output", () => {
    expect(IntakeSchema.safeParse(good).success).toBe(true);
  });

  it("rejects bad enums, negative numbers and shares above 1", () => {
    const bad = structuredClone(good) as { lines: Record<string, unknown>[] };
    bad.lines[0].task = "poetry";
    bad.lines[0].cachedPrefixShare = 1.7;
    bad.lines[0].inputTokens = -5;
    expect(IntakeSchema.safeParse(bad).success).toBe(false);
  });

  it("rejects an empty or oversized lines array", () => {
    expect(IntakeSchema.safeParse({ lines: [] }).success).toBe(false);
    expect(IntakeSchema.safeParse({ lines: Array(7).fill(good.lines[0]) }).success).toBe(false);
  });

  it("extracts JSON wrapped in code fences and chatter", () => {
    const raw = "Sure! Here you go:\n```json\n" + JSON.stringify(good) + "\n```\nHope that helps.";
    expect(parseIntakeReply(raw).ok).toBe(true);
    expect(extractJson(raw)).toHaveProperty("lines");
  });

  it("returns a failure, not an exception, for non-JSON or wrong-shape replies", () => {
    expect(parseIntakeReply("I cannot help with that").ok).toBe(false);
    expect(parseIntakeReply('{"lines":[{"label":"x"}]}').ok).toBe(false);
    expect(parseIntakeReply("{ broken json").ok).toBe(false);
  });

  it("maps free-text model names to catalog ids and flags unknown ones as inferred", () => {
    expect(matchModel("openai", "GPT-4", MODELS)).toBe("openai-gpt-4-1");
    expect(matchModel("anthropic", "Claude Sonnet", MODELS)).toBe("anthropic-sonnet-5-5");
    expect(matchModel(null, "some-unknown-model", MODELS)).toBeNull();
    const parsed = parseIntakeReply(JSON.stringify({ lines: [{ ...good.lines[0], model: "mystery" }] }));
    if (!parsed.ok) throw new Error("setup failed");
    const lines = toWorkloadLines(parsed.data, MODELS, "openai-gpt-5-4");
    expect(lines[0].inferred).toContain("modelId");
    expect(lines[0].modelId).toBe("openai-gpt-5-4");
  });

  it("validates the shared-report payload before it is stored", () => {
    const ok = { id: "a", label: "", modelId: "m", requestsPerMonth: 1, inputTokens: 1, outputTokens: 1, task: "chat", quality: "frontier", cachedPrefixShare: 0, batchableShare: 0 };
    expect(WorkloadLinesSchema.safeParse([ok]).success).toBe(true);
    expect(WorkloadLinesSchema.safeParse([{ ...ok, requestsPerMonth: 1e12 }]).success).toBe(false);
    expect(WorkloadLinesSchema.safeParse([]).success).toBe(false);
  });
});
