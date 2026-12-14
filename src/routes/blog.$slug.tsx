import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/site/header";
import { posts, formatDate } from "@/content/blog";
import { useI18n } from "@/content/i18n";
import { withBase } from "@/lib/base-url";
import { breadcrumbJsonLd, jsonLd, ORGANIZATION_NAME, publicUrl, SITE_NAME } from "@/lib/seo";
export const Route = createFileRoute("/blog/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData: post }) => {
    const title = `${post?.title ?? "Publicação não encontrada"} — ${SITE_NAME}`;
    const description = post?.excerpt ?? "Registros do projeto IA Indígena Soberana.";
    const postUrl = post ? publicUrl(`/blog/${post.slug}`) : undefined;
    const shareImage = post?.shareImage ? publicUrl(post.shareImage) : undefined;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(postUrl
          ? [{ property: "og:url", content: postUrl }]
          : [{ name: "robots", content: "noindex" }]),
        ...(post
          ? [
              { property: "article:published_time", content: post.date },
              { property: "article:author", content: post.author },
            ]
          : []),
        ...(shareImage
          ? [
              { property: "og:image", content: shareImage },
              { property: "og:image:width", content: "1200" },
              { property: "og:image:height", content: "630" },
              { property: "og:image:alt", content: post?.shareImageAlt || title },
              { name: "twitter:image", content: shareImage },
            ]
          : []),
      ],
      links: postUrl ? [{ rel: "canonical", href: postUrl }] : [],
      scripts:
        post && postUrl
          ? [
              {
                type: "application/ld+json",
                children: jsonLd({
                  "@context": "https://schema.org",
                  "@type": "BlogPosting",
                  headline: post.title,
                  description: post.excerpt,
                  datePublished: post.date,
                  inLanguage: post.language === "pt" ? "pt-BR" : post.language,
                  mainEntityOfPage: postUrl,
                  author: { "@type": "Organization", name: post.author },
                  publisher: {
                    "@type": "Organization",
                    name: ORGANIZATION_NAME,
                    url: publicUrl("/"),
                  },
                  ...(shareImage ? { image: [shareImage] } : {}),
                }),
              },
              {
                type: "application/ld+json",
                children: jsonLd(
                  breadcrumbJsonLd([
                    { name: SITE_NAME, path: "/" },
                    { name: "Blog", path: "/blog" },
                    { name: post.title, path: `/blog/${post.slug}` },
                  ]),
                ),
              },
            ]
          : [],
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
        {post.cover && (
          <img
            className="post-image"
            src={withBase(post.cover)}
            alt={post.coverAlt || post.title}
          />
        )}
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
