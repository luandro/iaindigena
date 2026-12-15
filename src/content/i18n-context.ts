import { createContext } from "react";
import type { Copy } from "./types";

export type I18nContextValue = {
  lang: string;
  t: Copy;
  setLang: (code: string) => void;
};

/**
 * Keep the context identity independent of locale and provider updates.
 * Runtime content imports here would recreate the context during hot updates.
 */
export const I18nContext = createContext<I18nContextValue | null>(null);
