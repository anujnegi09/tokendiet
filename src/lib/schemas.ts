import { z } from "zod";

export const intakeSchema = z.object({
  prompt: z.string().trim().min(10).max(12_000),
  modelId: z.string().trim().min(1),
  callsPerMonth: z.coerce.number().int().min(1).max(10_000_000),
  inputTokensPerCall: z.coerce.number().int().min(1).max(1_000_000),
  outputTokensPerCall: z.coerce.number().int().min(1).max(1_000_000),
});

export const reportInputSchema = intakeSchema.extend({ intakeSummary: z.string().trim().max(2_000).optional() });
export const leadSchema = z.object({ email: z.string().trim().email().max(320), reportId: z.string().trim().min(1).max(120) });
export type IntakeInput = z.infer<typeof intakeSchema>;
export type ReportInput = z.infer<typeof reportInputSchema>;
