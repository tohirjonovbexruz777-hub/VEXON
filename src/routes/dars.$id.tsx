import { useLocale } from "@/lib/locale";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Lock, Target } from "lucide-react";
import { SiteLayout } from "@/components/site";
import { QuizRunner, useQuestions } from "@/components/QuizRunner";
import { lessonById, lessons, questions, subjectName } from "@/data/content";
import { completeLesson, isUnlocked, useStore } from "@/lib/store";
import { useState } from "react";

export const Route = createFileRoute("/dars/$id")({
  loader: ({ params }) => { const l = lessonById(params.id); if (!l) throw notFound(); return { title: l.title, objective: l.objective }; },
  head: ({ loaderData }) => ({ meta: loaderData ? [
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: `${loaderData.title} — VEXON dars` }, { name: "description", content: loaderData.objective },
    { property: "og:title", content: `${loaderData.title} — VEXON` }, { property: "og:description", content: loaderData.objective },
  ] : [{ title: "Dars topilmadi — VEXON" }, { name: "robots", content: "noindex" }] }),
  component: LessonPage,
});

function LessonPage() {
 const { t: tr, dateLocale } = useLocale();
  const { id } = Route.useParams();
  const l = lessonById(id);
  const completed = useStore((s) => s.completed);
  const [practiced, setPracticed] = useState<string | null>(null);
  const qs = useQuestions(l?.practice ?? [], questions);
  if (!l) return null;
  const open = isUnlocked(id, completed);
  const done = completed.includes(id);
  const related = lessons.filter((x) => x.subject === l.subject && x.id !== id).slice(0, 3);
  return (
    <SiteLayout>
      <article className="mx-auto max-w-3xl px-4 py-12">
        <Link to="/fanlar" className="text-sm text-muted-foreground hover:text-foreground">{tr("← Kutubxona")}</Link>
        <span className="chip ml-3">{tr(subjectName(l.subject))}</span>
        <h1 className="mt-4 text-3xl font-bold md:text-4xl">{tr(l.title)}</h1>
        {tr(!open ? (
          <div className="panel mt-8 p-8 text-center"><Lock className="mx-auto h-8 w-8 text-muted-foreground" /><p className="mt-3 font-bold">{tr("Bu dars hali qulflangan")}</p><p className="mt-1 text-sm text-muted-foreground">{tr("Avval quyidagilarni yakunlang: ")}{tr(l.requires.map((r) => <Link key={r} to="/dars/$id" params={{ id: r }} className="mx-1 text-cyan underline">{tr(lessonById(r)?.title)}</Link>))}</p></div>
        ) : (<>
          <div className="panel mt-8 flex gap-3 p-5"><Target className="h-5 w-5 shrink-0 text-cyan" /><p><b>{tr("O‘quv maqsadi:")}</b> {tr(l.objective)}</p></div>
          <section className="mt-8 space-y-4 text-lg leading-relaxed">{tr(l.explanation.map((p) => <p key={p}>{tr(p)}</p>))}</section>
          <section className="panel mt-8 p-6"><h2 className="font-sans text-lg font-bold">{tr("Misol")}</h2><ol className="mt-3 space-y-2 font-mono">{tr(l.example.map((e, i) => <li key={i} className="flex gap-3"><span className="text-muted-foreground">{tr(i + 1)}.</span>{tr(e)}</li>))}</ol></section>
          <section className="mt-8 rounded-2xl border border-warm/30 bg-warm/10 p-6"><h2 className="flex items-center gap-2 font-sans text-lg font-bold"><AlertTriangle className="h-5 w-5 text-warm" />{tr("Keng tarqalgan xatolar")}</h2><ul className="mt-3 list-disc space-y-1 pl-5">{tr(l.mistakes.map((m) => <li key={m}>{tr(m)}</li>))}</ul></section>
          <section className="mt-10"><h2 className="mb-4 text-2xl font-bold">{tr("Mashq")}</h2><QuizRunner key={id} questions={qs} source={`dars:${id}`} onDone={() => setPracticed(id)} /></section>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {tr(done ? <span className="chip text-success"><CheckCircle2 className="h-4 w-4" />{tr("Dars yakunlangan")}</span>
              : <button className="btn btn-primary" disabled={practiced !== id} onClick={() => completeLesson(id)}>{tr("Darsni yakunlangan deb belgilash")}</button>)}
            {tr(!done && practiced !== id && <span className="text-sm text-muted-foreground">{tr("Yakunlash uchun avval mashqni bajaring.")}</span>)}
          </div>
        </>))}
        <section className="mt-12"><h2 className="text-xl font-bold">{tr("Bog‘liq darslar")}</h2><div className="mt-4 grid gap-3 sm:grid-cols-3">{tr(related.map((r) => <Link key={r.id} to="/dars/$id" params={{ id: r.id }} className="panel p-4 text-sm font-semibold hover:border-primary/50">{tr(r.title)}</Link>))}</div></section>
      </article>
    </SiteLayout>
  );
}
