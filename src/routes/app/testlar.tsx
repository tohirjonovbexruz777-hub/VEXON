import { useLocale } from "@/lib/locale";
import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageTitle, Empty } from "@/components/app-ui";
import { QuizRunner } from "@/components/QuizRunner";
import { questions, topics, subjects, subjectName, type Question } from "@/data/content";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/app/testlar")({ head: () => pageHead('Testlar', 'VEXON — Testlar. Shaxsiy o‘quv kabineti.'),
  validateSearch: (s: Record<string, unknown>): { topic?: string } => (typeof s["topic"] === "string" ? { topic: s["topic"] } : {}),
  component: Tests,
});

function Tests() {
 const { t: tr, dateLocale } = useLocale();
  const { topic: t0 } = Route.useSearch();
  const [cfg, setCfg] = useState({ subject: t0 ? topics.find((t) => t.id === t0)?.subject ?? "" : "", topic: t0 ?? "", level: 0, count: 5, mode: "practice" as "practice" | "exam" | "timed" });
  const [run, setRun] = useState<Question[] | null>(null);
  const [key, setKey] = useState(0);
  const history = useStore((s) => s.attempts);
  const pool = questions.filter((q) => (!cfg.topic || q.topic === cfg.topic) && (!cfg.subject || topics.find((t) => t.id === q.topic)?.subject === cfg.subject) && (!cfg.level || q.level === cfg.level));
  const subjIds = [...new Set(topics.map((t) => t.subject))];

  if (run) return (
    <div>
      <button className="btn btn-ghost mb-4" onClick={() => setRun(null)}>{tr("← Sozlamalarga")}</button>
      <QuizRunner key={key} questions={run} mode={cfg.mode === "practice" ? "practice" : "exam"} minutes={cfg.mode === "timed" ? Math.max(1, run.length) : undefined} source="test" />
    </div>
  );
  return (
    <div>
      <PageTitle title={tr("Testlar")} sub={tr("Oldindan tayyorlangan savollar, aniq baholash. Natijalar qurilmada saqlanadi.")} />
      <div className="panel grid gap-4 p-6 md:grid-cols-2">
        <label><span className="mb-1 block text-sm font-semibold">{tr("Fan")}</span><select className="field" value={cfg.subject} onChange={(e) => setCfg({ ...cfg, subject: e.target.value, topic: "" })}><option value="">{tr("Barchasi")}</option>{tr(subjIds.map((s) => <option key={s} value={s}>{tr(subjectName(s))}</option>))}</select></label>
        <label><span className="mb-1 block text-sm font-semibold">{tr("Mavzu")}</span><select className="field" value={cfg.topic} onChange={(e) => setCfg({ ...cfg, topic: e.target.value })}><option value="">{tr("Barchasi")}</option>{tr(topics.filter((t) => !cfg.subject || t.subject === cfg.subject).map((t) => <option key={t.id} value={t.id}>{tr(t.name)}</option>))}</select></label>
        <label><span className="mb-1 block text-sm font-semibold">{tr("Qiyinlik")}</span><select className="field" value={cfg.level} onChange={(e) => setCfg({ ...cfg, level: Number(e.target.value) })}><option value={0}>{tr("Aralash")}</option><option value={1}>{tr("Oson")}</option><option value={2}>{tr("O‘rta")}</option><option value={3}>{tr("Qiyin")}</option></select></label>
        <label><span className="mb-1 block text-sm font-semibold">{tr("Savollar soni")}</span><select className="field" value={cfg.count} onChange={(e) => setCfg({ ...cfg, count: Number(e.target.value) })}>{tr([3, 5, 8, 10].map((n) => <option key={n}>{tr(n)}</option>))}</select></label>
        <fieldset className="md:col-span-2"><legend className="mb-2 text-sm font-semibold">{tr("Rejim")}</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {tr(([["practice", "Mashq", "Darhol fikr-mulohaza"], ["exam", "Imtihon", "Natija oxirida"], ["timed", "Vaqtli", "1 daqiqa / savol"]] as const).map(([m, l, d]) => (
              <button key={m} aria-pressed={cfg.mode === m} onClick={() => setCfg({ ...cfg, mode: m })} className={`rounded-xl border p-4 text-left ${cfg.mode === m ? "border-primary bg-primary/15" : "bg-background"}`}><p className="font-bold">{tr(l)}</p><p className="text-xs text-muted-foreground">{tr(d)}</p></button>
            )))}
          </div>
        </fieldset>
        <div className="flex items-center justify-between md:col-span-2">
          <span className="text-sm text-muted-foreground">{tr("Mavjud savollar: ")}{tr(pool.length)}{tr(" (turlari: ")}{tr([...new Set(pool.map((q) => q.type))].join(", ") || "—")})</span>
          <button className="btn btn-primary" disabled={!pool.length} onClick={() => { setRun(pool.slice(0, cfg.count)); setKey(key + 1); }}>{tr("Testni boshlash")}</button>
        </div>
      </div>
      <h2 className="mb-3 mt-10 text-xl font-bold">{tr("Natijalar tarixi")}</h2>
      {tr(history.length === 0 ? <Empty>{tr("Hali test ishlanmagan.")}</Empty> : (
        <ul className="space-y-2">{tr([...history].reverse().slice(0, 8).map((a) => { const ok = a.items.filter((i) => i.ok).length; return (
          <li key={a.id} className="panel flex items-center justify-between p-4 text-sm"><span>{tr(new Date(a.d).toLocaleString(dateLocale))} · {tr(a.source === "demo-tarix" ? "Demo tarix" : a.source)}</span><span className="font-mono font-bold">{tr(ok)}/{tr(a.items.length)}</span></li>); }))}</ul>
      ))}
      <p className="mt-4 text-xs text-muted-foreground">{tr("Fanlar: ")}{tr(subjects.length)}{tr(" ta, savollar bazasi: ")}{tr(questions.length)}{tr(" ta (demo).")}</p>
    </div>
  );
}
