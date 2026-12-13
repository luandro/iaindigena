import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/site/header";
import { BlogList } from "@/components/site/blog-list";
import { MarkdownCopy } from "@/components/site/markdown-copy";
import { useI18n } from "@/content/i18n";
import { orderedPosts, posts } from "@/content/blog";
export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — IA Indígena Soberana" },
      {
        name: "description",
        content:
          "Notícias e registros do caminho do projeto IA Indígena Soberana, da Associação Portal sem Porteiras.",
      },
      { property: "og:title", content: "Blog — IA Indígena Soberana" },
      { property: "og:description", content: "Notícias e registros do caminho do projeto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Blog,
});
function Blog() {
  const { t, lang } = useI18n();
  return (
    <>
      <Header />
      <main id="main" className="section-inner blog-page">
        <Link to="/" className="back-link">
          <ArrowLeft size={17} />
          {t.blog.backHome}
        </Link>
        <p className="eyebrow">IA Indígena Soberana</p>
        <h1>{t.blog.allTitle}</h1>
        <MarkdownCopy className="section-intro" source={t.blog.allIntro} />
        <BlogList posts={orderedPosts(posts, lang)} />
      </main>
    </>
  );
}
