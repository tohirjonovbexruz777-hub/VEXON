import { useLocale } from "@/lib/locale";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Brain, Route as RouteIcon, SearchCheck, Target, ClipboardCheck, Map, LineChart, GraduationCap, Users, ShieldCheck, ArrowRight, Check, X, Sparkles } from "lucide-react";
import { SiteLayout, Reveal, SectionHead, DemoBadge, useDemoEnter } from "@/components/site";
import { BackgroundDecor } from "@/components/BackgroundDecor";
import { HeroSphere } from "@/components/HeroSphere";
import { PricingTable } from "@/components/Pricing";
import { subjects } from "@/data/content";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
      { title: "VEXON — Kelajagingni bilim bilan yarat" },
      { name: "description", content: "Shaxsiy AI ustoz, aqlli testlar, xatolar detektivi va individual o‘quv rejalari — O‘zbekiston o‘quvchilari uchun." },
      { property: "og:title", content: "VEXON — Kelajagingni bilim bilan yarat" },
      { property: "og:description", content: "Personalized learning. Intelligent guidance. Measurable progress." },
    ],
  }),
  component: Home,
});

function Home() {
 const { t: tr, dateLocale } = useLocale();
  const enter = useDemoEnter();
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="home-hero relative overflow-hidden">
        <BackgroundDecor variant="hero" />
        <div className="absolute inset-0 opacity-40 md:left-1/3 md:opacity-80"><HeroSphere /></div>
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-14 lg:pt-20">
          <div className="animate-rise relative z-10 max-w-2xl">
            <span className="chip text-cyan"><Sparkles className="h-3.5 w-3.5" />{tr("Bilimni yodlama. Tushun. Rivojlan.")}</span>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">VEX<span className="text-gradient">ON</span></h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">{tr("Shaxsiy AI ustoz, aqlli testlar va individual o‘quv rejalari orqali o‘z imkoniyatingni kashf et.")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/royxat" className="btn btn-primary px-6 py-3 text-base">{tr("Bepul boshlash ")}<ArrowRight className="h-4 w-4" /></Link>
              <button onClick={() => enter("student")} className="btn btn-ghost px-6 py-3 text-base">{tr("Platformani ko‘rish")}</button>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">{tr("Ro‘yxatdan o‘tmasdan demo rejimda sinab ko‘ring · ")}<Link to="/demo" className="font-semibold text-cyan underline-offset-4 hover:underline">{tr("Hakamlar uchun 3 daqiqalik tur")}</Link></p>
            <div className="glass mt-8 flex max-w-md items-center gap-4 rounded-2xl p-4">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-success/15 text-success"><Check /></div>
              <div className="flex-1 text-sm"><p className="font-bold">{tr("Bugungi missiya: 3/5 mashq")}</p><div className="mt-2 h-1.5 rounded-full bg-elevated"><div className="h-full w-3/5 rounded-full bg-brand animate-grow" /></div></div>
              <DemoBadge>{tr("namuna")}</DemoBadge>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="mx-auto max-w-7xl px-4 py-24">
        <Reveal><SectionHead kicker={tr("Muammo")} title={tr("Yodlash ≠ tushunish")} sub={tr("Ko‘plab o‘quvchilar formulani yodlaydi, lekin uni qachon va nima uchun qo‘llashni bilmaydi. Xatolar tahlil qilinmaydi, fikr-mulohaza esa kech keladi.")} /></Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {tr([
            ["Yodlab olish", "Javob yodda qoladi, mantiq esa yo‘qoladi. Biroz o‘zgargan masala qiyinchilik tug‘diradi."],
            ["Takrorlanuvchi xatolar", "Nima uchun xato qilganini tushunmagan o‘quvchi keyingi mavzuga o‘tib ketadi."],
            ["Shaxsiy fikr-mulohaza yo‘qligi", "Bir sinfda 30 o‘quvchi — har biriga alohida tushuntirishga vaqt yetmaydi."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 100}><div className="panel h-full p-7"><span className="font-display text-4xl font-bold text-muted-foreground/40">0{tr(i + 1)}</span><h3 className="mt-3 font-sans text-xl font-bold">{tr(t)}</h3><p className="mt-2 text-muted-foreground">{tr(d)}</p></div></Reveal>
          )))}
        </div>
      </section>

      {/* SOLUTION */}
      <section className="section-decor section-ai py-24">
        <BackgroundDecor variant="ai" />
        <div className="mx-auto max-w-7xl px-4">
          <Reveal><SectionHead kicker={tr("Yechim")} title={tr(<>{tr("Uch ustun — ")}<span className="text-gradient">{tr("bitta platforma")}</span></>)} /></Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {tr([
              { i: Brain, t: "AI ustoz", p: "Muammo: tushuntirish bitta usulda beriladi.", s: "Oddiy, misol bilan, bosqichma-bosqich yoki savollar orqali — o‘zingizga mos usulni tanlang." },
              { i: RouteIcon, t: "Shaxsiy o‘quv yo‘li", p: "Muammo: hamma bir xil tezlikda o‘qiydi.", s: "Kasrlar → Tenglamalar → Algebra. Keyingi mavzu oldingisi o‘zlashtirilgandan keyin ochiladi." },
              { i: SearchCheck, t: "Xatolar tahlili", p: "Muammo: xatolar unutiladi.", s: "Har bir xato saqlanadi, tushuntiriladi va o‘xshash masala bilan mustahkamlanadi." },
            ].map(({ i: I, t, p, s }, k) => (
              <Reveal key={t} delay={k * 120}>
                <div className="panel group h-full p-8 transition hover:-translate-y-1 hover:border-primary/50">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand text-primary-foreground shadow-glow"><I /></div>
                  <h3 className="mt-6 text-2xl font-bold">{tr(t)}</h3>
                  <p className="mt-3 text-sm font-semibold text-warm">{tr(p)}</p>
                  <p className="mt-2 text-muted-foreground">{tr(s)}</p>
                </div>
              </Reveal>
            )))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="section-decor section-progress mx-auto max-w-7xl px-4 py-24">
        <Reveal><SectionHead kicker={tr("Qanday ishlaydi")} title={tr("To‘rt qadam")} /></Reveal>
        <div className="mt-14 grid gap-4 md:grid-cols-4">
          {tr([[Target, "O‘z maqsadingni tanla"], [ClipboardCheck, "Bilimingni tekshir"], [Map, "Shaxsiy reja ol"], [LineChart, "Natijangni kuzat"]].map(([I, t], k) => {
            const Ic = I as typeof Target;
            return (
              <Reveal key={t as string} delay={k * 120}>
                <div className="panel p-6">
                  <div className="flex items-center justify-between"><Ic className="h-7 w-7 text-cyan" /><span className="text-sm font-bold text-muted-foreground">{tr(k + 1)}/4</span></div>
                  <p className="mt-6 font-bold">{tr(t as string)}</p>
                  <div className="mt-4 h-1.5 rounded-full bg-elevated"><div className="h-full rounded-full bg-brand animate-grow" style={{ width: `${(k + 1) * 25}%`, animationDelay: `${k * 200}ms` }} /></div>
                </div>
              </Reveal>
            );
          }))}
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="section-decor section-courses py-24">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal><SectionHead kicker={tr("Fanlar")} title={tr("Nimani o‘rganamiz?")} /></Reveal>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {tr(subjects.filter((s) => ["matematika", "fizika", "kimyo", "biologiya", "tarix", "ingliz", "informatika", "ona-tili", "mantiq", "dasturlash"].includes(s.id)).map((s) => (
              <Link key={s.id} to="/fanlar" search={{ fan: s.id }} className="panel group p-5 transition hover:-translate-y-1 hover:border-cyan/50">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-elevated font-mono text-lg font-bold text-cyan transition group-hover:bg-brand group-hover:text-primary-foreground">{tr(s.icon)}</span>
                <p className="mt-4 font-bold">{tr(s.name)}</p>
                <p className="text-xs text-muted-foreground">{tr(s.desc)}</p>
              </Link>
            )))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PREVIEW */}
      <section className="section-decor section-code mx-auto max-w-7xl px-4 py-24">
        <Reveal><SectionHead kicker={tr("Sinab ko‘ring")} title={tr("Hisob yaratmasdan mini-dars")} sub={tr("Bu yerda javobingiz hech qayerga saqlanmaydi.")} /></Reveal>
        <MiniDemo />
      </section>

      {/* AUDIENCES */}
      <section className="section-decor section-achieve py-24">
        <BackgroundDecor variant="achieve" />
        <div className="mx-auto grid max-w-7xl gap-6 px-4 lg:grid-cols-3">
          <Audience icon={GraduationCap} title={tr("O‘quvchi tajribasi")} items={["Kunlik missiyalar", "Mavzu bo‘yicha o‘zlashtirish", "Mashqlar tarixi", "Yutuqlar va bosqichlar"]} />
          <Audience icon={Users} title={tr("O‘qituvchi tajribasi")} items={["Test yaratish va tarqatish", "Sinf natijalarini ko‘rish", "Ko‘p xato qilingan savollar", "Qo‘shimcha tushuntirish kerak bo‘lgan mavzular"]} />
          <Audience icon={ShieldCheck} title={tr("Ota-ona tajribasi")} items={["Haftalik o‘qish xulosasi", "Qaysi mavzular tushunilgan", "Muntazamlik ko‘rsatkichi", "Bitta bahoga emas — jarayonga e’tibor"]} />
        </div>
      </section>

      {/* TRUST */}
      <section className="mx-auto max-w-5xl px-4 py-24">
        <Reveal>
          <div className="panel grid gap-8 p-8 md:grid-cols-2 md:p-12">
            <div><span className="chip text-success"><ShieldCheck className="h-3.5 w-3.5" />{tr("Ishonch va maxfiylik")}</span><h2 className="mt-4 text-3xl font-bold">{tr("Ma’lumotlaringiz — sizniki")}</h2></div>
            <div className="space-y-4 text-sm text-muted-foreground">
              <p><b className="text-foreground">{tr("Demo rejimda:")}</b>{tr(" ism, tanlangan fanlar, test natijalari va sozlamalar faqat brauzeringizda (localStorage) saqlanadi. Hech narsa serverga yuborilmaydi.")}</p>
              <p><b className="text-foreground">{tr("Production’da:")}</b>{tr(" minimal ma’lumot to‘plash, ota-ona roziligi, rolga asoslangan kirish, shifrlash, saqlash muddati siyosati va O‘zbekiston qonunchiligiga muvofiqlik.")}</p>
              <p>{tr("AI javoblari xato bo‘lishi mumkin — muhim ma’lumotlarni o‘qituvchi yoki darslik bilan tekshiring.")}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* PRICING */}
      <section className="bg-surface py-24"><div className="mx-auto max-w-7xl px-4"><SectionHead kicker={tr("Narxlar")} title={tr("Har kim uchun tarif")} /><div className="mt-12"><PricingTable /></div></div></section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-24">
        <SectionHead kicker={tr("FAQ")} title={tr("Ko‘p beriladigan savollar")} />
        <Accordion type="single" collapsible className="mt-10">
          {tr([
            ["AI tushuntirishlari qanday ishlaydi?", "Hozirgi demo’da AI ustoz oldindan tayyorlangan, aniq belgilangan javoblar bilan ishlaydi (simulyatsiya). Haqiqiy AI xizmati ulanganda savol server orqali til modeliga yuboriladi va javob tanlangan tushuntirish uslubida qaytadi."],
            ["Platforma bepulmi?", "Ha, Free tarifi asosiy darslar, testlar va progressni o‘z ichiga oladi. Xavfsizlik va qulaylik funksiyalari hech qachon pullik bo‘lmaydi."],
            ["Progress qanday hisoblanadi?", "Har bir javob yoziladi. Mavzu ko‘rsatkichi umumiy aniqlik va so‘nggi 5 ta javob asosida hisoblanadi. Bu taxminiy baho — qobiliyat o‘lchovi emas."],
            ["O‘qituvchilar foydalana oladimi?", "Ha. O‘qituvchi studiyasida sinf yaratish, test tuzish, topshiriq berish va sinf tahlilini ko‘rish mumkin."],
            ["O‘quvchi ma’lumotlari himoyalanganmi?", "Demo’da ma’lumot faqat qurilmangizda. Production versiyada shifrlash, rolga asoslangan kirish va ota-ona roziligi talab qilinadi."],
            ["Internetsiz nima ishlaydi?", "Sahifa yuklangandan keyin demo darslar, testlar va xatolar detektivi internetsiz ham ishlaydi, chunki ma’lumotlar qurilmada."],
          ].map(([q, a], i) => (
            <AccordionItem key={q} value={`f${i}`}><AccordionTrigger className="text-left font-bold">{tr(q)}</AccordionTrigger><AccordionContent className="text-muted-foreground">{tr(a)}</AccordionContent></AccordionItem>
          )))}
        </Accordion>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-brand p-10 text-center text-primary-foreground shadow-glow md:p-16">
          <div aria-hidden className="cta-glow" />
          <h2 className="text-3xl font-bold md:text-5xl">{tr("Bugun boshlang. Ertaga kuchliroq bo‘ling.")}</h2>
          <Link to="/royxat" className="btn mt-8 bg-background px-7 py-3 text-base text-foreground hover:opacity-90">{tr("Bilim sari birinchi qadam ")}<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </SiteLayout>
  );
}

