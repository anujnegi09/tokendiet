import { NextResponse } from "next/server";
import { getModel } from "@/lib/data/models";
import { intakeSchema } from "@/lib/schemas";
import { checkRateLimit } from "@/lib/ratelimit";

export async function POST(request: Request) {
  const identifier = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";
  const rate = await checkRateLimit(identifier);
  if (!rate.success) return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 }); }
  const parsed = intakeSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Please provide a valid AI workflow and usage estimate." }, { status: 400 });
  if (!getModel(parsed.data.modelId)) return NextResponse.json({ error: "That model is not supported yet." }, { status: 400 });

  const fallback = "Your biggest opportunities are reducing repeated context, setting an output ceiling, and routing simple tasks to a smaller model.";
  const apiKey = process.env.LLM_API_KEY ?? process.env.OPENAI_API_KEY;
  if (!apiKey) return NextResponse.json({ summary: fallback, source: "heuristic" });

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL ?? "gpt-4o-mini", temperature: 0.2, max_tokens: 180, messages: [{ role: "system", content: "Summarize the user's AI workflow in one sentence and name one likely token waste pattern. Be practical and concise." }, { role: "user", content: parsed.data.prompt }] }),
    });
    if (!response.ok) return NextResponse.json({ summary: fallback, source: "heuristic" });
    const result = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
    return NextResponse.json({ summary: result.choices?.[0]?.message?.content?.trim() || fallback, source: "llm" });
  } catch {
    return NextResponse.json({ summary: fallback, source: "heuristic" });
  }
}
