import { z } from "zod";
import { QUALITIES, TASKS } from "./types";

export const WorkloadLineSchema = z.object({
  id: z.string().min(1).max(64),
  label: z.string().max(120),
  modelId: z.string().min(1).max(100),
  requestsPerMonth: z.number().int().min(0).max(10_000_000_000),
  inputTokens: z.number().int().min(0).max(2_000_000),
  outputTokens: z.number().int().min(0).max(200_000),
  task: z.enum(TASKS),
  quality: z.enum(QUALITIES),
  cachedPrefixShare: z.number().min(0).max(1),
  batchableShare: z.number().min(0).max(1),
  inferred: z.array(z.string().max(40)).max(12).optional(),
});

export const WorkloadLinesSchema = z.array(WorkloadLineSchema).min(1).max(10);

export const LeadSchema = z.object({
  email: z.string().email().max(200),
  company: z.string().max(120).optional(),
  role: z.string().max(120).optional(),
  spendBand: z.enum(["<1k", "1k-10k", "10k-50k", "50k+"]).optional(),
  reportId: z.string().min(6).max(32).optional(),
  lines: WorkloadLinesSchema.optional(),
  /** honeypot: real users never fill this */
  website: z.string().max(0).optional(),
  priceAlerts: z.boolean().optional(),
});
