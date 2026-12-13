import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Copy } from "./types";
import { DEFAULT_LOCALE, getCopy, pickLocale } from "./locales";

const STORAGE_KEY = "psp-lang";

type Ctx = { lang: string; t: Copy; setLang: (code: string) => void };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  // Static HTML is rendered in Portuguese; the browser's language is applied after load.
  const [lang, setLangState] = useState(DEFAULT_LOCALE);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      saved = null;
    }
    setLangState(pickLocale(navigator.languages ?? [navigator.language], saved));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  }, [lang]);

  const setLang = useCallback((code: string) => {
    setLangState(code);
    try {
      window.localStorage.setItem(STORAGE_KEY, code);
    } catch {
      /* storage unavailable: choice lasts for this visit */
    }
  }, []);

  const value = useMemo(() => ({ lang, t: getCopy(lang), setLang }), [lang, setLang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): Ctx {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
