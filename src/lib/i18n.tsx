"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { LOCALE_COOKIE, type Locale } from "./site";

/** Bilingual value: every piece of content exists in Arabic + English. */
export type L<T> = { ar: T; en: T };

type LangContextValue = {
  lang: Locale;
  isAr: boolean;
  dir: "rtl" | "ltr";
  setLang: (lang: Locale) => void;
  toggle: () => void;
  /** Pick the current language from a bilingual value. */
  tr: <T>(value: L<T>) => T;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({
  initialLang,
  children,
}: {
  initialLang: Locale;
  children: ReactNode;
}) {
  const [lang, setLangState] = useState<Locale>(initialLang);
  const router = useRouter();

  useEffect(() => {
    // Keep <html lang/dir> in sync with the active language.
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback(
    (next: Locale) => {
      setLangState(next);
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      // Refresh server-rendered metadata (titles) without a full reload.
      router.refresh();
    },
    [router],
  );

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      isAr: lang === "ar",
      dir: lang === "ar" ? "rtl" : "ltr",
      setLang,
      toggle: () => setLang(lang === "ar" ? "en" : "ar"),
      tr: <T,>(v: L<T>) => v[lang],
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
