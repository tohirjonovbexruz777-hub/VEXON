import { useLocale } from "@/lib/locale";
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site";
import { PricingTable } from "@/components/Pricing";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/narxlar")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Narxlar — VEXON" }, { name: "description", content: "Free, Plus, Teacher va Institution tariflari. Taklif etilayotgan narxlar." },
    { property: "og:title", content: "VEXON narxlari" }, { property: "og:description", content: "Bepul boshlang, kerak bo‘lsa kengaytiring." },
  ] }),
  component: () => (() => { const { t: tr } = useLocale(); return (
    <SiteLayout>
      <PageHero kicker={tr("Biznes model")} title={tr("Bepul boshlang. Kerak bo‘lsa — kengaytiring.")} sub={tr("Freemium o‘quvchilar uchun, obuna o‘qituvchilar uchun, hamkorlik maktablar uchun.")} />
      <div className="mx-auto max-w-7xl px-4 py-12"><PricingTable /></div>
      <div className="mx-auto max-w-5xl px-4 py-12">
        <h2 className="text-2xl font-bold">{tr("Funksiyalar taqqoslash")}</h2>
        <div className="panel mt-6 overflow-x-auto">
          <table className="w-full text-sm"><thead><tr className="border-b text-left">{tr(["Funksiya", "Free", "Plus", "Teacher", "Institution"].map((h) => <th key={h} className="p-4">{tr(h)}</th>))}</tr></thead>
            <tbody>{tr([["Darslar va testlar", "✓", "✓", "✓", "✓"], ["Xatolar detektivi", "✓", "✓", "✓", "✓"], ["AI ustoz", "Cheklangan", "Kengaytirilgan", "✓", "✓"], ["Chuqur tahlil", "—", "✓", "✓", "✓"], ["Sinf boshqaruvi", "—", "—", "✓", "✓"], ["Maktab hisobotlari", "—", "—", "—", "✓"], ["Qulaylik va xavfsizlik", "✓", "✓", "✓", "✓"]].map((r) => <tr key={r[0]} className="border-b last:border-0">{tr(r.map((c, i) => <td key={i} className={`p-4 ${i ? "text-muted-foreground" : "font-semibold"}`}>{tr(c)}</td>))}</tr>))}</tbody></table>
        </div>
        <h2 className="mt-14 text-2xl font-bold">{tr("To‘lov bo‘yicha savollar")}</h2>
        <Accordion type="single" collapsible className="mt-4">
          {tr([["Hozir to‘lov olinadimi?", "Yo‘q. Bu prototip — tarif tanlash faqat interfeysni ko‘rsatadi. Haqiqiy to‘lov uchun to‘lov provayderi ulanadi."], ["Narxlar yakuniymi?", "Yo‘q, bular foydalanuvchi sinovlari orqali tekshiriladigan taklif narxlar."], ["Maktablar uchun nima bor?", "Institution tarifi alohida kelishiladi: pilot loyiha, o‘qituvchilarni o‘qitish va hisobotlar."]].map(([q, a], i) => <AccordionItem key={q} value={`b${i}`}><AccordionTrigger className="font-bold">{tr(q)}</AccordionTrigger><AccordionContent className="text-muted-foreground">{tr(a)}</AccordionContent></AccordionItem>))}
        </Accordion>
      </div>
    </SiteLayout>
  ); })(),
});
