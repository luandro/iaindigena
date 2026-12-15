import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Plus, Minus, ArrowUp } from "lucide-react";
import { useState } from "react";
import { Header } from "@/components/site/header";
import { ArtLayer, ArtScene } from "@/components/site/art-layer";
import { Diagram } from "@/components/site/diagram";
import { BlogList } from "@/components/site/blog-list";
import { MarkdownCopy } from "@/components/site/markdown-copy";
import { Button } from "@/components/ui/button";
import { art } from "@/config/art";
import { chapterOrder, chapterDiagram } from "@/config/diagrams";
import { useI18n } from "@/content/i18n";
import { pt } from "@/content/locales/pt";
import { orderedPosts, posts } from "@/content/blog";
import type { MethodBlock } from "@/content/types";
import { jsonLd, ORGANIZATION_NAME, publicUrl, SITE_NAME } from "@/lib/seo";
import { gathering } from "@/config/event";

const homeUrl = publicUrl("/");
const homeShareImage = publicUrl("/social-card.jpg");

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: pt.meta.title },
      { name: "description", content: pt.meta.description },
      { property: "og:title", content: pt.meta.title },
      { property: "og:description", content: pt.meta.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: homeUrl },
      { property: "og:image", content: homeShareImage },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: pt.meta.title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: homeShareImage },
    ],
    links: [{ rel: "canonical", href: homeUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: jsonLd({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": publicUrl("/#organization"),
              name: ORGANIZATION_NAME,
              url: homeUrl,
              description: pt.meta.description,
            },
            {
              "@type": "WebSite",
              "@id": publicUrl("/#website"),
              name: SITE_NAME,
              url: homeUrl,
              description: pt.meta.description,
              inLanguage: "pt-BR",
              publisher: { "@id": publicUrl("/#organization") },
            },
            {
              "@type": "Event",
              "@id": publicUrl("/#event"),
              name: pt.meta.title,
              description: pt.meta.description,
              url: homeUrl,
              image: homeShareImage,
              startDate: gathering.startDate,
              endDate: gathering.endDate,
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              inLanguage: "pt-BR",
              location: {
                "@type": "Place",
                name: gathering.place,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: gathering.locality,
                  addressRegion: gathering.region,
                  addressCountry: gathering.country,
                },
              },
              organizer: { "@id": publicUrl("/#organization") },
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
});
function MethodRow({ block, number }: { block: MethodBlock; number: string }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const id = `method-${number}`;
  return (
    <article className="method-row">
      <span className="row-number">{number}</span>
      <div>
        <h3>{block.title}</h3>
        <MarkdownCopy source={block.summary} />
        <Button
          variant="link"
          className="read-more"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {open ? t.method.readLess : t.method.readMore}
          {open ? <Minus /> : <Plus />}
        </Button>
        <div id={id} hidden={!open} className="method-full">
          <MarkdownCopy source={block.full.join("\n\n")} />
        </div>
      </div>
    </article>
  );
}
function Index() {
  const { t, lang } = useI18n();
  return (
    <>
      <Header home />
      <main id="main">
        <section className="hero" aria-labelledby="invitation-title">
          <ArtScene slots={art.hero} className="hero-art" />
          <div className="hero-content">
            <p className="eyebrow">
              <span className="small-star" aria-hidden="true">
                ✳
              </span>
              {t.hero.eyebrow}
            </p>
            <h1 id="invitation-title">{t.hero.title}</h1>
            <p className="hero-project">{t.hero.project}</p>
            <p className="hero-subtitle">{t.hero.subtitle}</p>
            <p className="hero-when">{t.hero.when}</p>
            <MarkdownCopy className="hero-invitation" source={t.hero.invitation} />
            <a className="scroll-invitation" href="#about">
              <span className="scroll-icon">
                <ArrowDown size={19} />
              </span>
              {t.hero.scrollHint}
            </a>
          </div>
          <span className="hero-edition" aria-hidden="true">
            01 — PSP
          </span>
        </section>
        <section id="about" className="about-section section-shell">
          <ArtScene slots={art.about} />
          <div className="section-inner about-layout">
            <div>
              <p className="eyebrow">Portal sem Porteiras</p>
              <h2>{t.about.title}</h2>
            </div>
            <MarkdownCopy className="about-copy" source={t.about.body} />
          </div>
        </section>
        <div className="pattern-divider">
          <ArtLayer slot={art.divider} />
        </div>
        <div id="chapters">
          {chapterOrder.map((id, i) => {
            const chapter = t.chapters[id];
            const diagram = chapterDiagram[id];
            return (
              <section key={id} id={id} className={`chapter section-shell chapter-${i}`}>
                <ArtScene slots={art.chapters[id] ?? []} />
                <div className="section-inner chapter-layout">
                  <div className="chapter-heading">
                    <span className="chapter-number">0{i + 1}</span>
                    <p className="eyebrow">
                      {t.chapterLabel} {i + 1}
                    </p>
                    <h2>{chapter.title}</h2>
                    <div className="chapter-rule" />
                  </div>
                  <div className="chapter-body">
                    <div className="body-copy">
                      <MarkdownCopy source={chapter.before.join("\n\n")} />
                    </div>
                    {diagram && <Diagram id={diagram} />}
                    <div className="body-copy">
                      <MarkdownCopy source={chapter.after.join("\n\n")} />
                    </div>
                    <div className="questions">
                      <p className="eyebrow">{t.questionsLabel}</p>
                      <MarkdownCopy source={chapter.questions.join("\n\n")} />
                    </div>
                    {chapter.closing && (
                      <MarkdownCopy className="closing-copy" source={chapter.closing} />
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
        <section id="method" className="method-section section-shell">
          <ArtScene slots={art.method} />
          <div className="section-inner">
            <p className="eyebrow">PSP · IA Indígena Soberana</p>
            <h2>{t.method.title}</h2>
            <MarkdownCopy className="section-intro" source={t.method.intro} />
            <div className="method-list">
              <MethodRow number="01" block={t.method.psp} />
              <MethodRow number="02" block={t.method.project} />
              <MethodRow number="03" block={t.method.meeting} />
            </div>
          </div>
        </section>
        <section id="blog" className="blog-section section-shell">
          <div className="section-inner">
            <div className="section-title-row">
              <div>
                <h2>{t.blog.title}</h2>
                <MarkdownCopy className="section-intro" source={t.blog.intro} />
              </div>
              <Button asChild variant="link">
                <Link to="/blog">
                  {t.blog.seeAll}
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
            <BlogList posts={orderedPosts(posts, lang, 6)} />
          </div>
        </section>
        <section id="readings" className="readings-section section-shell">
          <div className="section-inner">
            <h2>{t.readings.title}</h2>
            <MarkdownCopy className="section-intro" source={t.readings.intro} />
            <div className="readings-list">
              {t.readings.items.map((r, i) => (
                <article className="reading" key={i}>
                  <span className="row-number">0{i + 1}</span>
                  <div>
                    <h3>{r.title}</h3>
                    <p>{r.description}</p>
                    <p className="citation">{r.citation}</p>
                  </div>
                  {r.url && (
                    <Button asChild variant="ghost" size="icon">
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t.readings.open}: ${r.title}`}
                      >
                        <ArrowUpRight />
                      </a>
                    </Button>
                  )}
                </article>
              ))}
            </div>
            <MarkdownCopy className="disclaimer" source={t.readings.disclaimer} />
            {t.reviewNote && <p className="review-note">{t.reviewNote}</p>}
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <p>{t.readings.footer}</p>
        <a href="#main" aria-label={t.hero.title}>
          <ArrowUp size={20} />
        </a>
      </footer>
      {art.pageTexture && <ArtLayer slot={art.pageTexture} className="page-texture" />}
    </>
  );
}
