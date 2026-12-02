import { useLocale } from "@/lib/locale";
import type { ReactNode } from "react";
import { Logo, useDemoEnter } from "@/components/site";
import { GraduationCap, Presentation, HeartHandshake } from "lucide-react";
import { LanguageSelect } from "@/components/LanguageSelect";

export function AuthCard({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
 const { t: tr, dateLocale } = useLocale();
  return (
    <main id="main" className="grid min-h-screen bg-hero lg:grid-cols-2">
      <div className="flex flex-col justify-center px-4 py-12 sm:px-12">
        <div className="mx-auto w-full max-w-md">
          <div className="flex items-center justify-between gap-3"><Logo /><LanguageSelect /></div>
          <h1 className="mt-10 text-3xl font-bold">{tr(title)}</h1>
          <p className="mt-2 text-muted-foreground">{tr(sub)}</p>
          <div className="mt-8">{tr(children)}</div>
        </div>
      </div>
      <aside className="hidden items-center justify-center border-l bg-surface p-12 lg:flex"><DemoPanel /></aside>
    </main>
  );
}

export function DemoPanel() {
 const { t: tr, dateLocale } = useLocale();
  const enter = useDemoEnter();
  return (
    <div className="w-full max-w-md">
      <span className="chip text-warm">{tr("Hakamlar uchun · bir bosishda")}</span>
      <h2 className="mt-4 text-2xl font-bold">{tr("Demo hisob bilan kiring")}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{tr("Namuna ma’lumotlar bilan to‘ldirilgan. Hammasi faqat shu brauzerda saqlanadi.")}</p>
      <div className="mt-6 grid gap-3">
        {tr(([["student", GraduationCap, "O‘quvchi — Malika"], ["teacher", Presentation, "O‘qituvchi — Nodira opa"], ["parent", HeartHandshake, "Ota-ona — Akmal aka"]] as const).map(([r, I, l]) => (
          <button key={r} onClick={() => enter(r)} className="panel flex items-center gap-3 p-4 text-left font-semibold transition hover:border-primary/60"><I className="h-5 w-5 text-cyan" />{tr(l)}</button>
        )))}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">{tr("⚠ Demo autentifikatsiya localStorage’ga asoslangan va production uchun yaroqsiz. Production: xavfsiz backend, parol xeshlash, server sessiyalari va kirish nazorati.")}</p>
    </div>
  );
}
