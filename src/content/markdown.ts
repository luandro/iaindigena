import { marked, Renderer } from "marked";
import { withBase } from "@/lib/base-url";

const renderer = new Renderer();
const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
renderer.html = () => "";
renderer.link = function ({ href, tokens }) {
  const text = this.parser.parseInline(tokens);
  return /^(https:\/\/|\/[^/]|#)/.test(href)
    ? `<a href="${escape(withBase(href))}" rel="noopener noreferrer">${text}</a>`
    : text;
};
renderer.image = ({ href, text }) =>
  /^\/(?!\/)/.test(href)
    ? `<img src="${escape(withBase(href))}" alt="${escape(text)}" loading="lazy">`
    : "";

/** Shared, browser-safe renderer: content cannot inject HTML or executable URLs. */
export function renderMarkdown(source: string): string {
  return marked.parse(source, { renderer, async: false });
}
