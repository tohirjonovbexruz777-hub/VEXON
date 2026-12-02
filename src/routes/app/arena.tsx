import { useLocale } from "@/lib/locale";
import { pageHead } from "@/lib/page-head";
import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/app-ui";
import { Arena } from "@/components/Arena";

export const Route = createFileRoute("/app/arena")({ head: () => pageHead('Bilim arenasi', 'VEXON — Bilim arenasi. Shaxsiy o‘quv kabineti.'), component: () => (() => { const { t: tr } = useLocale(); return <div><PageTitle title={tr("Bilim arenasi")} /><Arena inApp /></div>; })() });
