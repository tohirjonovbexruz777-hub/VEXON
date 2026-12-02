import { useLocale } from "@/lib/locale";
import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site";

export const Route = createFileRoute("/maxfiylik")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Maxfiylik siyosati — VEXON" }, { name: "description", content: "VEXON qanday ma’lumotlarni saqlaydi va qanday himoya qiladi." },
    { property: "og:title", content: "Maxfiylik siyosati — VEXON" }, { property: "og:description", content: "Mas’uliyatli ta’lim texnologiyasi tamoyillari." },
  ] }),
  component: () => (() => { const { t: tr } = useLocale(); return (
    <SiteLayout>
      <PageHero kicker={tr("Maxfiylik")} title={tr("Maxfiylik va mas’uliyatli AI")} sub={tr("Prototip uchun qisqa siyosat loyihasi.")} />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-14 text-muted-foreground">
        <p><b className="text-foreground">{tr("Demo rejim.")}</b>{tr(" Barcha ma’lumotlar (profil, natijalar, xatolar, vazifalar) faqat brauzeringiz localStorage’ida saqlanadi. Sozlamalar sahifasida bir tugma bilan o‘chirishingiz mumkin.")}</p>
        <p><b className="text-foreground">{tr("Minimal to‘plash.")}</b>{tr(" Faqat o‘qish uchun zarur ma’lumotlar. Reklama yoki uchinchi tomonga sotish yo‘q.")}</p>
        <p><b className="text-foreground">{tr("Ko‘rinish nazorati.")}</b>{tr(" O‘quvchi reytingda ko‘rinishni o‘chirishi va profilini yopiq saqlashi mumkin. Shaxsiy natijalar hech qachon ommaviy ko‘rsatilmaydi.")}</p>
        <p><b className="text-foreground">{tr("AI cheklovlari.")}</b>{tr(" AI javoblari xato bo‘lishi mumkin. Tavsiyalar faqat mavjud mashq natijalariga asoslanadi va qobiliyat yoki shaxsiyatni o‘lchamaydi.")}</p>
        <p><b className="text-foreground">{tr("Production talablari.")}</b>{tr(" Shifrlash, server tomonida ruxsat tekshiruvi, ota-ona roziligi, saqlash muddati siyosati va amaldagi qonunchilikka muvofiqlik.")}</p>
      </div>
    </SiteLayout>
  ); })(),
});
