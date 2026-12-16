import type { ModelPricing } from "../data/models";

export type UsageInput = { callsPerMonth: number; inputTokensPerCall: number; outputTokensPerCall: number };
export type CostBreakdown = { inputTokens: number; outputTokens: number; inputCost: number; outputCost: number; monthlyCost: number; annualCost: number };

export function calculateCost(model: ModelPricing, usage: UsageInput): CostBreakdown {
  const inputTokens = usage.callsPerMonth * usage.inputTokensPerCall;
  const outputTokens = usage.callsPerMonth * usage.outputTokensPerCall;
  const inputCost = (inputTokens / 1_000_000) * model.inputPerMillion;
  const outputCost = (outputTokens / 1_000_000) * model.outputPerMillion;
  const monthlyCost = inputCost + outputCost;
  return { inputTokens, outputTokens, inputCost, outputCost, monthlyCost, annualCost: monthlyCost * 12 };
}

export function percentSaved(current: number, optimized: number): number {
  if (current <= 0) return 0;
  return Math.max(0, ((current - optimized) / current) * 100);
}
