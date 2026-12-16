import type { Tier } from "../data/tiers";

export function recommendTier(monthlyCost: number, availableTiers: readonly Tier[]): Tier {
  if (monthlyCost >= 100) return availableTiers.find((tier) => tier.id === "pro") ?? availableTiers[0];
  return availableTiers.find((tier) => tier.id === "free") ?? availableTiers[0];
}
