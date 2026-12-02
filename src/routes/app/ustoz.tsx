import { useLocale } from "@/lib/locale";
import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Bot, Send, Bookmark, Check, Plus, Sparkles, UserRound, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WorkspaceHeading } from "@/components/WorkspaceHeading";
import { askTutor } from "@/lib/api";
import { modes, type Mode } from "@/lib/tutor";
import { logEvent, setState, useStore } from "@/lib/store";

type Message = { id: string; role: "user" | "assistant"; body: string; title: string };

export const Route = createFileRoute("/app/ustoz")({ head: () => pageHead('AI ustoz', 'VEXON — AI ustoz. Shaxsiy o‘quv kabineti.'), component: Page });

function Page() {
 const { t: tr, locale, dateLocale } = useLocale();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [mode, setMode] = useState<Mode>("steps");
  const [level, setLevel] = useState(2);
  const [subject, setSubject] = useState("Matematika");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [showSaved, setShowSaved] = useState(false);
  const saved = useStore((s) => s.saved);
  const bottom = useRef<HTMLDivElement>(null);
  const alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  useEffect(() => { if (messages.length || busy) bottom.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }, [messages, busy]);
  async function send(question = text) {
    if (busy || !question.trim()) return;
    setError(""); setBusy(true); setText(""); setShowSaved(false);
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: "user", body: question.trim(), title: subject }]);
    try {
      const answer = await askTutor(question.trim(), mode, level, locale);
      if (!alive.current) return;
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: "assistant", body: answer.body, title: answer.title }]);
      if (answer.matched) logEvent("tutor", 0, answer.title);
    } catch { if (alive.current) { setError("Javob olinmadi. Qayta urinib ko‘ring."); setText(question); } }
    finally { if (alive.current) setBusy(false); }
  }
  const examples: Record<string, string[]> = { Matematika: ["2x + 6 = 14 ni yech", "1/2 + 1/4 ni tushuntir", "Pifagor teoremasi"], "Ingliz tili": ["Present Simple ni tushuntir", "He goes — nima uchun s?"], Fizika: ["Tezlikni qanday topamiz?", "180 km yo‘l 3 soatda"], Informatika: ["JavaScript let va const", "console.log nima?"] };
  return <div>
    <WorkspaceHeading title={tr("AI ustoz")} subtitle={tr("Savol ber. Mantiqni tushun. O‘z bilimlaringga ishonch hosil qil.")} />
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><span className="chip text-warm"><Sparkles className="h-3 w-3" />{tr("Demo · tayyorlangan javoblar")}</span><div className="flex gap-2"><Button variant="outline" onClick={() => setShowSaved(!showSaved)}><Bookmark />{tr("Saqlangan (")}{tr(saved.length)})</Button><Button variant="ghost" disabled={busy} onClick={() => { setMessages([]); setShowSaved(false); setError(""); }}><Plus />{tr("Yangi suhbat")}</Button></div></div>
    <div className="mb-5 grid gap-3 sm:grid-cols-2"><label className="text-sm font-semibold">{tr("Fan")}<select className="field mt-2" value={subject} onChange={(e) => setSubject(e.target.value)}>{tr(Object.keys(examples).map((s) => <option key={s} value={s}>{tr(s)}</option>))}</select></label><label className="text-sm font-semibold">{tr("Daraja")}<select className="field mt-2" value={level} onChange={(e) => setLevel(Number(e.target.value))}><option value={1}>{tr("Boshlang‘ich")}</option><option value={2}>{tr("O‘rta")}</option><option value={3}>{tr("Ilg‘or")}</option></select></label></div>
    <div className="mb-6 flex flex-wrap gap-2" aria-label={tr("Tushuntirish uslubi")}>{tr(modes.map((m) => <Button key={m.id} variant={mode === m.id ? "secondary" : "outline"} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>{tr(m.label)}</Button>))}</div>
    {tr(showSaved ? <section className="space-y-4 border-y border-border py-6"><h2 className="font-sans text-xl font-bold">{tr("Saqlangan tushuntirishlar")}</h2>{tr(saved.length === 0 && <p className="text-muted-foreground">{tr("Hozircha saqlangan tushuntirish yo‘q.")}</p>)}{tr(saved.map((m) => <article key={m.id} className="rounded-lg border border-border bg-surface p-5"><div className="mb-3 flex items-center justify-between gap-3"><h3 className="font-sans font-bold">{tr(m.title)}</h3><Button variant="ghost" size="icon" aria-label={tr(`${m.title}ni o‘chirish`)} onClick={() => setState((s) => ({ ...s, saved: s.saved.filter((v) => v.id !== m.id) }))}><Trash2 /></Button></div><div className="whitespace-pre-wrap break-words text-sm leading-7">{tr(m.body)}</div></article>))}</section> : <>
      <section className="min-h-64 space-y-6 border-y border-border py-6" aria-label={tr("Suhbat")} aria-live="polite">
        {tr(!messages.length && <div className="py-7 text-center"><div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-lg bg-cyan/10 text-cyan"><Bot className="h-7 w-7" /></div><h2 className="font-sans text-xl font-bold">{tr("Salom! Men sening AI ustozingman.")}</h2><p className="mt-2 text-sm text-muted-foreground">{tr("Qaysi mavzuni tushunishda yordam beray?")}</p><div className="mt-6 flex flex-wrap justify-center gap-2">{tr(examples[subject]?.map((e) => <Button key={e} variant="outline" className="h-auto whitespace-normal py-2 text-left" onClick={() => send(e)}>{tr(e)}</Button>))}</div></div>)}
        {tr(messages.map((m) => <article key={m.id} className={`flex gap-3 animate-rise ${m.role === "user" ? "ml-4 md:ml-16" : ""}`}><div className={`grid h-8 w-8 shrink-0 place-items-center rounded-md ${m.role === "assistant" ? "bg-cyan/15 text-cyan" : "bg-elevated text-muted-foreground"}`}>{tr(m.role === "assistant" ? <Bot className="h-4 w-4" /> : <UserRound className="h-4 w-4" />)}</div><div className="min-w-0 flex-1"><p className="mb-2 text-xs font-bold text-muted-foreground">{tr(m.role === "assistant" ? `VEXON · ${m.title}` : "Siz")}</p><div className="whitespace-pre-wrap break-words text-sm leading-7">{tr(m.body.replace(/\*\*/g, ""))}</div>{tr(m.role === "assistant" && <Button className="mt-3" size="sm" variant="ghost" disabled={saved.some((s) => s.id === m.id)} onClick={() => setState((s) => ({ ...s, saved: [...s.saved, { id: m.id, title: m.title, body: m.body, d: new Date().toISOString() }] }))}>{tr(saved.some((s) => s.id === m.id) ? <Check /> : <Bookmark />)}{tr(saved.some((s) => s.id === m.id) ? "Saqlandi" : "Saqlash")}</Button>)}</div></article>))}
        {tr(busy && <div role="status" className="flex items-center gap-3 text-sm text-cyan"><Bot className="h-5 w-5" /><span>{tr("Javob tayyorlanmoqda")}</span><span className="dot-typing">•••</span></div>)}<div ref={bottom} />
      </section>
      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="mt-5"><label htmlFor="tutor-question" className="mb-2 block text-sm font-semibold">{tr("Savolingiz")}</label><div className="flex items-end gap-3"><textarea id="tutor-question" className="field min-h-20 resize-y" maxLength={2000} placeholder={tr("Masalan: 1/2 + 1/4 ni qanday qo‘shamiz?")} value={text} onChange={(e) => setText(e.target.value)} /><Button type="submit" size="icon" className="mb-1 shrink-0" disabled={busy || !text.trim()} aria-label={tr("Savolni yuborish")}><Send /></Button></div></form>
    </>)}
    {tr(error && <p role="alert" className="mt-3 text-sm text-destructive">{tr(error)}</p>)}<p className="mt-4 text-xs leading-relaxed text-muted-foreground">{tr("Bu jonli AI emas. Demo javoblari kasrlar, tenglamalar, Pifagor, Present Simple, tezlik va JavaScript mavzularini qamraydi. Muhim javoblarni darslik bilan tekshiring.")}</p>
  </div>;
}
