import { useLocale } from "@/lib/locale";
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site";
import { Arena } from "@/components/Arena";

export const Route = createFileRoute("/musobaqalar")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Bilim arenasi — VEXON" }, { name: "description", content: "Matematika, mantiq, dasturlash va ingliz tili bo‘yicha demo musobaqalar." },
    { property: "og:title", content: "Bilim arenasi — VEXON" }, { property: "og:description", content: "Bilimingizni sinang." },
  ] }),
  component: () => (() => { const { t: tr } = useLocale(); return (
    <SiteLayout>
      <PageHero kicker={tr("Bilim arenasi")} title={tr("Bellash. O‘rgan. O‘s.")} sub={tr("Aniqlik tezlikdan muhimroq. Natijangizni reytingdan yashirishingiz mumkin.")} />
      <div className="mx-auto max-w-7xl px-4 py-12"><Arena /></div>
    </SiteLayout>
  ); })(),
});
