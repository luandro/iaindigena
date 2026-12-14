import { describe, expect, it } from "vitest";
import { posts } from "@/content/blog";
import { PUBLIC_SITE_URL, jsonLd, publicUrl } from "./seo";
import { sitemapXML } from "./sitemap";

describe("Public SEO metadata", () => {
  it("uses the public site origin for canonical URLs", () => {
    expect(publicUrl("/blog/escutar-primeiro")).toBe(
      "https://iaindigena.lovable.app/blog/escutar-primeiro",
    );
  });

  it("lists every Markdown post with its publication date", () => {
    const xml = sitemapXML(
      PUBLIC_SITE_URL,
      posts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.date })),
    );

    for (const post of posts) {
      expect(xml).toContain(`<loc>${PUBLIC_SITE_URL}/blog/${post.slug}</loc>`);
      expect(xml).toContain(`<lastmod>${post.date}</lastmod>`);
    }
    expect(xml).not.toContain("/404");
    expect(xml).not.toContain("/sitemap.xml");
  });

  it("keeps authored JSON-LD text inside the script element", () => {
    expect(jsonLd({ headline: "</script><script>alert(1)</script>" })).not.toContain("</script>");
  });
});
