import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/site/header";
import { posts, formatDate } from "@/content/blog";
import { useI18n } from "@/content/i18n";
import { withBase } from "@/lib/base-url";
export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    const title = `${loaderData?.title ?? "Publicação não encontrada"} — IA Indígena Soberana`;
    const description = loaderData?.excerpt ?? "Registros do projeto IA Indígena Soberana.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: MissingPost,
});
function MissingPost() {
  const { t } = useI18n();
  return (
    <>
      <Header />
      <main id="main" className="section-inner blog-page">
        <h1>{t.blog.notFound}</h1>
        <Link to="/blog" className="back-link">
          {t.blog.back}
        </Link>
      </main>
    </>
  );
}
function PostPage() {
  const post = Route.useLoaderData();
  const { t, lang } = useI18n();
  return (
    <>
      <Header />
      <main id="main" className="post-page">
        <Link to="/blog" className="back-link">
          <ArrowLeft size={17} />
          {t.blog.back}
        </Link>
        <div className="post-meta">
          <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
          {post.sample && <span>{t.blog.sample}</span>}
        </div>
        <h1>{post.title}</h1>
        <p className="post-excerpt">{post.excerpt}</p>
        <p className="post-author">
          {t.blog.by} {post.author}
        </p>
        {post.cover && <img className="post-image" src={withBase(post.cover)} alt="" />}
        <article
          lang={post.language}
          className="markdown-content"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
        <Link to="/" className="back-link">
          <ArrowLeft size={17} />
          {t.blog.backHome}
        </Link>
      </main>
    </>
  );
}
