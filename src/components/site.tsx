import { useIsAdmin } from "@/lib/cloud";
import { useLocale } from "@/lib/locale";
import { Link, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Menu, X, Moon, Sun, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LanguageSelect } from "@/components/LanguageSelect";
import { BrandMark } from "@/components/BrandMark";
import { useStore, setState, demoLogin } from "@/lib/store";

export function Logo() {
 const { t: tr, dateLocale } = useLocale();
  return (
    <Link to="/" className="flex items-center gap-2.5 font-display text-lg font-bold leading-none" aria-label={tr("VEXON bosh sahifa")}>
      <BrandMark className="h-9 w-9 shrink-0" />
      <span className="whitespace-nowrap">VEX<span className="text-gradient">ON</span></span>
    </Link>
  );
}

export function ThemeToggle() {
 const { t: tr, dateLocale } = useLocale();
  const theme = useStore((s) => s.theme);
  return (
    <button className="btn btn-ghost px-3" aria-label={tr(theme === "dark" ? "Yorug‘ rejim" : "Qorong‘i rejim")} onClick={() => setState((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }))}>
      {tr(theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />)}
    </button>
  );
}

const nav = [
  { to: "/", label: "Bosh sahifa" },
  { to: "/imkoniyatlar", label: "Imkoniyatlar" },
  { to: "/fanlar", label: "Fanlar" },
  { to: "/musobaqalar", label: "Musobaqalar" },
  { to: "/narxlar", label: "Narxlar" },
  { to: "/biz-haqimizda", label: "Biz haqimizda" },
] as const;

export function SiteHeader() {
 const { t: tr, locale } = useLocale();
  const navigate = useNavigate();
  const adminLabel = locale === "ru" ? "Админ-панель" : locale === "en" ? "Admin panel" : "Admin panel";
  const [open, setOpen] = useState(false);
  const user = useStore((s) => s.user);
  const isAdmin = useIsAdmin();
  return (
    <header className="sticky top-0 z-50 glass border-x-0 border-t-0">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label={tr("Asosiy")}>
          {tr(nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="rounded-lg px-3 py-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground data-[status=active]:bg-elevated data-[status=active]:text-foreground">{tr(n.label)}</Link>
          )))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSelect />
          <ThemeToggle />
          {isAdmin && <Button variant="ghost" size="icon" aria-label={adminLabel} title={adminLabel} onClick={() => navigate({ to: "/app/admin" })}><ShieldCheck /></Button>}
          {tr(user ? (
            <Link to="/app" className="btn btn-primary hidden sm:inline-flex">{tr("Kabinet")}</Link>
          ) : (
            <>
              <Link to="/kirish" className="btn btn-ghost hidden sm:inline-flex">{tr("Kirish")}</Link>
              <Link to="/royxat" className="btn btn-primary hidden sm:inline-flex">{tr("Bepul boshlash")}</Link>
            </>
          ))}
          <button className="btn btn-ghost px-3 lg:hidden" aria-expanded={open} aria-label={tr("Menyu")} onClick={() => setOpen(!open)}>{tr(open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />)}</button>
        </div>
      </div>
      {tr(open && (
        <nav className="border-t px-4 pb-4 lg:hidden" aria-label={tr("Mobil")}>
          {tr(nav.map((n) => <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 font-semibold">{tr(n.label)}</Link>))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link to="/kirish" className="btn btn-ghost">{tr("Kirish")}</Link>
            <Link to="/royxat" className="btn btn-primary">{tr("Bepul boshlash")}</Link>
          </div>
        </nav>
      ))}
    </header>
  );
}

export function SiteFooter() {
 const { t: tr, dateLocale } = useLocale();
  const cols = [
    { h: "Mahsulot", l: [["/imkoniyatlar", "Imkoniyatlar"], ["/narxlar", "Narxlar"], ["/demo", "Hakamlar uchun demo"]] },
    { h: "O‘quv resurslari", l: [["/fanlar", "Fanlar kutubxonasi"], ["/musobaqalar", "Bilim arenasi"]] },
    { h: "O‘qituvchilar", l: [["/imkoniyatlar", "O‘qituvchi studiyasi"], ["/narxlar", "Teacher tarifi"]] },
    { h: "Huquqiy", l: [["/maxfiylik", "Maxfiylik siyosati"], ["/shartlar", "Foydalanish shartlari"]] },
  ] as const;
  return (
    <footer className="border-t bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-6">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-sm font-bold text-foreground">{tr("Bilim. Texnologiya. Kelajak.")}</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">{tr("Bilimni yodlama. Tushun. Rivojlan. G‘alaba qozon.")}</p>
          <p className="mt-4 text-sm text-muted-foreground">{tr("Aloqa: ")}<span className="text-foreground">{tr("hello@vexon.uz (namuna manzil)")}</span></p>
        </div>
        {tr(cols.map((c) => (
          <div key={c.h}>
            <h4 className="text-sm font-bold">{tr(c.h)}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {tr(c.l.map(([to, l]) => <li key={l}><Link to={to} className="hover:text-foreground">{tr(l)}</Link></li>))}
            </ul>
          </div>
        )))}
      </div>
      <p className="border-t py-5 text-center text-xs text-muted-foreground">{tr("© 2026 VEXON — hackathon prototipi. Demo ma’lumotlar faqat shu qurilmada saqlanadi.")}</p>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
 const { t: tr, dateLocale } = useLocale();
  return (<div className="site-shell"><SiteHeader /><main id="main">{tr(children)}</main><SiteFooter /></div>);
}

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string; delay?: number }) {
 const { t: tr, dateLocale } = useLocale();
  return <div className={className}>{tr(children)}</div>;
}

export function SectionHead({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
 const { t: tr, dateLocale } = useLocale();
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="chip text-cyan">{tr(kicker)}</span>
      <h2 className="mt-4 text-3xl font-bold md:text-4xl">{tr(title)}</h2>
      {tr(sub && <p className="mt-4 text-muted-foreground">{tr(sub)}</p>)}
    </div>
  );
}

export function DemoBadge({ children = "Demo ma’lumot" }: { children?: ReactNode }) {
 const { t: tr, dateLocale } = useLocale();
  return <span className="chip border-warm/40 text-warm">● {tr(children)}</span>;
}

export function useDemoEnter() {
  const navigate = useNavigate();
  return (role: "student" | "teacher" | "parent" | "admin" = "student") => {
    demoLogin(role);
    navigate({ to: role === "teacher" ? "/app/oqituvchi" : role === "parent" ? "/app/ota-ona" : role === "admin" ? "/app/admin" : "/app" });
  };
}

export function PageHero({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
 const { t: tr, dateLocale } = useLocale();
  return (
    <section className="public-page-hero relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 py-20 text-center">
        <span className="chip text-cyan">{tr(kicker)}</span>
        <h1 className="mt-5 text-4xl font-bold md:text-5xl">{tr(title)}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{tr(sub)}</p>
      </div>
    </section>
  );
}
