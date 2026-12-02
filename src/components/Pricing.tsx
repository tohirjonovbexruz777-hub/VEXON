import { useLocale } from "@/lib/locale";
import { useState } from "react";
import { Check } from "lucide-react";
import { useStore, setState } from "@/lib/store";
import { toast } from "sonner";

export const plans = [
  { id: "free", name: "Free", m: 0, desc: "Har bir o‘quvchi uchun", f: ["Asosiy darslar", "Mashq testlari", "Oddiy progress", "Cheklangan demo AI suhbatlari", "Barcha xavfsizlik va qulaylik funksiyalari"] },
  { id: "plus", name: "Plus", m: 39000, desc: "Chuqurroq o‘rganish uchun", f: ["Qo‘shimcha shaxsiy mashqlar", "Kengaytirilgan tahlil", "Ko‘proq o‘quv rejalari", "Qo‘shimcha AI vositalari"], hot: true },
  { id: "teacher", name: "Teacher", m: 79000, desc: "O‘qituvchilar uchun", f: ["Sinf boshqaruvi", "Test yaratish", "Sinf tahlili", "Topshiriqlarni tashkil etish"] },
  { id: "institution", name: "Institution", m: -1, desc: "Maktab va markazlar", f: ["Maktab darajasida boshqaruv", "Tashkilot boshqaruvi", "Moslashuvchan dasturlar", "Institutsional hisobotlar"] },
] as const;

export function PricingTable() {
 const { t: tr, dateLocale } = useLocale();
  const [yearly, setYearly] = useState(false);
  const current = useStore((s) => s.plan);
  const fmt = (n: number) => n.toLocaleString("ru-RU").replace(/,/g, " ");
  return (
    <div>
      <div className="mb-8 flex flex-col items-center gap-3">
        <div className="inline-flex rounded-xl border bg-surface p-1" role="group" aria-label={tr("To‘lov davri")}>
          {tr([false, true].map((y) => <button key={String(y)} aria-pressed={yearly === y} onClick={() => setYearly(y)} className={`rounded-lg px-4 py-2 text-sm font-bold ${yearly === y ? "bg-brand text-primary-foreground" : "text-muted-foreground"}`}>{tr(y ? "Yillik (−20%)" : "Oylik")}</button>))}
        </div>
        <p className="text-xs text-warm">{tr("Narxlar taxminiy — biznes model hali tasdiqlanmagan. Haqiqiy to‘lov olinmaydi.")}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {tr(plans.map((p) => (
          <div key={p.id} className={`panel relative flex flex-col p-6 ${"hot" in p ? "border-primary shadow-glow" : ""}`}>
            {tr("hot" in p && <span className="chip absolute -top-3 left-6 bg-brand text-primary-foreground">{tr("Mashhur")}</span>)}
            <h3 className="text-xl font-bold">{tr(p.name)}</h3>
            <p className="text-sm text-muted-foreground">{tr(p.desc)}</p>
            <p className="mt-5 font-display text-3xl font-bold">
              {tr(p.m === 0 ? "0 so‘m" : p.m < 0 ? "Kelishiladi" : `${fmt(Math.round(yearly ? p.m * 0.8 : p.m))}`)}
              {tr(p.m > 0 && <span className="text-sm font-sans text-muted-foreground">{tr(" so‘m/oy")}</span>)}
            </p>
            <ul className="mt-5 flex-1 space-y-2 text-sm">
              {tr(p.f.map((f) => <li key={f} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />{tr(f)}</li>))}
            </ul>
            <button className={`btn mt-6 ${current === p.id ? "btn-ghost" : "btn-primary"}`} disabled={current === p.id}
              onClick={() => { setState((s) => ({ ...s, plan: p.id })); toast.success(`${p.name} tarifi tanlandi (demo — to‘lov olinmadi)`); }}>
              {tr(current === p.id ? "Joriy tarif" : p.m < 0 ? "Bog‘lanish" : "Tanlash")}
            </button>
          </div>
        )))}
      </div>
    </div>
  );
}
