import type { CostBreakdown } from "./pricing";

export type SavingLever = { id: string; title: string; description: string; estimatedMonthlySaving: number; effort: "low" | "medium" | "high" };

export function getSavingLevers(cost: CostBreakdown): SavingLever[] {
  return [
    { id: "trim-context", title: "Trim repeated context", description: "Cache stable instructions and remove duplicated prompt context.", estimatedMonthlySaving: cost.inputCost * 0.2, effort: "low" },
    { id: "cap-output", title: "Set an output ceiling", description: "Use structured output and tighter max-token limits for routine requests.", estimatedMonthlySaving: cost.outputCost * 0.15, effort: "low" },
    { id: "route-simple", title: "Route simple tasks to a smaller model", description: "Reserve expensive models for tasks that need their reasoning depth.", estimatedMonthlySaving: cost.monthlyCost * 0.25, effort: "medium" },
  ];
}
