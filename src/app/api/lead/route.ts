import { NextResponse } from "next/server";
import { Resend } from "resend";
import { leadSchema } from "@/lib/schemas";

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 }); }
  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });

  const recipient = process.env.LEAD_TO_EMAIL;
  if (process.env.RESEND_API_KEY && recipient) {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({ from: process.env.LEAD_FROM_EMAIL ?? "TokenDiet <onboarding@resend.dev>", to: recipient, subject: "New TokenDiet report lead", text: `${parsed.data.email} requested report ${parsed.data.reportId}.` });
  }
  return NextResponse.json({ accepted: true }, { status: 202 });
}
