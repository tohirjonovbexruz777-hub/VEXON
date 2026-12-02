import { useLocale } from "@/lib/locale";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, PageHero, useDemoEnter } from "@/components/site";
import { demoLogin } from "@/lib/store";

export const Route = createFileRoute("/demo")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Hakamlar uchun demo — VEXON" }, { name: "description", content: "3 daqiqalik yo‘naltirilgan VEXON namoyishi." },
    { property: "og:title", content: "VEXON — 3 daqiqalik demo" }, { property: "og:description", content: "Muammodan biznes modelgacha 8 qadam." },
  ] }),
  component: Demo,
});

const steps = [
  { t: "Muammo", d: "O‘quvchilar darsni tushunmaydi, xatolarini ko‘rmaydi, shaxsiy mashq topa olmaydi.", to: "/", l: "Bosh sahifa" },
  { t: "Yechim", d: "Uch ustun: AI ustoz, shaxsiy yo‘l, xatolar tahlili.", to: "/imkoniyatlar", l: "Imkoniyatlar" },
  { t: "AI ustoz", d: "«2x + 6 = 14» deb yozing va «Bosqichma-bosqich» rejimini tanlang.", to: "/app/ustoz", l: "AI ustozni ochish", demo: true },
  { t: "Aqlli uy vazifasi", d: "Namuna masalani tanlang — maslahat va o‘xshash masalani ko‘ring.", to: "/app/vazifalar", l: "Uy vazifasi", demo: true },
  { t: "Xatolar detektivi", d: "Oldingi xatoni oching va «O‘xshash masala»ni yeching.", to: "/app/xatolar", l: "Xatolar detektivi", demo: true },
  { t: "Bilim xaritasi", d: "Mashq natijalaridan hisoblangan o‘zlashtirish va tavsiyalar.", to: "/app/xarita", l: "Bilim xaritasi", demo: true },
  { t: "O‘qituvchi studiyasi", d: "Test yarating va sinf tahlilini ko‘ring.", to: "/app/oqituvchi", l: "O‘qituvchi studiyasi", role: "teacher" as const },
  { t: "Biznes model", d: "Free → Plus → Teacher → Institution.", to: "/narxlar", l: "Narxlar" },
];

function Demo() {
 const { t: tr, dateLocale } = useLocale();
  const enter = useDemoEnter();
  return (
    <SiteLayout>
      <PageHero kicker={tr("Hakamlar rejimi")} title={tr("3 daqiqada VEXON")} sub={tr("API kalit va internet aloqasisiz ishlaydi. Har bir qadamni o‘zingiz sinab ko‘ring.")} />
      <div className="mx-auto max-w-4xl px-4 py-12">
        <button onClick={() => enter("student")} className="btn btn-primary mb-8 w-full py-4 text-base">{tr("Demo o‘quvchi sifatida kirish")}</button>
        <ol className="space-y-3">
          {tr(steps.map((s, i) => (
            <li key={s.t} className="panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand font-display font-bold text-primary-foreground">{tr(i + 1)}</span>
              <div className="flex-1"><p className="font-bold">{tr(s.t)}</p><p className="text-sm text-muted-foreground">{tr(s.d)}</p></div>
              <Link to={s.to} onClick={() => { if (s.demo) demoLogin("student"); if (s.role) demoLogin(s.role); }} className="btn btn-ghost">{tr(s.l)} →</Link>
            </li>
          )))}
        </ol>
      </div>
    </SiteLayout>
  );
}
