import { useLocale } from "@/lib/locale";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { GraduationCap, Presentation, HeartHandshake } from "lucide-react";
import { AuthCard } from "@/components/AuthCard";
import { register, type Role } from "@/lib/store";
import { cloudSignUp } from "@/lib/cloud";

export const Route = createFileRoute("/royxat")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Ro‘yxatdan o‘tish — VEXON" }, { name: "description", content: "Bepul VEXON hisobini yarating." },
    { property: "og:title", content: "Ro‘yxatdan o‘tish — VEXON" }, { property: "og:description", content: "Bepul boshlang." },
  ] }),
  component: Register,
});

const schema = z.object({ name: z.string().trim().min(2, "Ism kamida 2 harf").max(40), email: z.string().trim().email("Email noto‘g‘ri"), password: z.string().min(6, "Kamida 6 belgi").max(72) });

function Register() {
 const { t: tr, dateLocale } = useLocale();
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("student");
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = schema.safeParse(f);
    if (!r.success) { setErr(Object.fromEntries(r.error.issues.map((i) => [i.path[0], i.message]))); return; }
    try { await cloudSignUp(r.data.email, r.data.password, r.data.name, role); await register(r.data.email, r.data.password, r.data.name, role); navigate({ to: "/onboarding" }); }
    catch (x) { setErr({ form: (x as Error).message }); }
  }
  const lab = (l: string, k: keyof typeof f, type = "text") => (
    <label className="block"><span className="mb-1.5 block text-sm font-semibold">{tr(l)}</span>
      <input className="field" type={type} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!err[k]} />
      {tr(err[k] && <span role="alert" className="mt-1 block text-sm text-destructive">{tr(err[k])}</span>)}</label>
  );
  return (
    <AuthCard title={tr("Bepul boshlash")} sub={tr("Bir daqiqada hisob yarating.")}>
      <form onSubmit={submit} className="space-y-4" noValidate>
        <fieldset><legend className="mb-2 text-sm font-semibold">{tr("Siz kimsiz?")}</legend>
          <div className="grid grid-cols-3 gap-2">
            {tr(([["student", GraduationCap, "O‘quvchi"], ["teacher", Presentation, "O‘qituvchi"], ["parent", HeartHandshake, "Ota-ona"]] as const).map(([r, I, l]) => (
              <button type="button" key={r} aria-pressed={role === r} onClick={() => setRole(r)} className={`rounded-xl border p-3 text-sm font-semibold transition ${role === r ? "border-primary bg-primary/15" : "bg-background"}`}><I className="mx-auto mb-1 h-5 w-5" />{tr(l)}</button>
            )))}
          </div>
        </fieldset>
        {tr(lab("Ism", "name"))}{tr(lab("Email", "email", "email"))}{tr(lab("Parol", "password", "password"))}
        {tr(err["form"] && <p role="alert" className="rounded-lg bg-destructive/15 p-3 text-sm text-destructive">{tr(err["form"])}</p>)}
        <button className="btn btn-primary w-full">{tr("Hisob yaratish")}</button>
        <p className="text-xs text-muted-foreground">{tr("Hisobingiz xavfsiz serverda saqlanadi. Emailingizga tasdiqlash xati yuboriladi.")}</p>
        <p className="text-sm text-muted-foreground">{tr("Hisobingiz bormi? ")}<Link to="/kirish" className="text-cyan hover:underline">{tr("Kirish")}</Link></p>
      </form>
    </AuthCard>
  );
}
