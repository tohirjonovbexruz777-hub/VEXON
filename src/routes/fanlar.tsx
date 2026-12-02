import { useLocale } from "@/lib/locale";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, Clock, Lock, CheckCircle2 } from "lucide-react";
import { SiteLayout, PageHero } from "@/components/site";
import { lessons, subjects, subjectName, topicName } from "@/data/content";
import { useStore, isUnlocked } from "@/lib/store";

type S = { fan?: string };
export const Route = createFileRoute("/fanlar")({
  validateSearch: (s: Record<string, unknown>): S => (typeof s["fan"] === "string" ? { fan: s["fan"] } : {}),
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Fanlar kutubxonasi — VEXON" }, { name: "description", content: "Matematika, fizika, ingliz tili, dasturlash va boshqa fanlar bo‘yicha qisqa interaktiv darslar." },
    { property: "og:title", content: "Fanlar kutubxonasi — VEXON" }, { property: "og:description", content: "Saralangan, sifatli demo darslar." },
  ] }),
  component: Library,
});

const levels = ["", "Oson", "O‘rta", "Qiyin"];
function LessonLibrary() {
 const { t: tr, dateLocale } = useLocale();
  const { fan } = Route.useSearch();
  const [q, setQ] = useState("");
  const [subj, setSubj] = useState(fan ?? "");
  const [lvl, setLvl] = useState(0);
  const [kind, setKind] = useState("");
  const [dur, setDur] = useState(0);
  const completed = useStore((s) => s.completed);
  const list = useMemo(() => lessons.filter((l) =>
    (!subj || l.subject === subj) && (!lvl || l.level === lvl) && (!kind || l.kind === kind) && (!dur || l.minutes <= dur) &&
    (!q || (l.title + topicName(l.topic)).toLowerCase().includes(q.toLowerCase()))), [q, subj, lvl, kind, dur]);
  const hasContent = new Set(lessons.map((l) => l.subject));
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="panel grid gap-3 p-4 md:grid-cols-5">
        <label className="relative md:col-span-2"><span className="sr-only">{tr("Qidirish")}</span><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input className="field pl-9" placeholder={tr("Mavzu yoki dars nomi…")} value={q} onChange={(e) => setQ(e.target.value)} /></label>
        <select className="field" aria-label={tr("Fan")} value={subj} onChange={(e) => setSubj(e.target.value)}><option value="">{tr("Barcha fanlar")}</option>{tr(subjects.map((s) => <option key={s.id} value={s.id}>{tr(s.name)}</option>))}</select>
        <select className="field" aria-label={tr("Qiyinlik")} value={lvl} onChange={(e) => setLvl(Number(e.target.value))}><option value={0}>{tr("Har qanday qiyinlik")}</option>{tr([1, 2, 3].map((l) => <option key={l} value={l}>{tr(levels[l])}</option>))}</select>
        <div className="grid grid-cols-2 gap-2">
          <select className="field" aria-label={tr("Turi")} value={kind} onChange={(e) => setKind(e.target.value)}><option value="">{tr("Turi")}</option>{tr([...new Set(lessons.map((l) => l.kind))].map((k) => <option key={k}>{tr(k)}</option>))}</select>
          <select className="field" aria-label={tr("Davomiylik")} value={dur} onChange={(e) => setDur(Number(e.target.value))}><option value={0}>{tr("Vaqt")}</option><option value={8}>{tr("≤ 8 daq")}</option><option value={10}>{tr("≤ 10 daq")}</option></select>
        </div>
      </div>
      {tr(subj && !hasContent.has(subj as never) && <p className="mt-6 panel p-6 text-muted-foreground">{tr(subjectName(subj))}{tr(" bo‘yicha darslar tayyorlanmoqda. Biz soxta bo‘sh darslar o‘rniga sifatli kontentni bosqichma-bosqich qo‘shamiz.")}</p>)}
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tr(list.map((l) => {
          const open = isUnlocked(l.id, completed); const done = completed.includes(l.id);
          return (
            <Link key={l.id} to="/dars/$id" params={{ id: l.id }} className="panel group flex flex-col p-6 transition hover:-translate-y-1 hover:border-primary/50">
              <div className="flex items-center justify-between"><span className="chip">{tr(subjectName(l.subject))}</span>{tr(done ? <CheckCircle2 className="h-5 w-5 text-success" aria-label={tr("Yakunlangan")} /> : !open && <Lock className="h-4 w-4 text-muted-foreground" aria-label={tr("Qulflangan")} />)}</div>
              <h3 className="mt-4 font-sans text-lg font-bold">{tr(l.title)}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{tr(l.objective)}</p>
              <div className="mt-4 flex gap-3 text-xs text-muted-foreground"><span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{tr(l.minutes)}{tr(" daq")}</span><span>{tr(levels[l.level])}</span><span>{tr(l.kind)}</span></div>
            </Link>
          );
        }))}
        {tr(list.length === 0 && <p className="text-muted-foreground">{tr("Mos dars topilmadi. Filtrlarni o‘zgartiring.")}</p>)}
      </div>
    </div>
  );
}

function Library() {
 const { t: tr, dateLocale } = useLocale();
  return <SiteLayout><PageHero kicker={tr("Kutubxona")} title={tr("Fanlar va darslar")} sub={tr("Kam, lekin sifatli: har bir darsda maqsad, tushuntirish, misol, keng tarqalgan xatolar va mashqlar bor.")} /><LessonLibrary /></SiteLayout>;
}
