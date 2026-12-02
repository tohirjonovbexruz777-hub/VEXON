import { useLocale } from "@/lib/locale";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Logo } from "@/components/site";
import { subjects } from "@/data/content";
import { updateUser, useStore, type Role } from "@/lib/store";

export const Route = createFileRoute("/onboarding")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Profilni sozlash — VEXON" }, { name: "description", content: "Maqsad va qiziqishlaringizni tanlang." },
    { property: "og:title", content: "Profilni sozlash — VEXON" }, { property: "og:description", content: "Qisqa onboarding." },
  ] }),
  component: Onboarding,
});

function Onboarding() {
 const { t: tr, dateLocale } = useLocale();
  const navigate = useNavigate();
  const user = useStore((s) => s.user);
  const [step, setStep] = useState(0);
  const [d, setD] = useState({ role: (user?.role ?? "student") as Role, grade: "8-sinf", interests: [] as string[], goal: "Bilimlarni mustahkamlash", weekly: 4 });
  const steps = ["Foydalanuvchi turi", "Sinf yoki bosqich", "Qiziqtirgan fanlar", "O‘quv maqsadi", "Haftalik reja"];
  const pill = (active: boolean) => `rounded-xl border px-4 py-3 text-sm font-semibold transition ${active ? "border-primary bg-primary/15" : "bg-background hover:border-cyan/40"}`;
  const finish = () => { updateUser({ ...d, onboarded: true }); navigate({ to: d.role === "teacher" ? "/app/oqituvchi" : d.role === "parent" ? "/app/ota-ona" : "/app" }); };
  return (
    <main id="main" className="min-h-screen bg-hero px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Logo />
        {tr(!user && <p className="mt-8 panel p-4 text-sm">{tr("Avval ")}<a className="text-cyan underline" href="/royxat">{tr("ro‘yxatdan o‘ting")}</a>.</p>)}
        <div className="mt-10 flex gap-2" aria-hidden>{tr(steps.map((_, i) => <div key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-brand" : "bg-elevated"}`} />))}</div>
        <p className="mt-4 text-sm text-muted-foreground">{tr("Qadam ")}{tr(step + 1)}/5</p>
        <div key={step} className="panel mt-4 animate-rise p-8">
          <h1 className="text-2xl font-bold">{tr(steps[step])}</h1>
          <div className="mt-6 flex flex-wrap gap-2">
            {tr(step === 0 && (["student", "teacher", "parent"] as Role[]).map((r) => <button key={r} className={pill(d.role === r)} aria-pressed={d.role === r} onClick={() => setD({ ...d, role: r })}>{tr({ student: "O‘quvchi", teacher: "O‘qituvchi", parent: "Ota-ona", admin: "" }[r])}</button>))}
            {tr(step === 1 && ["1-sinf", "2-sinf", "3-sinf", "4-sinf", "5-sinf", "6-sinf", "7-sinf", "8-sinf", "9-sinf", "10-sinf", "11-sinf", "Talaba", "Abituriyent"].map((g) => <button key={g} className={pill(d.grade === g)} aria-pressed={d.grade === g} onClick={() => setD({ ...d, grade: g })}>{tr(g)}</button>))}
            {tr(step === 2 && subjects.map((s) => { const on = d.interests.includes(s.id); return <button key={s.id} className={pill(on)} aria-pressed={on} onClick={() => setD({ ...d, interests: on ? d.interests.filter((x) => x !== s.id) : [...d.interests, s.id] })}>{tr(s.icon)} {tr(s.name)}</button>; }))}
            {tr(step === 3 && ["Bilimlarni mustahkamlash", "DTMga tayyorlanish", "Olimpiadaga tayyorlanish", "IT kasbini o‘rganish", "Ingliz tilini o‘rganish"].map((g) => <button key={g} className={pill(d.goal === g)} aria-pressed={d.goal === g} onClick={() => setD({ ...d, goal: g })}>{tr(g)}</button>))}
            {tr(step === 4 && (
              <label className="w-full"><span className="text-sm text-muted-foreground">{tr("Haftasiga necha kun o‘qiysiz: ")}<b className="text-foreground">{tr(d.weekly)}</b></span>
                <input type="range" min={1} max={7} value={d.weekly} onChange={(e) => setD({ ...d, weekly: Number(e.target.value) })} className="mt-3 w-full accent-[var(--primary)]" /></label>
            ))}
          </div>
          <div className="mt-8 flex justify-between">
            <button className="btn btn-ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>{tr("Orqaga")}</button>
            {tr(step < 4 ? <button className="btn btn-primary" onClick={() => setStep(step + 1)}>{tr("Davom etish")}</button> : <button className="btn btn-primary" disabled={!user} onClick={finish}>{tr("Boshlash 🚀")}</button>)}
          </div>
        </div>
      </div>
    </main>
  );
}
