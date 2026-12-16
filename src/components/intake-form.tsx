"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { models } from "@/lib/data/models";

export function IntakeForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setMessage("");
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    try {
      const intake = await fetch("/api/intake", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const intakeResult = await intake.json() as { summary?: string; error?: string };
      if (!intake.ok) throw new Error(intakeResult.error ?? "Unable to analyze your usage.");
      const report = await fetch("/api/report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, intakeSummary: intakeResult.summary }) });
      const reportResult = await report.json() as { id?: string; error?: string };
      if (!report.ok || !reportResult.id) throw new Error(reportResult.error ?? "Unable to create your report.");
      router.push(`/r/${reportResult.id}`);
    } catch (error) { setMessage(error instanceof Error ? error.message : "Something went wrong."); }
    finally { setPending(false); }
  }

  return <form onSubmit={submit} className="grid gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/40">
    <label className="grid gap-2 text-sm font-semibold">What are you using AI for?<textarea name="prompt" required minLength={10} rows={4} placeholder="Describe your most common AI workflow..." className="rounded-2xl border border-slate-200 p-3 font-normal outline-none focus:border-indigo-500" /></label>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="grid gap-2 text-sm font-semibold">Model<select name="modelId" className="rounded-xl border border-slate-200 p-3 font-normal">{models.map((model) => <option value={model.id} key={model.id}>{model.name}</option>)}</select></label>
      <label className="grid gap-2 text-sm font-semibold">Calls per month<input name="callsPerMonth" type="number" min="1" defaultValue="1000" className="rounded-xl border border-slate-200 p-3 font-normal" /></label>
      <label className="grid gap-2 text-sm font-semibold">Input tokens per call<input name="inputTokensPerCall" type="number" min="1" defaultValue="1200" className="rounded-xl border border-slate-200 p-3 font-normal" /></label>
      <label className="grid gap-2 text-sm font-semibold">Output tokens per call<input name="outputTokensPerCall" type="number" min="1" defaultValue="400" className="rounded-xl border border-slate-200 p-3 font-normal" /></label>
    </div>
    {message ? <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{message}</p> : null}
    <button disabled={pending} className="rounded-full bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-60">{pending ? "Analyzing..." : "Analyze my token spend"}</button>
  </form>;
}
