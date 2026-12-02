import { useLocale } from "@/lib/locale";
import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { PageTitle, Stat } from "@/components/app-ui";
import { HeroSphere } from "@/components/HeroSphere";
import { Button } from "@/components/ui/button";
import { achievements, updateUser, useStore, xpOf, streakOf } from "@/lib/store";
import { useState } from "react";
import { Save, Check, Sparkles, BookOpen, Flame, Trophy } from "lucide-react";

export const Route = createFileRoute("/app/profil")({ head: () => pageHead('Mening profilim', 'VEXON — Mening profilim. Shaxsiy o‘quv kabineti.'), component: Page });

function Page() {
 const { t: tr, dateLocale } = useLocale();
  const s = useStore(x => x);
  const user = s.user;
  const [saved, setSaved] = useState(false);
  if (!user) return null;
  const badges = achievements(s);
  return <div className="space-y-8">
    <PageTitle title={tr("Mening profilim")} />
    <section className="profile-masthead grid items-center gap-6 pb-8 md:grid-cols-[1fr_320px]">
      <div>
        <span className="chip text-cyan"><Sparkles className="h-3.5 w-3.5" />{tr("Bilim sari yo‘l")}</span>
        <div className="mt-6 flex items-center gap-5"><span className="profile-badge grid h-20 w-20 shrink-0 place-items-center rounded-2xl border bg-elevated text-5xl">{tr(user.avatar)}</span><div className="min-w-0"><h2 className="break-words text-2xl font-bold md:text-3xl">{tr(user.name)}</h2><p className="mt-2 text-muted-foreground">{tr(user.grade ?? 'Sinf tanlanmagan')} · {tr(({ student: 'O‘quvchi', teacher: 'O‘qituvchi', parent: 'Ota-ona', admin: 'Administrator' })[user.role])}</p></div></div>
        <p className="mt-5 text-muted-foreground">{tr(user.goal ?? 'Bilimlarni mustahkamlash')}</p>
        <p className="mt-3 text-xs text-warm">{tr("Ma’lumotlar faqat shu qurilmada saqlanadi.")}</p>
      </div>
      <div className="h-80"><HeroSphere /></div>
    </section>
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <Stat label={tr("Tajriba")} value={<span className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-cyan" />{tr(xpOf(s.events))}{tr(" XP")}</span>} />
      <Stat label={tr("Darslar")} value={<span className="flex items-center gap-2"><BookOpen className="h-5 w-5 text-success" />{tr(s.completed.length)}</span>} />
      <Stat label={tr("Seriya")} value={<span className="flex items-center gap-2"><Flame className="h-5 w-5 text-warm" />{tr(streakOf(s.events))}{tr(" kun")}</span>} />
      <Stat label={tr("Yutuqlar")} value={<span className="flex items-center gap-2"><Trophy className="h-5 w-5 text-warm" />{tr(badges.filter(b => b.done).length)}/{tr(badges.length)}</span>} />
    </div>
    <section className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <form key={user.id} className="space-y-5" onSubmit={e => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get('name') ?? '').trim();
        if (!name) return;
        updateUser({ name, grade: String(data.get('grade') ?? ''), goal: String(data.get('goal') ?? ''), avatar: String(data.get('avatar') ?? user.avatar) });
        setSaved(true);
      }} onChange={() => setSaved(false)}>
        <h2 className="font-sans text-xl font-bold">{tr("Shaxsiy ma’lumotlar")}</h2>
        <label className="block text-sm font-semibold">{tr("Ism")}<input name="name" className="field mt-2" defaultValue={user.name} required maxLength={60} /></label>
        <label className="block text-sm font-semibold">{tr("Sinf")}<select name="grade" className="field mt-2" defaultValue={user.grade ?? ''}><option value="">{tr("Tanlanmagan")}</option>{tr(Array.from({ length: 11 }, (_, i) => <option key={i} value={`${i + 1}-sinf`}>{tr(i + 1)}{tr("-sinf")}</option>))}</select></label>
        <label className="block text-sm font-semibold">{tr("Maqsad")}<input name="goal" className="field mt-2" defaultValue={user.goal ?? ''} maxLength={160} /></label>
        <fieldset><legend className="mb-3 text-sm font-semibold">{tr("Avatar")}</legend><div className="flex flex-wrap gap-3">{tr(['🦉', '🚀', '🧠', '🌟', '📚', '🎯'].map(a => <label key={a} className="cursor-pointer"><input type="radio" name="avatar" value={a} defaultChecked={user.avatar === a} className="peer sr-only" /><span className="grid h-12 w-12 place-items-center rounded-lg border bg-elevated text-2xl transition peer-checked:border-cyan peer-checked:bg-cyan/15 peer-focus-visible:outline peer-focus-visible:outline-ring">{tr(a)}</span><span className="sr-only">{tr(a)}{tr(" avatar")}</span></label>))}</div></fieldset>
        <div className="flex items-center gap-3"><Button type="submit"><Save />{tr("Saqlash")}</Button>{tr(saved && <span role="status" className="flex items-center gap-1 text-sm text-success"><Check className="h-4 w-4" />{tr("Saqlandi")}</span>)}</div>
      </form>
      <div><h2 className="font-sans text-xl font-bold">{tr("Mening yutuqlarim")}</h2><ul className="mt-5 space-y-3">{tr(badges.map(b => <li key={b.id} className={`flex items-center gap-4 rounded-lg border p-4 ${b.done ? 'bg-success/10 border-success/25' : 'bg-surface'}`}><span className={`text-3xl ${b.done ? '' : 'grayscale opacity-40'}`}>{tr(b.icon)}</span><div className="min-w-0 flex-1"><p className="font-bold">{tr(b.title)}</p><p className="mt-1 text-xs text-muted-foreground">{tr(b.desc)}</p></div>{tr(b.done && <Check className="h-4 w-4 shrink-0 text-success" />)}</li>))}</ul></div>
    </section>
  </div>;
}
