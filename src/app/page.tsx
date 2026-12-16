import { IntakeForm } from "@/components/intake-form";

export default function Home() {
  return <main className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1fr_0.85fr]">
    <section><p className="mb-4 font-semibold uppercase tracking-[0.2em] text-indigo-600">TokenDiet</p><h1 className="max-w-3xl text-5xl font-black tracking-tight text-slate-950 sm:text-7xl">Cut the waste from every AI request.</h1><p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Tell us how you use AI and get a practical cost report with the highest-impact ways to reduce your token spend.</p></section>
    <IntakeForm />
  </main>;
}
