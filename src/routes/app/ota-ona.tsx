import { useLocale } from "@/lib/locale";
import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { PageTitle, Empty } from "@/components/app-ui";

export const Route = createFileRoute("/app/ota-ona")({ head: () => pageHead('Ota-ona paneli', 'VEXON — Ota-ona paneli. Shaxsiy o‘quv kabineti.'), component: Page });

function Page() {
 const { t: tr, dateLocale } = useLocale();
  return <div><PageTitle title={tr("Ota-ona paneli")} /><Empty>{tr("Bu bo‘lim keyingi bosqichda to‘liq quriladi.")}</Empty></div>;
}
