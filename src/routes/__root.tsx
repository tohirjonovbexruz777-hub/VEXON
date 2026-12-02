import { useLocale } from "@/lib/locale";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { useStore, subscribe } from "@/lib/store";
import { scheduleSync } from "@/lib/cloud";
import { Toaster } from "@/components/ui/sonner";
import { LocaleProvider } from "@/lib/locale";
import { BookNavigation } from "@/components/BookNavigation";

function NotFoundComponent() {
 const { t: tr, dateLocale } = useLocale();
  return (
    <div className="flex min-h-screen items-center justify-center bg-hero px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">{tr("Sahifa topilmadi")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{tr("Bu sahifa mavjud emas yoki ko‘chirilgan.")}</p>
        <Link to="/" className="btn btn-primary mt-6">{tr("Bosh sahifaga")}</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
 const { t: tr, dateLocale } = useLocale();
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">{tr("Sahifa yuklanmadi")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{tr("Nimadir xato ketdi. Qayta urinib ko‘ring.")}</p>
        <div className="mt-6 flex justify-center gap-2">
          <button className="btn btn-primary" onClick={() => { router.invalidate(); reset(); }}>{tr("Qayta urinish")}</button>
          <a href="/" className="btn btn-ghost">{tr("Bosh sahifa")}</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "VEXON — shaxsiy AI ustoz" },
      { name: "description", content: "O‘zbekiston o‘quvchilari uchun shaxsiy AI ustoz, aqlli testlar va xatolar tahlili." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "alternate icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@500;700&family=JetBrains+Mono:wght@500&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
 const { t: tr, dateLocale } = useLocale();
  return (
    <html lang="uz">
      <head><HeadContent /></head>
      <body>{tr(children)}<Scripts /></body>
    </html>
  );
}

function ThemeSync() {
  const theme = useStore((s) => s.theme);
  useEffect(() => { document.documentElement.classList.toggle("light", theme === "light"); }, [theme]);
  useEffect(() => { scheduleSync(); return subscribe(scheduleSync); }, []);
  return null;
}

function RootComponent() {
 const { t: tr, dateLocale } = useLocale();
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LocaleProvider>
      <ThemeSync />
      <BookNavigation />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn btn-primary">{tr("Asosiy kontentga o‘tish")}</a>
      <Outlet />
      <Toaster />
      </LocaleProvider>
    </QueryClientProvider>
  );
}
