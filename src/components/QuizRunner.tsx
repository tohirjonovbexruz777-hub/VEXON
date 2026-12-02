import { useLocale } from "@/lib/locale";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Check, X, RotateCcw, Timer } from "lucide-react";
import type { Answer, Question } from "@/data/content";
import { topicName } from "@/data/content";
import { correctText, describeAnswer, isCorrect, recordAttempt } from "@/lib/store";
import { Link } from "@tanstack/react-router";

type Props = { questions: Question[]; mode?: "practice" | "exam"; minutes?: number | undefined; source: string; onDone?: (r: { correct: number; total: number }) => void; onAnswerEvaluated?: (correct: boolean) => void; onRestart?: () => void };

export function QuestionInput({ q, value, onChange, locked }: { q: Question; value: Answer; onChange: (a: Answer) => void; locked?: boolean }) {
 const { t: tr, dateLocale } = useLocale();
  const optBtn = (active: boolean) => `w-full rounded-xl border p-4 text-left font-semibold transition ${active ? "border-primary bg-primary/15" : "bg-background hover:border-cyan/50"}`;
  if (q.type === "mc" || q.type === "code") return (
    <div className="space-y-3">
      {tr(q.type === "code" && <pre className="overflow-x-auto rounded-xl bg-background p-4 font-mono text-sm text-cyan">{tr(q.code)}</pre>)}
      <div role="radiogroup" className="grid gap-2 sm:grid-cols-2">
        {tr(q.options.map((o, i) => <button key={o} role="radio" aria-checked={value === i} disabled={locked} className={optBtn(value === i)} onClick={() => onChange(i)}><span className="mr-2 text-muted-foreground">{tr(String.fromCharCode(65 + i))}.</span>{tr(o)}</button>))}
      </div>
    </div>
  );
  if (q.type === "tf") return (
    <div role="radiogroup" className="grid grid-cols-2 gap-2">
      {tr([true, false].map((v) => <button key={String(v)} role="radio" aria-checked={value === v} disabled={locked} className={optBtn(value === v)} onClick={() => onChange(v)}>{tr(v ? "To‘g‘ri" : "Noto‘g‘ri")}</button>))}
    </div>
  );
  if (q.type === "short") return (
    <label className="block"><span className="sr-only">{tr("Javob")}</span>
      <input className="field text-lg" disabled={locked} value={(value as string) ?? ""} onChange={(e) => onChange(e.target.value)} placeholder={tr("Javobingizni yozing")} />
    </label>
  );
  if (q.type === "order") {
    const order = (value as number[]) ?? q.scrambled;
    const move = (i: number, d: number) => { const n = [...order]; const j = i + d; const a = n[i], b = n[j]; if (a === undefined || b === undefined) return; n[i] = b; n[j] = a; onChange(n); };
    return (
      <ol className="space-y-2">
        {tr(order.map((si, i) => (
          <li key={si} className="flex items-center gap-2 rounded-xl border bg-background p-3">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-elevated text-xs font-bold">{tr(i + 1)}</span>
            <span className="flex-1 font-mono">{tr(q.steps[si])}</span>
            <button disabled={locked} aria-label={tr("Yuqoriga")} className="btn btn-ghost p-2" onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4" /></button>
            <button disabled={locked} aria-label={tr("Pastga")} className="btn btn-ghost p-2" onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4" /></button>
          </li>
        )))}
      </ol>
    );
  }
  // match: for each left item pick right item index
  if (q.type !== "match") return null;
  const sel = (value as number[]) ?? [];
  const rights = q.pairs.map((p, i) => ({ t: p[1], i })).reverse();
  return (
    <div className="space-y-2">
      {tr(q.pairs.map((p, l) => (
        <label key={p[0]} className="flex items-center gap-3 rounded-xl border bg-background p-3">
          <span className="w-32 font-semibold">{tr(p[0])}</span>
          <select className="field" disabled={locked} value={sel[l] ?? ""} onChange={(e) => { const n = [...sel]; n[l] = Number(e.target.value); onChange(n); }} aria-label={tr(`${p[0]} tarjimasi`)}>
            <option value="" disabled>{tr("Tanlang…")}</option>
            {tr(rights.map((r) => <option key={r.i} value={r.i}>{tr(r.t)}</option>))}
          </select>
        </label>
      )))}
    </div>
  );
}

const hasAnswer = (q: Question, a: Answer) => q.type === "order" ? true : q.type === "match" ? Array.isArray(a) && a.filter((x) => x !== undefined).length === q.pairs.length : a !== undefined && a !== "";

