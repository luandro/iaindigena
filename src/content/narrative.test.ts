import { describe, expect, it } from "vitest";
import { mergeNarrative, narrativeSections, parseNarrative } from "./narrative";
import { renderMarkdown } from "./markdown";

describe("Editable narrative Markdown", () => {
  it("loads every source section and matching English translation", () => {
    const names = [
      "hero",
      "about",
      "ecologia",
      "bemviver",
      "soberania",
      "conversa",
      "method",
      "method-psp",
      "method-project",
      "method-meeting",
      "blog",
      "readings",
    ];
    for (const name of names) {
      const source = narrativeSections("pt", name);
      const translated = narrativeSections("en", name);
      expect(Object.keys(translated)).toEqual(Object.keys(source));
      for (const [key, blocks] of Object.entries(source)) {
        if (blocks.length) expect(translated[key]).not.toEqual(blocks);
      }
    }
  });
  it("falls back section-by-section for partial or blank translations", () => {
    const source = "## before\n\nSource introduction.\n\n## questions\n\nSource question?";
    expect(
      mergeNarrative(source, "## before\n\nEnglish introduction.\n\n## questions\n\n"),
    ).toEqual({ before: ["English introduction."], questions: ["Source question?"] });
    expect(mergeNarrative(source, "## before\n\nEnglish introduction.")["questions"]).toEqual([
      "Source question?",
    ]);
    expect(mergeNarrative(source)).toEqual(parseNarrative(source));
  });
  it("keeps normal Markdown headings within a section and rejects duplicate placement labels", () => {
    expect(
      parseNarrative("## before\n\n### Reflection\n\n**Text**\n\n## questions\n\nQuestion?")[
        "before"
      ],
    ).toEqual(["### Reflection", "**Text**"]);
    expect(() => parseNarrative("## before\n\nFirst\n\n## before\n\nSecond")).toThrow(
      "Duplicate narrative section: before",
    );
  });
  it("renders rich text but strips HTML and executable URLs", () => {
    const html = renderMarkdown(
      "**Strong** and *emphasis*\n\n<script>alert(1)</script>\n\n[bad](javascript:alert%281%29)\n\n[good](https://example.org)",
    );
    expect(html).toContain("<strong>Strong</strong>");
    expect(html).toContain("<em>emphasis</em>");
    expect(html).toContain('href="https://example.org"');
    expect(html).not.toContain("<script");
    expect(html).not.toContain("javascript:");
  });
});
