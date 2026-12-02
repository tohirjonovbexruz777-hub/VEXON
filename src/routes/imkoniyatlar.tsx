import { useLocale } from "@/lib/locale";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Brain, Camera, SearchCheck, Network, Route as R, ClipboardList, Trophy, Presentation, HeartHandshake, Code2, Languages, CalendarCheck } from "lucide-react";
import { SiteLayout, PageHero, Reveal } from "@/components/site";

export const Route = createFileRoute("/imkoniyatlar")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Imkoniyatlar — VEXON" }, { name: "description", content: "AI ustoz, uy vazifasi yordamchisi, xatolar detektivi, bilim xaritasi, o‘qituvchi studiyasi va boshqalar." },
    { property: "og:title", content: "VEXON imkoniyatlari" }, { property: "og:description", content: "Bitta bog‘langan o‘quv ekotizimi." },
  ] }),
  component: () => (() => { const { t: tr } = useLocale(); return (
    <SiteLayout>
      <PageHero kicker={tr("Imkoniyatlar")} title={tr("Bitta platforma — butun o‘quv jarayoni")} sub={tr("Darslar, mashqlar, tahlil va motivatsiya — alohida ilovalar o‘rniga bitta bog‘langan tizim.")} />
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-16 md:grid-cols-2 lg:grid-cols-3">
        {tr([
          [Brain, "AI ustoz", "5 xil tushuntirish uslubi, fan va qiyinlik tanlovi, saqlangan tushuntirishlar."],
          [Camera, "Aqlli uy vazifasi", "Matn yoki rasm orqali savol, maslahat, o‘xshash masala."],
          [SearchCheck, "Xatolar detektivi", "Har bir xato — tushuntirish va qayta mashq bilan."],
          [Network, "Bilim xaritasi", "Mavzular bo‘yicha taxminiy o‘zlashtirish va keyingi qadamlar."],
          [R, "Moslashuvchan yo‘l", "Boshlang‘ich → O‘rta → Ilg‘or, oldingi shartlar bilan."],
          [ClipboardList, "Test dvigateli", "6 turdagi savol, mashq va vaqtli rejim, aniq baholash."],
          [Trophy, "Bilim arenasi", "Musobaqalar, amaliy raundlar, shaxsiy rekordlar."],
          [Presentation, "O‘qituvchi studiyasi", "Sinf, testlar, topshiriqlar, tahlil, dars rejasi."],
          [HeartHandshake, "Ota-ona paneli", "Tushunarli haftalik xulosa va tavsiyalar."],
          [Code2, "Dasturlash maydoni", "HTML, CSS, JS — xavfsiz sandbox ichida."],
          [Languages, "Til o‘rganish", "So‘z kartalari, mashqlar, saqlangan so‘zlar."],
          [CalendarCheck, "O‘quv rejalashtiruvchi", "Kunlik vazifalar va muddatlar."],
        ].map(([I, t, d], k) => { const Ic = I as typeof Brain; return (
          <Reveal key={t as string} delay={(k % 3) * 80}><div className="panel h-full p-7"><Ic className="h-7 w-7 text-cyan" /><h3 className="mt-4 font-sans text-xl font-bold">{tr(t as string)}</h3><p className="mt-2 text-muted-foreground">{tr(d as string)}</p></div></Reveal>
        ); }))}
      </div>
      <div className="pb-20 text-center"><Link to="/demo" className="btn btn-primary">{tr("Demo turni boshlash")}</Link></div>
    </SiteLayout>
  ); })(),
});
