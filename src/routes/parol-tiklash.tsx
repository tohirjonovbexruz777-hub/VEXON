import { useLocale } from "@/lib/locale";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { AuthCard } from "@/components/AuthCard";

export const Route = createFileRoute("/parol-tiklash")({
  head: () => ({ meta: [
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    { title: "Parolni tiklash — VEXON" }, { name: "description", content: "VEXON parolini tiklash." },
    { property: "og:title", content: "Parolni tiklash — VEXON" }, { property: "og:description", content: "Parolni tiklash sahifasi." },
  ] }),
  component: () => {
 const { t: tr, dateLocale } = useLocale();
    const [email, setEmail] = useState(""); const [sent, setSent] = useState(false); const [err, setErr] = useState("");
    return (
      <AuthCard title={tr("Parolni tiklash")} sub={tr("Emailingizni kiriting.")}>
        {tr(sent ? (
          <div role="status" className="panel p-6"><p className="font-bold">{tr("So‘rov qabul qilindi (demo)")}</p><p className="mt-2 text-sm text-muted-foreground">{tr("Demo rejimda email yuborilmaydi. Production’da tiklash havolasi xavfsiz server orqali yuboriladi.")}</p><Link to="/kirish" className="btn btn-ghost mt-4">{tr("Kirishga qaytish")}</Link></div>
        ) : (
          <form className="space-y-4" noValidate onSubmit={(e) => { e.preventDefault(); if (!z.string().email().safeParse(email.trim()).success) return setErr("Email noto‘g‘ri"); setSent(true); }}>
            <label className="block"><span className="mb-1.5 block text-sm font-semibold">{tr("Email")}</span><input className="field" type="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!err} />{tr(err && <span role="alert" className="mt-1 block text-sm text-destructive">{tr(err)}</span>)}</label>
            <button className="btn btn-primary w-full">{tr("Havola yuborish")}</button>
          </form>
        ))}
      </AuthCard>
    );
  },
});