export function QuizRunner({ questions, mode = "practice", minutes, source, onDone, onAnswerEvaluated, onRestart }: Props) {
 const { t: tr, dateLocale } = useLocale();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [checked, setChecked] = useState<boolean[]>([]);
  const [result, setResult] = useState<null | { correct: number; total: number }>(null);
  const [left, setLeft] = useState((minutes ?? 0) * 60);
  const submitted = useRef(false);
  const evaluated = useRef(new Set<number>());
  const q = questions[i];
  const ans = q?.type === "order" && answers[i] === undefined ? q.scrambled : answers[i];

  useEffect(() => {
    if (!minutes || result) return;
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [minutes, result]);
  useEffect(() => { if (minutes && left <= 0 && !result) finish(); }); // eslint-disable-line react-hooks/exhaustive-deps

  function evaluateCurrent() {
    if (!q || !hasAnswer(q, ans) || evaluated.current.has(i)) return;
    evaluated.current.add(i);
    onAnswerEvaluated?.(isCorrect(q, ans));
  }

  function finish() {
    if (submitted.current || !questions.length) return;
    evaluateCurrent();
    submitted.current = true;
    const full = questions.map((qq, k) => qq.type === "order" && answers[k] === undefined ? qq.scrambled : answers[k]);
    const r = recordAttempt(questions, full, source);
    setAnswers(full); setResult(r); onDone?.(r);
  }
  const restart = () => { submitted.current = false; evaluated.current.clear(); onRestart?.(); setI(0); setAnswers([]); setChecked([]); setResult(null); setLeft((minutes ?? 0) * 60); };

  if (result) {
    const pct = Math.round((result.correct / result.total) * 100);
    const weak = [...new Set(questions.filter((qq, k) => !isCorrect(qq, answers[k])).map((qq) => qq.topic))];
    return (
      <div className="animate-rise space-y-6">
        <div className="panel bg-hero p-8 text-center">
          <p className="text-sm font-semibold text-muted-foreground">{tr("Natija")}</p>
          <p className="mt-2 font-display text-6xl font-bold text-gradient" role="status">{tr(result.correct)}/{tr(result.total)}</p>
          <p className="mt-2 text-muted-foreground">{tr(pct)}{tr("% to‘g‘ri · ")}{tr(pct >= 80 ? "Ajoyib natija!" : pct >= 50 ? "Yaxshi harakat — xatolarni ko‘rib chiqing." : "Har bir xato — o‘rganish imkoniyati.")}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <button className="btn btn-ghost" onClick={restart}><RotateCcw className="h-4 w-4" />{tr("Qayta urinish")}</button>
            <Link to="/app/xatolar" className="btn btn-primary">{tr("Xatolar detektiviga o‘tish")}</Link>
          </div>
          {tr(weak.length > 0 && <p className="mt-4 text-sm">{tr("Takrorlash tavsiyasi: ")}{tr(weak.map((w) => <span key={w} className="chip mx-1">{tr(topicName(w))}</span>))}</p>)}
        </div>
        <ul className="space-y-3">
          {tr(questions.map((qq, k) => {
            const ok = isCorrect(qq, answers[k]);
            return (
              <li key={qq.id} className="panel p-5">
                <div className="flex items-start gap-3">
                  <span className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full ${ok ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"}`}>{tr(ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />)}</span>
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold">{tr(qq.q)} <span className="sr-only">{tr(ok ? "to‘g‘ri" : "noto‘g‘ri")}</span></p>
                    <p className="text-muted-foreground">{tr("Sizning javobingiz: ")}{tr(describeAnswer(qq, answers[k]))}</p>
                    {tr(!ok && <><p className="text-success">{tr("To‘g‘ri javob: ")}{tr(correctText(qq))}</p><p className="text-muted-foreground">💡 {tr(qq.why)}</p></>)}
                  </div>
                </div>
              </li>
            );
          }))}
        </ul>
      </div>
    );
  }

  if (!q) return <div role="status" className="panel p-6">{tr("Bu testda savollar topilmadi.")}</div>;
  const isChecked = checked[i] ?? false;
  const ok = isChecked && isCorrect(q, ans);
  return (
    <div className="panel p-6 md:p-8">
      <div className="mb-6 flex items-center justify-between gap-4 text-sm">
        <span className="font-semibold text-muted-foreground">{tr("Savol ")}{tr(i + 1)} / {tr(questions.length)} · {tr(topicName(q.topic))}</span>
        {tr(minutes ? <span className={`chip ${left < 30 ? "text-destructive" : "text-cyan"}`} aria-live="polite"><Timer className="h-3.5 w-3.5" />{tr(Math.floor(left / 60))}:{tr(String(Math.max(0, left % 60)).padStart(2, "0"))}</span> : <span className="chip">{tr(mode === "practice" ? "Mashq rejimi" : "Imtihon rejimi")}</span>)}
      </div>
      <div className="mb-6 h-1.5 overflow-hidden rounded-full bg-elevated"><div className="h-full bg-brand transition-all" style={{ width: `${((i + 1) / questions.length) * 100}%` }} /></div>
      <div key={q.id} className="animate-rise">
        <h3 className="mb-5 font-sans text-xl font-bold">{tr(q.q)}</h3>
        <QuestionInput q={q} value={ans} locked={isChecked} onChange={(a) => setAnswers((p) => { const n = [...p]; n[i] = a; return n; })} />
        {tr(isChecked && (
          <div role="status" className={`mt-5 rounded-xl border p-4 text-sm ${ok ? "border-success/40 bg-success/10" : "border-destructive/40 bg-destructive/10"}`}>
            <p className="font-bold">{tr(ok ? "✓ To‘g‘ri!" : `✗ Noto‘g‘ri. To‘g‘ri javob: ${correctText(q)}`)}</p>
            <p className="mt-1 text-muted-foreground">{tr(q.why)}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-between gap-2">
        <button className="btn btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>{tr("Orqaga")}</button>
        <div className="flex gap-2">
          {tr(mode === "practice" && !isChecked && <button className="btn btn-ghost" disabled={!hasAnswer(q, ans)} onClick={() => { evaluateCurrent(); setChecked((c) => { const n = [...c]; n[i] = true; return n; }); }}>{tr("Tekshirish")}</button>)}
          {tr(i < questions.length - 1
            ? <button className="btn btn-primary" disabled={!hasAnswer(q, ans)} onClick={() => { evaluateCurrent(); setI(i + 1); }}>{tr("Keyingi")}</button>
            : <button className="btn btn-primary" disabled={!hasAnswer(q, ans)} onClick={finish}>{tr("Yakunlash")}</button>)}
        </div>
      </div>
    </div>
  );
}

export function useQuestions(ids: string[], all: Question[]) {
  return useMemo(() => ids.flatMap((id) => { const q = all.find((q) => q.id === id); return q ? [q] : []; }), [ids.join(","), all]); // eslint-disable-line react-hooks/exhaustive-deps
}