function Audience({ icon: I, title, items }: { icon: typeof Users; title: string; items: string[] }) {
 const { t: tr, dateLocale } = useLocale();
  return (
    <Reveal>
      <div className="panel h-full p-8">
        <I className="h-8 w-8 text-cyan" />
        <h3 className="mt-5 text-2xl font-bold">{tr(title)}</h3>
        <ul className="mt-5 space-y-3">{tr(items.map((i) => <li key={i} className="flex gap-2 text-muted-foreground"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />{tr(i)}</li>))}</ul>
      </div>
    </Reveal>
  );
}

function MiniDemo() {
 const { t: tr, dateLocale } = useLocale();
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const opts = ["2/6", "3/4", "2/4"];
  const steps = ["1/2 + 1/4 ni hisoblaymiz.", "Umumiy maxraj — 4. Demak 1/2 = 2/4.", "2/4 + 1/4 = 3/4. Suratlarni qo‘shamiz, maxraj o‘zgarmaydi."];
  return (
    <div className="mt-12 grid gap-6 lg:grid-cols-2">
      <div className="panel p-8">
        <span className="chip">{tr("Matematika · Kasrlar")}</span>
        <h3 className="mt-4 font-sans text-xl font-bold">{tr("Bosqichma-bosqich tushuntirish")}</h3>
        <ol className="mt-5 space-y-3">
          {tr(steps.slice(0, step + 1).map((s, i) => <li key={i} className="animate-rise flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/20 text-sm font-bold text-primary">{tr(i + 1)}</span><span>{tr(s)}</span></li>))}
        </ol>
        <button className="btn btn-ghost mt-6" disabled={step >= 2} onClick={() => setStep(step + 1)}>{tr("Keyingi qadam")}</button>
      </div>
      <div className="panel p-8">
        <h3 className="font-sans text-xl font-bold">{tr("Endi o‘zingiz: 1/2 + 1/4 = ?")}</h3>
        <div className="mt-5 grid gap-2">
          {tr(opts.map((o, i) => (
            <button key={o} onClick={() => setPick(i)} className={`flex items-center justify-between rounded-xl border p-4 text-left font-semibold ${pick === i ? (i === 1 ? "border-success bg-success/10" : "border-destructive bg-destructive/10") : "bg-background"}`}>
              {tr(o)}{tr(pick === i && (i === 1 ? <span className="flex items-center gap-1 text-success"><Check className="h-4 w-4" />{tr("To‘g‘ri")}</span> : <span className="flex items-center gap-1 text-destructive"><X className="h-4 w-4" />{tr("Xato")}</span>))}
            </button>
          )))}
        </div>
        {tr(pick !== null && pick !== 1 && <p role="status" className="mt-4 text-sm text-muted-foreground">{tr("💡 Nima uchun xato? Maxrajlarni qo‘shib bo‘lmaydi — avval umumiy maxrajga keltiring. Kabinetda bu xato «Xatolar detektivi»ga tushadi.")}</p>)}
        {tr(pick === 1 && <p role="status" className="mt-4 text-sm text-success">{tr("Zo‘r! Kabinetda bunday javoblar bilim xaritangizni yangilaydi.")}</p>)}
      </div>
    </div>
  );
}
