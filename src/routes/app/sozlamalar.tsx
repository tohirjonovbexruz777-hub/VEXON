import { useLocale } from "@/lib/locale";
import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { LanguageSelect } from "@/components/LanguageSelect";
import { Moon, Sun, Download, Trash2, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WorkspaceHeading } from "@/components/WorkspaceHeading";
import { getState, setState, useStore } from "@/lib/store";

export const Route = createFileRoute("/app/sozlamalar")({ head: () => pageHead('Sozlamalar', 'VEXON — Sozlamalar. Shaxsiy o‘quv kabineti.'), component: Page });

function Page() {
 const { t: tr, dateLocale } = useLocale();
  const s = useStore((s) => s);
  const [status, setStatus] = useState("");
  function privacy(key: keyof typeof s.privacy, value: boolean) { setState((s) => ({ ...s, privacy: { ...s.privacy, [key]: value } })); setStatus("Sozlama saqlandi."); }
  function exportProgress() {
    const { user, events, attempts, completed, saved, tasks, tquizzes, assignments, plans, privacy } = getState();
    const blob = new Blob([JSON.stringify({ name: user?.name, events, attempts, completed, saved, tasks, tquizzes, assignments, plans, privacy }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "it-avlod-progress.json"; a.click(); URL.revokeObjectURL(url); setStatus("Ma’lumotlar yuklab olindi.");
  }
  return <div><WorkspaceHeading title={tr("Sozlamalar")} subtitle={tr("O‘zingizga qulay o‘quv muhiti. Ma’lumotlaringiz ustidan nazorat — sizda.")} />
    <section className="border-b border-border py-6"><h2 className="font-sans text-xl font-bold">{tr("Til")}</h2><div className="mt-5"><LanguageSelect /></div></section>
    <section className="border-b border-border py-6"><h2 className="font-sans text-xl font-bold">{tr("Ko‘rinish")}</h2><div className="mt-5 flex gap-3"><Button variant={s.theme === "dark" ? "secondary" : "outline"} aria-pressed={s.theme === "dark"} onClick={() => { setState((s) => ({ ...s, theme: "dark" })); setStatus("Qorong‘i rejim saqlandi."); }}><Moon />{tr("Qorong‘i")}</Button><Button variant={s.theme === "light" ? "secondary" : "outline"} aria-pressed={s.theme === "light"} onClick={() => { setState((s) => ({ ...s, theme: "light" })); setStatus("Yorug‘ rejim saqlandi."); }}><Sun />{tr("Yorug‘")}</Button></div></section>
    <section className="border-b border-border py-6"><h2 className="flex items-center gap-2 font-sans text-xl font-bold"><ShieldCheck className="h-5 w-5 text-success" />{tr("Maxfiylik")}</h2><div className="mt-3 divide-y divide-border">{tr(([{ key: "hideRank", label: "Reytingni yashirish", sub: "Bilim arenasida reyting jadvalini ko‘rsatmaslik." }, { key: "publicProfile", label: "Ochiq profil", sub: "Kelajakdagi onlayn profil uchun tanlov. Demo profil internetda e’lon qilinmaydi." }, { key: "notifications", label: "Eslatmalar", sub: "O‘quv eslatmalariga rozilik. Demo qurilmangizga bildirishnoma yubormaydi." }] as const).map(({ key, label, sub }) => <label key={key} className="flex cursor-pointer items-center justify-between gap-5 py-5"><span><span className="block text-sm font-bold">{tr(label)}</span><span className="mt-1 block max-w-lg text-xs leading-relaxed text-muted-foreground">{tr(sub)}</span></span><input className="h-5 w-5 shrink-0 accent-primary" type="checkbox" role="switch" checked={s.privacy[key]} onChange={(e) => privacy(key, e.target.checked)} /></label>))}</div></section>
    <section className="py-6"><h2 className="font-sans text-xl font-bold">{tr("Ma’lumotlarim")}</h2><p className="mt-2 text-sm text-muted-foreground">{tr("Demo ma’lumotlari faqat shu brauzerda saqlanadi.")}</p><div className="mt-5 flex flex-wrap gap-3"><Button variant="outline" onClick={exportProgress}><Download />{tr("Ma’lumotlarni yuklab olish")}</Button><Button variant="destructive" onClick={() => { if (!window.confirm("O‘quv tarixi, testlar, rejalar va saqlangan tushuntirishlar o‘chirilsinmi? Profilingiz qoladi. Bu amalni bekor qilib bo‘lmaydi.")) return; setState((s) => ({ ...s, events: [], attempts: [], mistakes: [], completed: [], saved: [], savedWords: [], tasks: [], tquizzes: [], assignments: [], plans: [], arenaBest: {} })); setStatus("O‘quv ma’lumotlari tozalandi. Profilingiz saqlandi."); }}><Trash2 />{tr("O‘quv tarixini tozalash")}</Button></div></section>
    {tr(status && <p role="status" className="mt-3 text-sm text-success">{tr(status)}</p>)}
  </div>;
}
