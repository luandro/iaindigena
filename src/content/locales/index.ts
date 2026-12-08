import type { Copy, DeepPartial } from "../types";
import { pt } from "./pt";
import { en } from "./en";
import { es } from "./es";
import { indigenaModelo } from "./indigena-modelo";

export type LocaleEntry = {
  /** BCP-47 code, e.g. "pt", "en", "gn" (Guarani), "yrl" (Nheengatu). */
  code: string;
  /** Name shown in the language switcher, written in the language itself. */
  label: string;
  /** Only enabled languages appear in the switcher. */
  enabled: boolean;
  dict: DeepPartial<Copy>;
};

/**
 * Every language the site knows. Portuguese must stay first: it is the source and the fallback.
 * Indigenous-language slots stay disabled until a community fills them in.
 */
export const LOCALES: LocaleEntry[] = [
  { code: "pt", label: "Português", enabled: true, dict: pt },
  { code: "en", label: "English", enabled: true, dict: en },
  { code: "es", label: "Español", enabled: true, dict: es },
  // Indigenous-language slots — fill in, set a real code and enable:
  { code: "ind-1", label: "Língua indígena 1", enabled: false, dict: indigenaModelo },
  { code: "ind-2", label: "Língua indígena 2", enabled: false, dict: indigenaModelo },
];

export const DEFAULT_LOCALE = "pt";

export const enabledLocales = () => LOCALES.filter((l) => l.enabled);

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Deep-merge a partial translation over the Portuguese base. Arrays and strings replace whole; empty strings are ignored. */
export function mergeCopy<T>(base: T, over: unknown): T {
  if (!isObject(base) || !isObject(over)) {
    if (typeof over === "string" && over.trim() === "") return base;
    if (Array.isArray(over) && over.length === 0) return base;
    return (over === undefined ? base : over) as T;
  }
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(over)) {
    out[key] = mergeCopy((base as Record<string, unknown>)[key], over[key]);
  }
  return out as T;
}

export function getCopy(code: string): Copy {
  const entry = LOCALES.find((l) => l.code === code && l.enabled);
  if (!entry || entry.code === DEFAULT_LOCALE) return pt;
  return mergeCopy(pt, entry.dict);
}

/** Choose the first enabled language matching the browser's preferences; fall back to Portuguese. */
export function pickLocale(preferred: readonly string[], saved?: string | null): string {
  const codes = enabledLocales().map((l) => l.code);
  if (saved && codes.includes(saved)) return saved;
  for (const p of preferred) {
    const lower = p.toLowerCase();
    const exact = codes.find((c) => c === lower);
    if (exact) return exact;
    const base = lower.split("-")[0] ?? "";
    const partial = codes.find((c) => c === base);
    if (partial) return partial;
  }
  return DEFAULT_LOCALE;
}
