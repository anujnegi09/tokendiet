import { NextResponse } from "next/server";
import { getModel } from "@/lib/data/models";
import { tiers } from "@/lib/data/tiers";
import { getSavingLevers } from "@/lib/engine/levers";
import { calculateCost } from "@/lib/engine/pricing";
import { recommendTier } from "@/lib/engine/tiers";
import { checkRateLimit } from "@/lib/ratelimit";
import { reportInputSchema } from "@/lib/schemas";
import { saveReport } from "@/lib/report-store";

export async function POST(request: Request) {
  const identifier = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "anonymous";
  const rate = await checkRateLimit(identifier);
  if (!rate.success) return NextResponse.json({ error: "Too many requests. Try again shortly." }, { status: 429 });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 }); }
  const parsed = reportInputSchema.safeParse(body);
  const model = parsed.success ? getModel(parsed.data.modelId) : undefined;
  if (!parsed.success || !model) return NextResponse.json({ error: "Report input is invalid." }, { status: 400 });

  const cost = calculateCost(model, parsed.data);
  const report = saveReport({ id: crypto.randomUUID(), createdAt: new Date().toISOString(), modelName: model.name, modelSource: model.source, summary: parsed.data.intakeSummary ?? "This report estimates your recurring token cost and highlights the easiest savings first.", cost, levers: getSavingLevers(cost), recommendedTier: recommendTier(cost.monthlyCost, tiers) });
  return NextResponse.json({ id: report.id }, { status: 201 });
}

