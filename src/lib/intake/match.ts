import type { IntakeResult } from "./schema";
import type { Model, WorkloadLine } from "../types";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

const PROVIDER_KEYS: Record<string, string> = {
  openai: "OpenAI", anthropic: "Anthropic", claude: "Anthropic", google: "Google",
  gemini: "Google", mistral: "Mistral", deepseek: "DeepSeek", groq: "Groq (open-weight)",
  llama: "Groq (open-weight)", meta: "Groq (open-weight)",
};

/** Deterministic fuzzy match from free text to a model id. Returns null when unsure. */
export function matchModel(provider: string | null, model: string | null, models: Model[]): string | null {
  const m = norm(model ?? "");
  if (m) {
    const exact = models.find((x) => norm(x.name) === m || norm(x.id) === m);
    if (exact) return exact.id;
    const contains = models
      .filter((x) => m.includes(norm(x.name)) || norm(x.name).includes(m))
      .sort((a, b) => norm(b.name).length - norm(a.name).length)[0];
    if (contains) return contains.id;
    if (/^gpt4(o|turbo|0613)?$/.test(m) || m.startsWith("gpt41")) return models.find((x) => x.id === "openai-gpt-4-1")?.id ?? null;
    if (m.includes("opus")) return models.find((x) => x.id === "anthropic-opus-5-5")?.id ?? null;
    if (m.includes("sonnet")) return models.find((x) => x.id === "anthropic-sonnet-5-5")?.id ?? null;
    if (m.includes("haiku")) return models.find((x) => x.id === "anthropic-haiku-4-5")?.id ?? null;
  }
  return null;
}

export function toWorkloadLines(intake: IntakeResult, models: Model[], fallbackModelId: string): WorkloadLine[] {
  return intake.lines.map((l, i) => {
    const matched = matchModel(l.provider, l.model, models);
    const inferred = new Set(l.inferredFields);
    if (!matched) inferred.add("modelId");
    return {
      id: `ai-${Date.now().toString(36)}-${i}`,
      label: l.label,
      modelId: matched ?? fallbackModelId,
      requestsPerMonth: l.requestsPerMonth,
      inputTokens: l.inputTokens,
      outputTokens: l.outputTokens,
      task: l.task,
      quality: l.quality,
      cachedPrefixShare: l.cachedPrefixShare,
      batchableShare: l.batchableShare,
      inferred: Array.from(inferred),
    };
  });
}

export { PROVIDER_KEYS };
