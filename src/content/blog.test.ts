import { describe, expect, it } from "vitest";
import { orderedPosts, parsePost, posts } from "./blog";
const sample = (slug: string, date: string, language = "pt") =>
  parsePost(
    `---\ntitle: "Entry"\ndate: "${date}"\nlanguage: "${language}"\nsample: true\n---\nA record.`,
    slug,
  );
describe("Static markdown blog", () => {
  it("shows the latest six posts newest first", () => {
    const input = Array.from({ length: 8 }, (_, i) => sample(`post-${i + 1}`, `2026-12-0${i + 1}`));
    expect(orderedPosts(input, "pt", 6).map((p) => p.slug)).toEqual([
      "post-8",
      "post-7",
      "post-6",
      "post-5",
      "post-4",
      "post-3",
    ]);
  });
  it("ships three marked samples", () => {
    expect(posts).toHaveLength(3);
    expect(posts.every((p) => p.sample)).toBe(true);
  });
  it("falls back to Portuguese posts when a language has none", () => {
    expect(
      orderedPosts([sample("pt", "2026-12-01"), sample("es", "2026-12-02", "es")], "en").map(
        (p) => p.slug,
      ),
    ).toEqual(["pt"]);
  });
  it("keeps cover descriptions and share-ready images in post metadata", () => {
    const post = parsePost(
      '---\ntitle: "Test"\ndate: "2026-12-01"\ncover: "/uploads/cover.webp"\ncoverAlt: "A community gathering"\nshareImage: "/uploads/share.jpg"\nshareImageAlt: "Invitation artwork"\n---\nA record.',
      "test",
    );
    expect(post.coverAlt).toBe("A community gathering");
    expect(post.shareImage).toBe("/uploads/share.jpg");
    expect(post.shareImageAlt).toBe("Invitation artwork");
  });
  it("does not execute raw HTML or unsafe links from markdown", () => {
    const post = parsePost(
      '---\ntitle: "Test"\ndate: "2026-12-01"\n---\n<script>alert(1)</script>\n\n[bad](javascript:alert%281%29)\n\n[<img src=x onerror=alert(1)>](https://example.org)',
      "test",
    );
    expect(post.html).not.toContain("<script");
    expect(post.html).not.toContain("javascript:");
    expect(post.html).not.toContain("onerror");
  });
});
