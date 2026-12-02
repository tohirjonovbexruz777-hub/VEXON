import { useLocale } from "@/lib/locale";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { AuthCard, DemoPanel } from "@/components/AuthCard";
import { cloudSignIn } from "@/lib/cloud";

export const Route = createFileRoute("/kirish")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Kirish — VEXON" }, { name: "description", content: "VEXON hisobingizga kiring yoki demo rejimni sinab ko‘ring." },
    { property: "og:title", content: "Kirish — VEXON" }, { property: "og:description", content: "Hisobingizga kiring." },
  ] }),
  component: Login,
});

const schema = z.object({ email: z.string().trim().email("Email noto‘g‘ri"), password: z.string().min(6, "Kamida 6 belgi") });

function Login() {
 const { t: tr, dateLocale } = useLocale();
  const navigate = useNavigate();
  const [f, setF] = useState({ email: "", password: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = schema.safeParse(f);
    if (!r.success) { setErr(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message]))); return; }
    setBusy(true); setErr({});
    try { const u = await cloudSignIn(r.data.email, r.data.password); navigate({ to: u.onboarded ? "/app" : "/onboarding" }); }
    catch (x) { setErr({ form: (x as Error).message }); } finally { setBusy(false); }
  }
  return (
    <AuthCard title={tr("Xush kelibsiz")} sub={tr("Hisobingizga kiring va o‘rganishni davom ettiring.")}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label={tr("Email")} error={err["email"]}><input className="field" type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={!!err["email"]} /></Field>
        <Field label={tr("Parol")} error={err["password"]}><input className="field" type="password" autoComplete="current-password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} aria-invalid={!!err["password"]} /></Field>
        {tr(err["form"] && <p role="alert" className="rounded-lg bg-destructive/15 p-3 text-sm text-destructive">{tr(err["form"])}</p>)}
        <button className="btn btn-primary w-full" disabled={busy}>{tr(busy ? "Tekshirilmoqda…" : "Kirish")}</button>
        <div className="flex justify-between text-sm"><Link to="/parol-tiklash" className="text-cyan hover:underline">{tr("Parolni unutdingizmi?")}</Link><Link to="/royxat" className="text-muted-foreground hover:text-foreground">{tr("Ro‘yxatdan o‘tish")}</Link></div>
      </form>
      <div className="mt-10 lg:hidden"><DemoPanel /></div>
    </AuthCard>
  );
}

function Field({ label, error, children }: { label: string; error?: string | undefined; children: React.ReactNode }) {
 const { t: tr, dateLocale } = useLocale();
  return (
    <label className="block"><span className="mb-1.5 block text-sm font-semibold">{tr(label)}</span>{tr(children)}{tr(error && <span role="alert" className="mt-1 block text-sm text-destructive">{tr(error)}</span>)}</label>
  );
}
