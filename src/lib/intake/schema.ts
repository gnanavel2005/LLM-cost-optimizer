import { z } from "zod";
import { QUALITIES, TASKS } from "../types";

export const IntakeLineSchema = z.object({
  label: z.string().min(1).max(120),
  provider: z.string().max(60).nullable(),
  model: z.string().max(80).nullable(),
  requestsPerMonth: z.number().int().positive().max(10_000_000_000),
  inputTokens: z.number().int().positive().max(2_000_000),
  outputTokens: z.number().int().positive().max(200_000),
  task: z.enum(TASKS),
  quality: z.enum(QUALITIES),
  cachedPrefixShare: z.number().min(0).max(1),
  batchableShare: z.number().min(0).max(1),
  /** names of fields the model guessed instead of reading from the text */
  inferredFields: z.array(z.string().max(40)).max(12),
});

export const IntakeSchema = z.object({
  lines: z.array(IntakeLineSchema).min(1).max(6),
});

export type IntakeResult = z.infer<typeof IntakeSchema>;
