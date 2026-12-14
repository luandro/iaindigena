import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { art } from "@/config/art";
import { ArtLayer } from "./art-layer";
import { formatDate, type Post } from "@/content/blog";
import { useI18n } from "@/content/i18n";
import { withBase } from "@/lib/base-url";
export function BlogList({ posts }: { posts: Post[] }) {
  const { t, lang } = useI18n();
  if (!posts.length) return <p className="body-copy">{t.blog.empty}</p>;
  return (
    <div className="blog-grid">
      {posts.map((post, i) => (
        <Link className="blog-card" key={post.slug} to="/blog/$slug" params={{ slug: post.slug }}>
          <div className={`blog-cover blog-cover-${i % 3}`}>
            {post.cover ? (
              <img src={withBase(post.cover)} alt={post.coverAlt || post.title} loading="lazy" />
            ) : (
              <>
                <ArtLayer slot={art.blogFallback} />
                <span className="cover-mark" aria-hidden="true">
                  {["∿", "✳", "↗"][i % 3]}
                </span>
              </>
            )}
            {post.sample && <span className="sample-label">{t.blog.sample}</span>}
          </div>
          <div className="post-meta">
            <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
            <span>{post.tags[0]}</span>
          </div>
          <h3>
            {post.title}
            <ArrowUpRight size={20} aria-hidden="true" />
          </h3>
          <p>{post.excerpt}</p>
        </Link>
      ))}
    </div>
  );
}
