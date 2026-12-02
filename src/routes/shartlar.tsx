import { useLocale } from "@/lib/locale";
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site";

export const Route = createFileRoute("/shartlar")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Foydalanish shartlari — VEXON" }, { name: "description", content: "VEXON prototipidan foydalanish shartlari." },
    { property: "og:title", content: "Foydalanish shartlari — VEXON" }, { property: "og:description", content: "Prototip foydalanish shartlari." },
  ] }),
  component: () => (() => { const { t: tr } = useLocale(); return (
    <SiteLayout>
      <PageHero kicker={tr("Shartlar")} title={tr("Foydalanish shartlari")} sub={tr("Hackathon prototipi uchun.")} />
      <div className="mx-auto max-w-3xl space-y-4 px-4 py-14 text-muted-foreground">
        <p>{tr("VEXON hozircha namoyish maqsadidagi prototip. Ko‘rsatilgan reytinglar, sinf natijalari va narxlar — demo ma’lumotlar.")}</p>
        <p>{tr("Platforma o‘rganishga yordam berish uchun mo‘ljallangan; javoblarni ko‘chirib olish emas, yechim jarayonini tushunish tavsiya etiladi.")}</p>
        <p>{tr("Demo hisoblar xavfsiz emas — haqiqiy parollaringizni ishlatmang.")}</p>
      </div>
    </SiteLayout>
  ); })(),
});
