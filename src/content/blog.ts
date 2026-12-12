import { marked, Renderer } from "marked";
import { withBase } from "@/lib/base-url";
export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  author: string;
  language: string;
  tags: string[];
  sample: boolean;
  cover: string;
  html: string;
};
const renderer = new Renderer();
renderer.html = () => "";
renderer.link = function ({ href, tokens }) {
  const text = this.parser.parseInline(tokens);
  const safe = /^(https:\/\/|\/[^/]|#)/.test(href);
  const escaped = withBase(href)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
  return safe ? `<a href="${escaped}" rel="noopener noreferrer">${text}</a>` : text;
};
renderer.image = ({ href, text }) =>
  /^\/(?!\/)/.test(href)
    ? `<img src="${withBase(href).replace(/"/g, "&quot;").replace(/</g, "&lt;")}" alt="${text.replace(/"/g, "&quot;").replace(/</g, "&lt;")}" loading="lazy">`
    : "";
export function parsePost(source: string, slug: string): Post {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
  if (!match?.[1] || !match[2]) throw new Error(`Invalid markdown post: ${slug}`);
  const meta: Record<string, unknown> = {};
  for (const line of match[1].split("\n")) {
    const at = line.indexOf(":");
    if (at < 0) continue;
    const key = line.slice(0, at).trim();
    const value = line.slice(at + 1).trim();
    try {
      meta[key] = JSON.parse(value);
    } catch {
      meta[key] = value;
    }
  }
  const string = (key: string, fallback = "") =>
    typeof meta[key] === "string" ? meta[key] : fallback;
  const date = string("date");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Invalid post date: ${slug}`);
  return {
    slug,
    title: string("title", slug),
    date,
    excerpt: string("excerpt"),
    author: string("author", "Equipe PSP"),
    language: string("language", "pt"),
    tags: Array.isArray(meta["tags"])
      ? meta["tags"].filter((tag): tag is string => typeof tag === "string")
      : [],
    sample: meta["sample"] === true,
    cover: string("cover"),
    html: marked.parse(match[2], { renderer, async: false }),
  };
}
const files = import.meta.glob<string>("./posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
export const posts = Object.entries(files).map(([path, source]) =>
  parsePost(source, path.split("/").at(-1)?.replace(/\.md$/, "") ?? "post"),
);
export function orderedPosts(input: Post[], lang: string, limit?: number) {
  const localized = input.filter((p) => p.language === lang);
  const selected = localized.length ? localized : input.filter((p) => p.language === "pt");
  return [...selected].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit);
}
export function formatDate(date: string, lang: string) {
  return new Intl.DateTimeFormat(lang, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
