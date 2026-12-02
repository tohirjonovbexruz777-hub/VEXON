import { useLocale } from "@/lib/locale";
import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LayoutDashboard, Bot, Camera, ClipboardList, Route as RouteIcon, SearchCheck, Network, Trophy, Award, User, Settings, Presentation, HeartHandshake, ShieldCheck, Code2, Languages, CalendarCheck, LogOut, Menu, X } from "lucide-react";
import { Logo, ThemeToggle, DemoBadge } from "@/components/site";
import { LanguageSelect } from "@/components/LanguageSelect";
import { logout, useStore, type Role } from "@/lib/store";
import { cloudSignOut } from "@/lib/cloud";

export const Route = createFileRoute("/app")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },{ title: "Kabinet — VEXON" }, { name: "description", content: "VEXON shaxsiy o‘quv kabineti." }, { property: "og:title", content: "Kabinet — VEXON" }, { property: "og:description", content: "Shaxsiy o‘quv kabineti." }, { name: "robots", content: "noindex" }] }),
  component: AppLayout,
});

type Item = { to: string; label: string; icon: typeof Bot };
const student: Item[] = [
  { to: "/app", label: "Umumiy ko‘rinish", icon: LayoutDashboard },
  { to: "/app/ustoz", label: "AI ustoz", icon: Bot },
  { to: "/app/vazifalar", label: "Uy vazifalari", icon: Camera },
  { to: "/app/testlar", label: "Testlar", icon: ClipboardList },
  { to: "/app/yol", label: "O‘quv yo‘lim", icon: RouteIcon },
  { to: "/app/xatolar", label: "Xatolarim", icon: SearchCheck },
  { to: "/app/xarita", label: "Bilim xaritasi", icon: Network },
  { to: "/app/kod", label: "Kod maydoni", icon: Code2 },
  { to: "/app/lugat", label: "Lug‘at", icon: Languages },
  { to: "/app/reja", label: "Rejalashtiruvchi", icon: CalendarCheck },
  { to: "/app/arena", label: "Musobaqalar", icon: Trophy },
  { to: "/app/yutuqlar", label: "Yutuqlar", icon: Award },
];
const tail: Item[] = [{ to: "/app/profil", label: "Profil", icon: User }, { to: "/app/sozlamalar", label: "Sozlamalar", icon: Settings }];
const byRole: Record<Role, Item[]> = {
  student: [...student, ...tail],
  teacher: [{ to: "/app/oqituvchi", label: "O‘qituvchi studiyasi", icon: Presentation }, { to: "/app/testlar", label: "Testlar", icon: ClipboardList }, { to: "/app/ustoz", label: "AI ustoz", icon: Bot }, ...tail],
  parent: [{ to: "/app/ota-ona", label: "Farzandim", icon: HeartHandshake }, { to: "/app/xarita", label: "Bilim xaritasi", icon: Network }, ...tail],
  admin: [{ to: "/app/admin", label: "Administrator", icon: ShieldCheck }, { to: "/app/oqituvchi", label: "O‘qituvchi studiyasi", icon: Presentation }, ...tail],
};

function AppLayout() {
 const { t: tr, dateLocale } = useLocale();
  const user = useStore((s) => s.user);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  useEffect(() => setReady(true), []);
  if (!ready) return <div className="grid min-h-screen place-items-center text-muted-foreground" role="status">{tr("Yuklanmoqda…")}</div>;
  if (!user) return (
    <main id="main" className="grid min-h-screen place-items-center bg-hero px-4">
      <div className="panel max-w-md p-8 text-center"><Logo /><h1 className="mt-6 text-2xl font-bold">{tr("Kabinetga kirish kerak")}</h1><p className="mt-2 text-muted-foreground">{tr("Hisobingizga kiring yoki demo rejimni oching.")}</p><div className="mt-6 flex justify-center gap-2"><Link to="/kirish" className="btn btn-primary">{tr("Kirish")}</Link><Link to="/demo" className="btn btn-ghost">{tr("Demo")}</Link></div></div>
    </main>
  );
  const items = byRole[user.role];
  const nav = (
    <nav className="space-y-1" aria-label={tr("Kabinet")}>
      {tr(items.map(({ to, label, icon: I }) => (
        <Link key={to} to={to} onClick={() => setOpen(false)} activeOptions={{ exact: to === "/app" }} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-muted-foreground transition hover:bg-sidebar-accent hover:text-foreground data-[status=active]:bg-primary/15 data-[status=active]:text-foreground">
          <I className="h-4 w-4" />{tr(label)}
        </Link>
      )))}
    </nav>
  );
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 overflow-y-auto border-r bg-sidebar p-4 transition-transform lg:sticky lg:top-0 lg:h-screen lg:w-auto lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-6 flex items-center justify-between"><Logo /><button className="lg:hidden" aria-label={tr("Yopish")} onClick={() => setOpen(false)}><X /></button></div>
        {tr(nav)}
        <button onClick={() => { void cloudSignOut(); logout(); navigate({ to: "/", replace: true }); }} className="mt-6 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-muted-foreground hover:text-destructive"><LogOut className="h-4 w-4" />{tr("Chiqish")}</button>
      </aside>
      {tr(open && <div className="fixed inset-0 z-40 bg-background/70 lg:hidden" onClick={() => setOpen(false)} />)}
      <div className="workspace-background min-w-0">
        <header className="sticky top-0 z-30 glass flex h-16 items-center justify-between gap-3 border-x-0 border-t-0 px-4 md:px-8">
          <button className="btn btn-ghost px-3 lg:hidden" aria-label={tr("Menyu")} onClick={() => setOpen(true)}><Menu className="h-4 w-4" /></button>
          <div className="hidden items-center gap-2 sm:flex">{tr(user.demo && <DemoBadge>{tr("Demo rejim · ")}{tr(user.role)}</DemoBadge>)}</div>
          <div className="flex items-center gap-3"><LanguageSelect /><ThemeToggle /><Link to="/app/profil" className="flex items-center gap-2 text-sm font-bold"><span className="grid h-9 w-9 place-items-center rounded-full bg-elevated text-lg">{tr(user.avatar)}</span><span className="hidden sm:inline">{tr(user.name)}</span></Link></div>
        </header>
        <main id="main" className="mx-auto max-w-6xl p-4 md:p-8"><Outlet /></main>
      </div>
    </div>
  );
}
