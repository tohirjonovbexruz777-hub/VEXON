import { useLocale } from "@/lib/locale";
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site";

export const Route = createFileRoute("/biz-haqimizda")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Biz haqimizda — VEXON" }, { name: "description", content: "VEXON missiyasi, qadriyatlari va yo‘l xaritasi." },
    { property: "og:title", content: "VEXON haqida" }, { property: "og:description", content: "Har bir o‘quvchi uchun sifatli shaxsiy ta’lim." },
  ] }),
  component: () => (() => { const { t: tr } = useLocale(); return (
    <SiteLayout>
      <PageHero kicker={tr("Biz haqimizda")} title={tr("Har bir o‘quvchi o‘z sur’atida o‘rgansin")} sub={tr("Missiyamiz — O‘zbekistonda sifatli shaxsiy ta’limni hamma uchun ochiq qilish.")} />
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tr(["Ochiqlik", "Shaxsiy yondashuv", "Ta’lim sifati", "Mustaqillik", "O‘qituvchini qo‘llab-quvvatlash", "Mas’uliyatli AI", "O‘lchanadigan o‘sish", "Teng imkoniyat"].map((v) => <div key={v} className="panel p-5 font-bold">{tr(v)}</div>))}
        </div>
        <div className="panel p-8">
          <h2 className="text-2xl font-bold">{tr("Halol yondashuv")}</h2>
          <p className="mt-3 text-muted-foreground">{tr("Biz VEXON ta’lim muammolarini ilmiy jihatdan hal qildi deb da’vo qilmaymiz. Bu — gipoteza va prototip. Keyingi qadam: 2–3 maktabda pilot, o‘quvchi va o‘qituvchilar bilan sinov, natijalarni ochiq e’lon qilish.")}</p>
        </div>
        <div className="panel p-8">
          <h2 className="text-2xl font-bold">{tr("Yo‘l xaritasi")}</h2>
          <ol className="mt-4 space-y-3 text-muted-foreground">
            <li><b className="text-foreground">{tr("1-bosqich:")}</b>{tr(" Prototip va demo (hozir).")}</li>
            <li><b className="text-foreground">{tr("2-bosqich:")}</b>{tr(" Xavfsiz backend, haqiqiy AI ulanishi, o‘zbek tilidagi ovozli ustoz.")}</li>
            <li><b className="text-foreground">{tr("3-bosqich:")}</b>{tr(" Kirill, rus va ingliz tillari; real vaqt musobaqalari (WebSocket server).")}</li>
            <li><b className="text-foreground">{tr("4-bosqich:")}</b>{tr(" Maktablar bilan hamkorlik va institutsional hisobotlar.")}</li>
          </ol>
        </div>
      </div>
    </SiteLayout>
  ); })(),
});
