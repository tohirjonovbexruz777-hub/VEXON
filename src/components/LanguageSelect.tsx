import { Languages } from "lucide-react";
import { languageOptions, validLocale, useLocale } from "@/lib/locale";
export function LanguageSelect() {
  const { locale, setLocale, t: tr } = useLocale();
  return <label className="flex h-9 shrink-0 items-center gap-1.5 rounded-md border border-input bg-background px-2 text-xs font-bold"><Languages className="h-4 w-4 text-cyan" aria-hidden="true" /><span className="sr-only">{tr("Tilni tanlash")}</span><select value={locale} onChange={e => setLocale(validLocale(e.target.value))} className="w-14 cursor-pointer bg-transparent py-1 text-foreground focus:outline-none">{languageOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>;
}
