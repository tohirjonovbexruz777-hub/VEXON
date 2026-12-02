import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations } from "@/lib/translations";
export type Locale = "uz" | "ru" | "en";
export const languageOptions = [{ value: "uz", label: "UZB" }, { value: "ru", label: "RUS" }, { value: "en", label: "ENG" }] as const;
export function validLocale(value: unknown): Locale { return value === "ru" || value === "en" ? value : "uz"; }
export function translate(text: string, locale: Locale): string {
  if (locale === "uz") return text;
  const trimmed = text.trim(); const entry = translations[trimmed]?.[locale];
  if (entry) return text.replace(trimmed, entry);
  if (/^\d+-sinf$/.test(trimmed)) return text.replace(trimmed, locale === "ru" ? `${trimmed.split("-")[0]} класс` : `Grade ${trimmed.split("-")[0]}`);
  return text;
}
const Context = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({ locale: "uz", setLocale: () => {} });
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, update] = useState<Locale>("uz");
  useEffect(() => { try { update(validLocale(localStorage.getItem("it-avlod-language"))); } catch { /* unavailable storage */ } }, []);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const setLocale = (value: Locale) => { update(value); try { localStorage.setItem("it-avlod-language", value); } catch { /* unavailable storage */ } };
  return <Context.Provider value={{ locale, setLocale }}>{children}</Context.Provider>;
}
export function useLocale() {
  const { locale, setLocale } = useContext(Context);
  const t = <T,>(value: T): T => typeof value === "string" ? translate(value, locale) as T : value;
  return { locale, setLocale, t, dateLocale: locale === "uz" ? "uz-UZ" : locale === "ru" ? "ru-RU" : "en-US" };
}
