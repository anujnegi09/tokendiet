export type ModelPricing = {
  id: string;
  name: string;
  provider: string;
  inputPerMillion: number;
  outputPerMillion: number;
  source: string;
};

export const models = [
  { id: "gpt-4o-mini", name: "GPT-4o mini", provider: "OpenAI", inputPerMillion: 0.15, outputPerMillion: 0.6, source: "https://openai.com/api/pricing/" },
  { id: "claude-3-5-haiku", name: "Claude 3.5 Haiku", provider: "Anthropic", inputPerMillion: 0.8, outputPerMillion: 4, source: "https://www.anthropic.com/pricing#api" },
  { id: "gemini-2-0-flash", name: "Gemini 2.0 Flash", provider: "Google", inputPerMillion: 0.1, outputPerMillion: 0.4, source: "https://ai.google.dev/gemini-api/docs/pricing" },
] satisfies readonly ModelPricing[];

export function getModel(id: string): ModelPricing | undefined {
  return models.find((model) => model.id === id);
}
