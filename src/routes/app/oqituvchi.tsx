import { useLocale } from "@/lib/locale";
import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Trash2, ClipboardList, CalendarDays, BookOpen, Play, Save, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WorkspaceHeading } from "@/components/WorkspaceHeading";
import { QuizRunner } from "@/components/QuizRunner";
import { useStore, setState, type TQuiz } from "@/lib/store";
import { quizError } from "@/lib/teacher";

export const Route = createFileRoute("/app/oqituvchi")({ head: () => pageHead('O‘qituvchi studiyasi', 'VEXON — O‘qituvchi studiyasi. Shaxsiy o‘quv kabineti.'), component: Page });

function Page() {
 const { t: tr, dateLocale } = useLocale();
  const s = useStore((s) => s);
  const [tab, setTab] = useState<"quizzes" | "assignments" | "plans">("quizzes");
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [level, setLevel] = useState(1);
  const [qs, setQs] = useState<TQuiz["questions"]>([{ q: "", options: ["", "", "", ""], answer: 0 }]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [preview, setPreview] = useState<TQuiz | null>(null);
  const [due, setDue] = useState("");
  const [quizId, setQuizId] = useState("");
  const [objective, setObjective] = useState("");
  const [steps, setSteps] = useState("");
  function save(e: React.FormEvent) {
    e.preventDefault(); setError("");
    if (tab === "quizzes") {
      const err = quizError(title, qs); if (err) { setError(err); return; }
      setState((s) => ({ ...s, tquizzes: [...s.tquizzes, { id: crypto.randomUUID(), title: title.trim(), level, questions: qs }] }));
    } else if (tab === "assignments") {
      if (!title.trim() || !due) { setError("Topshiriq nomi va muddatini kiriting."); return; }
      setState((s) => ({ ...s, assignments: [...s.assignments, { id: crypto.randomUUID(), title: title.trim(), due, completed: 0, ...(quizId ? { quizId } : {}) }] }));
    } else {
      if (!title.trim() || !objective.trim() || !steps.trim()) { setError("Dars nomi, maqsadi va bosqichlarini kiriting."); return; }
      setState((s) => ({ ...s, plans: [...s.plans, { id: crypto.randomUUID(), title: title.trim(), objective: objective.trim(), steps: steps.split("\n").map((v) => v.trim()).filter(Boolean) }] }));
    }
    setEditing(false); setTitle(""); setQs([{ q: "", options: ["", "", "", ""], answer: 0 }]); setObjective(""); setSteps(""); setStatus("Saqlandi. Ma’lumotlar faqat shu qurilmada.");
  }
  const tabs = [{ id: "quizzes", label: "Testlar", icon: ClipboardList }, { id: "assignments", label: "Topshiriqlar", icon: CalendarDays }, { id: "plans", label: "Dars rejalari", icon: BookOpen }] as const;
  if (preview) return <div><Button variant="outline" className="mb-5" onClick={() => setPreview(null)}>{tr("← Studiyaga qaytish")}</Button><h1 className="mb-5 text-2xl font-bold">{tr(preview.title)}</h1><QuizRunner source={`teacher:${preview.id}`} mode="exam" questions={preview.questions.map((q, i) => ({ ...q, id: `${preview.id}-${i}`, type: "mc" as const, topic: "teacher-custom", level: preview.level === 3 ? 3 : preview.level === 2 ? 2 : 1, why: `To‘g‘ri javob: ${q.options[q.answer] ?? "—"}` }))} /></div>;
  return <div>
    <WorkspaceHeading title={tr("O‘qituvchi studiyasi")} subtitle={tr("Yangi dars. Yangi imkoniyat. O‘quvchilaringiz uchun mazmunli mashqlar tayyorlang.")} />
    <div className="mb-8 grid grid-cols-3 divide-x divide-border border-y border-border py-5">{tr([[s.tquizzes.length, "Tayyor testlar"], [s.assignments.length, "Topshiriqlar"], [s.plans.length, "Dars rejalari"]].map(([n, label]) => <div key={label} className="px-3 md:px-6"><p className="text-2xl font-bold text-cyan">{tr(n)}</p><p className="mt-1 text-xs text-muted-foreground">{tr(label)}</p></div>))}</div>
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div className="flex flex-wrap gap-1" role="tablist" aria-label={tr("Studiya bo‘limlari")}>{tr(tabs.map(({ id, label, icon: Icon }) => <Button key={id} role="tab" aria-selected={tab === id} variant={tab === id ? "secondary" : "ghost"} onClick={() => { setTab(id); setEditing(false); setError(""); setTitle(""); }}><Icon />{tr(label)}</Button>))}</div>
      <Button onClick={() => { setEditing(!editing); setError(""); }}><Plus />{tr(tab === "quizzes" ? "Test yaratish" : tab === "assignments" ? "Topshiriq qo‘shish" : "Reja yaratish")}</Button>
    </div>
    {tr(status && <p role="status" className="mb-5 text-sm text-success">{tr(status)}</p>)}
    {tr(editing && <form onSubmit={save} className="mb-8 space-y-5 rounded-lg border border-border bg-surface p-5 md:p-6">
      <div className="flex justify-between"><h2 className="font-sans text-lg font-bold">{tr(tab === "quizzes" ? "Yangi test" : tab === "assignments" ? "Yangi topshiriq" : "Yangi dars rejasi")}</h2><Button type="button" variant="ghost" size="icon" aria-label={tr("Bekor qilish")} onClick={() => setEditing(false)}><X /></Button></div>
      <label className="block text-sm font-semibold">{tr("Nomi")}<input className="field mt-2" value={title} onChange={(e) => setTitle(e.target.value)} /></label>
      {tr(tab === "quizzes" && <><label className="block text-sm font-semibold">{tr("Qiyinlik")}<select className="field mt-2" value={level} onChange={(e) => setLevel(Number(e.target.value))}><option value={1}>{tr("Oson")}</option><option value={2}>{tr("O‘rta")}</option><option value={3}>{tr("Qiyin")}</option></select></label>
        {tr(qs.map((q, i) => <fieldset key={i} className="border-t border-border pt-4"><legend className="px-2 text-sm font-bold">{tr("Savol ")}{tr(i + 1)}</legend><div className="flex items-center gap-2"><input aria-label={tr(`Savol ${i + 1}`)} className="field" value={q.q} onChange={(e) => setQs(qs.map((q, k) => k === i ? { ...q, q: e.target.value } : q))} /><Button type="button" variant="ghost" size="icon" aria-label={tr(`Savol ${i + 1}ni o‘chirish`)} disabled={qs.length === 1} onClick={() => setQs(qs.filter((_, k) => k !== i))}><Trash2 /></Button></div><div className="mt-3 grid gap-3 sm:grid-cols-2">{tr(q.options.map((o, j) => <label key={j} className="flex items-center gap-2"><input type="radio" name={`correct-${i}`} aria-label={tr(`Savol ${i + 1}: ${j + 1}-variant to‘g‘ri`)} checked={q.answer === j} onChange={() => setQs(qs.map((q, k) => k === i ? { ...q, answer: j } : q))} /><input className="field" aria-label={tr(`Savol ${i + 1}: variant ${j + 1}`)} value={o} placeholder={tr(`${j + 1}-variant`)} onChange={(e) => setQs(qs.map((q, k) => k === i ? { ...q, options: q.options.map((o, n) => n === j ? e.target.value : o) } : q))} /></label>))}</div></fieldset>))}
        <Button type="button" variant="outline" onClick={() => setQs([...qs, { q: "", options: ["", "", "", ""], answer: 0 }])}><Plus />{tr("Savol qo‘shish")}</Button></>)}
      {tr(tab === "assignments" && <div className="grid gap-4 sm:grid-cols-2"><label className="text-sm font-semibold">{tr("Muddat")}<input type="date" className="field mt-2" value={due} onChange={(e) => setDue(e.target.value)} /></label><label className="text-sm font-semibold">{tr("Test")}<select className="field mt-2" value={quizId} onChange={(e) => setQuizId(e.target.value)}><option value="">{tr("Testsiz topshiriq")}</option>{tr(s.tquizzes.map((q) => <option key={q.id} value={q.id}>{tr(q.title)}</option>))}</select></label></div>)}
      {tr(tab === "plans" && <><label className="block text-sm font-semibold">{tr("Dars maqsadi")}<input className="field mt-2" value={objective} onChange={(e) => setObjective(e.target.value)} /></label><label className="block text-sm font-semibold">{tr("Bosqichlar")}<textarea className="field mt-2 min-h-28" placeholder={tr("Har bir bosqichni alohida qatorda yozing")} value={steps} onChange={(e) => setSteps(e.target.value)} /></label></>)}
      {tr(error && <p role="alert" className="text-sm text-destructive">{tr(error)}</p>)}<Button type="submit"><Save />{tr("Saqlash")}</Button>
    </form>)}
    <div role="tabpanel" className="space-y-3">
      {tr(tab === "quizzes" && (s.tquizzes.length ? s.tquizzes.map((q) => <article key={q.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-surface p-5"><div><h2 className="font-sans font-bold">{tr(q.title)}</h2><p className="mt-1 text-sm text-muted-foreground">{tr(q.questions.length)}{tr(" ta savol · ")}{tr(q.level === 1 ? "Oson" : q.level === 2 ? "O‘rta" : "Qiyin")}</p></div><div className="flex gap-2"><Button variant="outline" onClick={() => setPreview(q)}><Play />{tr("Sinab ko‘rish")}</Button><Button variant="ghost" size="icon" aria-label={tr(`${q.title}ni o‘chirish`)} onClick={() => { if (window.confirm("Test o‘chirilsinmi?")) setState((s) => ({ ...s, tquizzes: s.tquizzes.filter((x) => x.id !== q.id), assignments: s.assignments.map((a) => { if (a.quizId !== q.id) return a; const { quizId, ...rest } = a; return rest; }) })); }}><Trash2 /></Button></div></article>) : <EmptyState title={tr("Birinchi testingizni yarating")} text="Darsingizga mos savollar uchun yangi sahifa." />))}
      {tr(tab === "assignments" && (s.assignments.length ? s.assignments.map((a) => <article key={a.id} className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-5"><div><h2 className="font-sans font-bold">{tr(a.title)}</h2><p className="mt-1 text-sm text-muted-foreground">{tr("Muddat: ")}{tr(a.due)} · {tr(a.completed)}{tr(" ta bajarilgan ")}{tr(a.quizId ? `· ${s.tquizzes.find((q) => q.id === a.quizId)?.title ?? "Test"}` : "")}</p></div><Button variant="ghost" size="icon" aria-label={tr(`${a.title}ni o‘chirish`)} onClick={() => { if (window.confirm("Topshiriq o‘chirilsinmi?")) setState((s) => ({ ...s, assignments: s.assignments.filter((x) => x.id !== a.id) })); }}><Trash2 /></Button></article>) : <EmptyState title={tr("Hozircha topshiriq yo‘q")} text="Navbatdagi dars uchun topshiriq tayyorlang." />))}
      {tr(tab === "plans" && (s.plans.length ? s.plans.map((p) => <article key={p.id} className="rounded-lg border border-border bg-surface p-5"><div className="flex items-center justify-between"><h2 className="font-sans font-bold">{tr(p.title)}</h2><Button variant="ghost" size="icon" aria-label={tr(`${p.title}ni o‘chirish`)} onClick={() => { if (window.confirm("Reja o‘chirilsinmi?")) setState((s) => ({ ...s, plans: s.plans.filter((x) => x.id !== p.id) })); }}><Trash2 /></Button></div><p className="text-sm text-cyan">{tr(p.objective)}</p><ol className="mt-3 list-inside list-decimal space-y-2 text-sm text-muted-foreground">{tr(p.steps.map((step, i) => <li key={i}>{tr(step)}</li>))}</ol></article>) : <EmptyState title={tr("Darsingizni rejalashtiring")} text="Maqsad va mashg‘ulot bosqichlarini bir joyda jamlang." />))}
    </div><p className="mt-6 text-xs text-muted-foreground">{tr("Demo studiya · Sinfga onlayn yuborish ulanmagan. Natijalar va yozuvlar shu qurilmada saqlanadi.")}</p>
  </div>;
}

function EmptyState({ title, text }: { title: string; text: string }) {
 const { t: tr, dateLocale } = useLocale(); return <div className="border-y border-dashed border-border py-12 text-center"><BookOpen className="mx-auto mb-4 h-8 w-8 text-cyan" /><h2 className="font-sans text-lg font-bold">{tr(title)}</h2><p className="mt-2 text-sm text-muted-foreground">{tr(text)}</p></div>; }
