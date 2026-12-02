import { useLocale } from "@/lib/locale";
import { pageHead } from "@/lib/page-head";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BarChart, Bar as RBar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { ArrowRight, Flame, Star, CheckCircle2, Target, Calendar } from "lucide-react";
import { PageTitle, Stat, Bar, Empty } from "@/components/app-ui";
import { useStore, xpOf, streakOf, weekActivity, missions, achievements, topicStats, mastery } from "@/lib/store";
import { topics, topicName, competitions } from "@/data/content";

export const Route = createFileRoute("/app/")({ head: () => pageHead('Umumiy ko‘rinish', 'VEXON — Umumiy ko‘rinish. Shaxsiy o‘quv kabineti.'), component: Dashboard });

const groups = [
  { label: "Matematika", t: ["kasrlar", "tenglamalar", "algebra", "geometriya"] },
  { label: "Ingliz tili", t: ["lugat", "oqish"] },
  { label: "Informatika", t: ["dasturlash-asos", "mantiq-asos"] },
  { label: "Tabiiy fanlar", t: ["harakat"] },
];

function Dashboard() {
 const { t: tr, dateLocale } = useLocale();
  const s = useStore((x) => x);
  const user = s.user;
  if (!user) return null;
  const answered = s.attempts.flatMap((a) => a.items);
  const acc = answered.length ? Math.round((answered.filter((i) => i.ok).length / answered.length) * 100) : 0;
  const stats = topicStats(s);
  const ms = missions(s);
  const ach = achievements(s);
  const week = weekActivity(s.events);
  const weak = topics.map((t) => ({ t, m: mastery(stats[t.id]) })).filter((x) => x.m !== null && x.m < 60).sort((a, b) => (a.m ?? 0) - (b.m ?? 0));
  const openMistakes = s.mistakes.filter((m) => m.status !== "corrected").length;
  const date = new Date().toLocaleDateString(dateLocale, { weekday: "long", day: "numeric", month: "long" });
  const doneToday = ms.filter((m) => m.progress >= m.goal).length;

  return (
    <div className="space-y-8">
      <div className="panel overflow-hidden bg-hero p-6 md:p-8">
        <p className="text-sm text-muted-foreground"><Calendar className="mr-1 inline h-4 w-4" />{tr(date)}</p>
        <h1 className="mt-2 text-3xl font-bold">{tr("Salom, ")}{tr(user.name)}! {tr(user.avatar)}</h1>
        <p className="mt-2 text-muted-foreground">{tr("Maqsad: ")}<b className="text-foreground">{tr(user.goal ?? "Bilimlarni mustahkamlash")}</b>{tr(" · Bugun ")}{tr(doneToday)}/{tr(ms.length)}{tr(" missiya bajarildi")}</p>
        <Link to="/app/yol" className="btn btn-primary mt-5">{tr("O‘rganishni davom ettirish ")}<ArrowRight className="h-4 w-4" /></Link>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Stat label={tr("Darslar")} value={s.completed.length} hint={tr("yakunlangan")} />
        <Stat label={tr("Aniqlik")} value={`${acc}%`} hint={tr(`${answered.length} ta javobdan`)} tone="text-cyan" />
        <Stat label={tr("Seriya")} value={<span className="flex items-center gap-1">{tr(streakOf(s.events))}<Flame className="h-6 w-6 text-warm" /></span>} hint={tr("kun ketma-ket")} />
        <Stat label={tr("Tajriba")} value={<span className="flex items-center gap-1">{tr(xpOf(s.events))}<Star className="h-6 w-6 text-warm" /></span>} hint={tr("XP")} />
        <Stat label={tr("Ochiq xatolar")} value={openMistakes} hint={tr("ko‘rib chiqish uchun")} tone="text-warm" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="panel p-6 lg:col-span-2">
          <h2 className="font-sans text-lg font-bold">{tr("Haftalik faollik")}</h2>
          <p className="text-sm text-muted-foreground">{tr("Har kuni yig‘ilgan tajriba (XP). Darslar, testlar va xato tahlillari hisobga olinadi.")}</p>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={week}><XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} /><YAxis stroke="var(--muted-foreground)" fontSize={12} width={30} /><Tooltip contentStyle={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12 }} cursor={{ fill: "var(--elevated)" }} /><RBar dataKey="xp" fill="var(--primary)" radius={[6, 6, 0, 0]} /></BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="panel p-6">
          <h2 className="font-sans text-lg font-bold">{tr("Kunlik missiyalar")}</h2>
          <ul className="mt-4 space-y-3">
            {tr(ms.map((m) => { const done = m.progress >= m.goal; return (
              <li key={m.id}><Link to={m.to} className="flex items-center gap-3 rounded-xl bg-background p-3 transition hover:bg-elevated">
                {tr(done ? <CheckCircle2 className="h-5 w-5 shrink-0 text-success" /> : <Target className="h-5 w-5 shrink-0 text-muted-foreground" />)}
                <span className={`flex-1 text-sm font-semibold ${done ? "line-through opacity-60" : ""}`}>{tr(m.label)}</span><span className="text-xs text-muted-foreground">{tr(m.progress)}/{tr(m.goal)}</span>
              </Link></li>); }))}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel space-y-4 p-6">
          <h2 className="font-sans text-lg font-bold">{tr("Fanlar bo‘yicha")}</h2>
          {tr(groups.map((g) => { const vals = g.t.map((t) => mastery(stats[t])).filter((v): v is number => v !== null); return vals.length
            ? <Bar key={g.label} label={tr(g.label)} value={Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)} />
            : <p key={g.label} className="text-sm text-muted-foreground">{tr(g.label)}{tr(": hali mashq qilinmagan")}</p>; }))}
          <p className="text-xs text-muted-foreground">{tr("Taxminiy ko‘rsatkich: umumiy aniqlik va so‘nggi javoblar asosida.")}</p>
        </div>
        <div className="panel p-6">
          <h2 className="font-sans text-lg font-bold">{tr("Tavsiyalar")}</h2>
          <p className="text-sm text-muted-foreground">{tr("Mashq natijalaringiz asosida")}</p>
          <ul className="mt-4 space-y-2">
            {tr(openMistakes > 0 && <li><Link to="/app/xatolar" className="flex justify-between rounded-xl bg-background p-3 text-sm font-semibold hover:bg-elevated">{tr(openMistakes)}{tr(" ta xatoni qayta ko‘rib chiqing ")}<ArrowRight className="h-4 w-4" /></Link></li>)}
            {tr(weak.slice(0, 3).map(({ t, m }) => <li key={t.id}><Link to="/app/testlar" search={{ topic: t.id }} className="flex justify-between rounded-xl bg-background p-3 text-sm font-semibold hover:bg-elevated">«{tr(topicName(t.id))}{tr("» ni mashq qiling (")}{tr(m)}%) <ArrowRight className="h-4 w-4" /></Link></li>))}
            {tr(openMistakes === 0 && weak.length === 0 && <Empty>{tr("Hozircha tavsiya yo‘q — bir nechta test ishlang.")}</Empty>)}
          </ul>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="panel p-6">
          <h2 className="font-sans text-lg font-bold">{tr("Yutuqlar")}</h2>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {tr(ach.map((a) => <div key={a.id} className={`rounded-xl p-3 text-center ${a.done ? "bg-primary/15 animate-rise" : "bg-background opacity-50"}`}><div className="text-2xl">{tr(a.icon)}</div><p className="mt-1 text-xs font-bold">{tr(a.title)}</p><p className="sr-only">{tr(a.done ? "olingan" : "olinmagan")}</p></div>))}
          </div>
        </div>
        <div className="panel p-6">
          <h2 className="font-sans text-lg font-bold">{tr("Yaqinlashayotgan")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {tr(competitions.slice(0, 2).map((c) => <li key={c.id} className="flex justify-between rounded-xl bg-background p-3"><span className="font-semibold">🏆 {tr(c.title)}</span><Link to="/app/arena" className="text-cyan">{tr("Ochish")}</Link></li>))}
            {tr(s.tasks.filter((t) => !t.done).slice(0, 2).map((t) => <li key={t.id} className="flex justify-between rounded-xl bg-background p-3"><span className="font-semibold">📅 {tr(t.title)}</span><span className="text-muted-foreground">{tr(t.due)}</span></li>))}
          </ul>
        </div>
      </div>
    </div>
  );
}
