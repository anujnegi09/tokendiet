export type Tier = { id: string; name: string; monthlyPrice: number; description: string; features: readonly string[] };

export const tiers = [
  { id: "free", name: "Free", monthlyPrice: 0, description: "A clear starting point for occasional AI usage.", features: ["Monthly cost estimate", "Top saving levers", "Shareable report"] },
  { id: "pro", name: "Pro", monthlyPrice: 12, description: "Track recurring usage and keep your team on budget.", features: ["Saved reports", "Budget alerts", "Model comparisons"] },
] satisfies readonly Tier[];
