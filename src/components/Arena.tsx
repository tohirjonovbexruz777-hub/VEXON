import { useLocale } from "@/lib/locale";
import { useEffect, useState } from "react";
import { Trophy, Clock, Play } from "lucide-react";
import { competitions, demoLeaderboard, questions } from "@/data/content";
import { QuizRunner } from "@/components/QuizRunner";
import { DemoBadge } from "@/components/site";
import { setState, useStore } from "@/lib/store";
import { Link } from "@tanstack/react-router";
import { hasJuniorCelebration } from "@/lib/junior-arena";
import { JuniorCelebration } from "@/components/JuniorCelebration";
import { Button } from "@/components/ui/button";

// Fixed reference time so demo countdowns are stable within a session.
function useNow() { const [clock, setClock] = useState({ base: 0, now: 0 }); useEffect(() => { const base = Date.now(); setClock({ base, now: base }); const t = setInterval(() => setClock({ base, now: Date.now() }), 1000); return () => clearInterval(t); }, []); return clock; }
const fmt = (ms: number) => { const s = Math.max(0, Math.floor(ms / 1000)); const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); return `${h}s ${m}d ${s % 60}s`; };

export function Arena({ inApp }: { inApp?: boolean }) {
 const { t: tr, dateLocale } = useLocale();
  const { now, base } = useNow();
  const user = useStore((s) => s.user);
  const best = useStore((s) => s.arenaBest);
  const hideRank = useStore((s) => s.privacy.hideRank);
  const [active, setActive] = useState<string | null>(null);
  const [practice, setPractice] = useState(false);
  const [celebration, setCelebration] = useState(0);
  const junior = hasJuniorCelebration(user);
  const comp = competitions.find((c) => c.id === active);

  if (comp) {
    const qs = comp.qs.flatMap((id) => { const q = questions.find((q) => q.id === id); return q ? [q] : []; });
    return (
      <div>
        <div className={junior ? "grid items-center gap-2 sm:grid-cols-[minmax(0,1fr)_260px]" : ""}>
          <div>
            <Button variant="secondary" className="btn btn-ghost mb-4" onClick={() => { setActive(null); setCelebration(0); }}>{tr("← Arenaga qaytish")}</Button>
            <h2 className="mb-1 text-2xl font-bold">{tr(comp.title)} {tr(practice && <span className="chip ml-2">{tr("Amaliy raund")}</span>)}</h2>
            <p className="mb-6 text-sm text-muted-foreground">{tr(comp.rules)}</p>
          </div>
          {junior && <JuniorCelebration celebration={celebration} />}
        </div>
        <QuizRunner questions={qs} mode="exam" minutes={comp.minutes} source={`arena:${comp.id}`} onAnswerEvaluated={(correct) => { if (junior && correct) setCelebration((count) => count + 1); }} onRestart={() => setCelebration(0)} onDone={(r) => {
          if (practice) return;
          const score = Math.round((r.correct / r.total) * 100);
          setState((s) => ({ ...s, arenaBest: { ...s.arenaBest, [comp.id]: Math.max(s.arenaBest[comp.id] ?? 0, score) } }));
        }} />
      </div>
    );
  }

  const myBest = best["math-sprint"];
  const board = [...demoLeaderboard, ...(myBest !== undefined && !hideRank && user ? [{ name: `${user.name} (siz)`, score: myBest }] : [])].sort((a, b) => b.score - a.score);
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        {tr(competitions.map((c) => {
          const start = base + c.startsInH * 3600e3, end = base + c.endsInH * 3600e3;
          const live = now >= start && now < end;
          return (
            <div key={c.id} className="panel flex flex-col gap-4 p-6 sm:flex-row sm:items-center">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2"><span className="chip">{tr(c.cat)}</span>{tr(live ? <span className="chip text-success">{tr("● Faol")}</span> : <span className="chip text-warm">{tr("Tez orada")}</span>)}</div>
                <h3 className="mt-3 font-sans text-lg font-bold">{tr(c.title)}</h3>
                <p className="text-sm text-muted-foreground">{tr(c.rules)}</p>
                <p className="mt-2 flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3.5 w-3.5" />{tr(live ? `Tugashiga: ${fmt(end - now)}` : `Boshlanishiga: ${fmt(start - now)}`)}{tr(best[c.id] !== undefined && <span className="ml-3 text-cyan">{tr("Shaxsiy rekord: ")}{tr(best[c.id])}</span>)}</p>
              </div>
              <div className="flex gap-2">
                {tr(inApp ? (<>
                  <button className="btn btn-ghost" onClick={() => { setPractice(true); setActive(c.id); }}>{tr("Amaliy")}</button>
                  <button className="btn btn-primary" disabled={!live} onClick={() => { setPractice(false); setActive(c.id); }}><Play className="h-4 w-4" />{tr("Qatnashish")}</button>
                </>) : <Link to="/app/arena" className="btn btn-primary">{tr("Kirish")}</Link>)}
              </div>
            </div>
          );
        }))}
      </div>
      <aside className="panel h-fit p-6">
        <div className="flex items-center justify-between"><h3 className="flex items-center gap-2 font-sans font-bold"><Trophy className="h-5 w-5 text-warm" />{tr("Matematika sprinti")}</h3><DemoBadge>{tr("Simulyatsiya")}</DemoBadge></div>
        <ol className="mt-4 space-y-2">
          {tr(board.map((r, i) => <li key={r.name} className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${r.name.includes("(siz)") ? "bg-primary/15 font-bold" : "bg-background"}`}><span>{tr(i + 1)}. {tr(r.name)}</span><span className="font-mono">{tr(r.score)}</span></li>))}
        </ol>
        <p className="mt-4 text-xs text-muted-foreground">{tr("Reyting namunaviy taxalluslar bilan — haqiqiy ishtirokchilar emas, natijalar rasmiy emas. Real vaqt rejimi uchun WebSocket server va server tomonida baholash kerak bo‘ladi.")}{tr(hideRank && " Siz reytingda ko‘rinishni o‘chirgansiz.")}</p>
      </aside>
    </div>
  );
}
