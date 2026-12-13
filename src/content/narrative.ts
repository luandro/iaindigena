import type { Copy, DeepPartial } from "./types";

const files = import.meta.glob<string>("./narrative/*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
const sectionKeys = new Set([
  "invitation",
  "body",
  "before",
  "after",
  "questions",
  "closing",
  "summary",
  "full",
  "intro",
  "allIntro",
  "disclaimer",
]);

/** Stable section names are independent of translated visible headings. */
export function parseNarrative(source: string): Record<string, string[]> {
  const sections: Record<string, string[]> = {};
  let key = "";
  let lines: string[] = [];
  const flush = () => {
    if (key)
      sections[key] = lines
        .join("\n")
        .trim()
        .split(/\n\s*\n/)
        .filter((block) => block.trim());
    lines = [];
  };
  for (const line of source.replace(/\r\n/g, "\n").split("\n")) {
    const heading = /^## ([a-z][a-zA-Z]*)\s*$/.exec(line);
    if (heading?.[1] && sectionKeys.has(heading[1])) {
      flush();
      key = heading[1];
      if (Object.hasOwn(sections, key)) throw new Error(`Duplicate narrative section: ${key}`);
    } else if (key) lines.push(line);
  }
  flush();
  return sections;
}

export function narrativeSections(locale: string, name: string): Record<string, string[]> {
  const basePath = `./narrative/pt-br/${name}.md`;
  const baseSource = files[basePath];
  if (baseSource === undefined) throw new Error(`Missing Portuguese narrative: ${name}`);
  const translated = files[`./narrative/${locale === "pt" ? "pt-br" : locale}/${name}.md`];
  return mergeNarrative(baseSource, translated);
}

export function mergeNarrative(baseSource: string, translated?: string): Record<string, string[]> {
  const base = parseNarrative(baseSource);
  if (translated === undefined) return base;
  const result = { ...base };
  for (const [key, blocks] of Object.entries(parseNarrative(translated))) {
    if (blocks.length) result[key] = blocks;
  }
  return result;
}

/** Keep prose out of the typed labels while preserving the existing display contract. */
export function withNarrative<T extends DeepPartial<Copy>>(
  locale: string,
  labels: T,
): T & DeepPartial<Copy> {
  const section = (name: string) => narrativeSections(locale, name);
  const text = (name: string, key: string) => section(name)[key]?.join("\n\n") ?? "";
  const chapter = (name: keyof Copy["chapters"]) => ({
    ...labels.chapters?.[name],
    before: section(name)["before"] ?? [],
    after: section(name)["after"] ?? [],
    questions: section(name)["questions"] ?? [],
    ...(section(name)["closing"]?.length ? { closing: text(name, "closing") } : {}),
  });
  const method = (name: "psp" | "project" | "meeting") => ({
    ...labels.method?.[name],
    summary: text(`method-${name}`, "summary"),
    full: section(`method-${name}`)["full"] ?? [],
  });
  return {
    ...labels,
    hero: { ...labels.hero, invitation: text("hero", "invitation") },
    about: { ...labels.about, body: text("about", "body") },
    chapters: {
      ecologia: chapter("ecologia"),
      bemviver: chapter("bemviver"),
      soberania: chapter("soberania"),
      conversa: chapter("conversa"),
    },
    method: {
      ...labels.method,
      intro: text("method", "intro"),
      psp: method("psp"),
      project: method("project"),
      meeting: method("meeting"),
    },
    blog: { ...labels.blog, intro: text("blog", "intro"), allIntro: text("blog", "allIntro") },
    readings: {
      ...labels.readings,
      intro: text("readings", "intro"),
      disclaimer: text("readings", "disclaimer"),
    },
  } as T & DeepPartial<Copy>;
}
