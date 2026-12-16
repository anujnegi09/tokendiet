import type { CostBreakdown } from "@/lib/engine/pricing";
import type { SavingLever } from "@/lib/engine/levers";
import type { Tier } from "@/lib/data/tiers";

export type Report = { id: string; createdAt: string; modelName: string; modelSource: string; summary: string; cost: CostBreakdown; levers: SavingLever[]; recommendedTier: Tier };
const reports = new Map<string, Report>();
export function saveReport(report: Report) { reports.set(report.id, report); return report; }
export function getReport(id: string) { return reports.get(id); }
