import { useLocale } from "@/lib/locale";
import type { ReactNode } from "react";

export function PageTitle({ title, sub, right }: { title: string; sub?: string; right?: ReactNode }) {
 const { t: tr, dateLocale } = useLocale();
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div><h1 className="text-2xl font-bold md:text-3xl">{tr(title)}</h1>{tr(sub && <p className="mt-2 text-muted-foreground">{tr(sub)}</p>)}</div>{tr(right)}
    </div>
  );
}
export function Stat({ label, value, hint, tone = "text-foreground" }: { label: string; value: ReactNode; hint?: string; tone?: string }) {
 const { t: tr, dateLocale } = useLocale();
  return <div className="panel p-5"><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{tr(label)}</p><p className={`mt-2 font-display text-3xl font-bold ${tone}`}>{tr(value)}</p>{tr(hint && <p className="mt-1 text-xs text-muted-foreground">{tr(hint)}</p>)}</div>;
}
export function Bar({ value, label }: { value: number; label: string }) {
 const { t: tr, dateLocale } = useLocale();
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm"><span className="font-semibold">{tr(label)}</span><span className="text-muted-foreground">{tr(value)}%</span></div>
      <div className="h-2 overflow-hidden rounded-full bg-elevated" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-label={tr(label)}><div className="h-full rounded-full bg-brand animate-grow" style={{ width: `${value}%` }} /></div>
    </div>
  );
}
export function Empty({ children }: { children: ReactNode }) {
 const { t: tr, dateLocale } = useLocale();
  return <div className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">{tr(children)}</div>;
}
