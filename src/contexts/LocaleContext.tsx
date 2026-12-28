import { useEffect, useState, type ReactNode } from "react";
import { LocaleContext, type Locale } from "./locale";

const STORAGE_KEY = "rbusiness-locale";

const readInitialLocale = (): Locale => {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors in restricted environments.
  }
  return "en";
};

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);
  const dir: "ltr" | "rtl" = locale === "ar" ? "rtl" : "ltr";
  const isRtl = locale === "ar";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title =
      locale === "ar"
        ? "R Business | استوديو رقمي متميز في عُمان"
        : "R Business | Premium Digital Studio Oman";
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors.
    }
  }, [locale, dir]);

  const setLocale = (next: Locale) => setLocaleState(next);
  const toggleLocale = () => setLocaleState((prev) => (prev === "en" ? "ar" : "en"));

  return (
    <LocaleContext.Provider value={{ locale, dir, isRtl, setLocale, toggleLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}
