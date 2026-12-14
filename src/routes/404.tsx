import { createFileRoute } from "@tanstack/react-router";
import { NotFoundView } from "@/components/site/not-found";

// Prerendered and copied to 404.html at the artifact root (see build:pages) so
// GitHub Pages serves the branded page for unknown URLs. Visitable at /404 in dev.
export const Route = createFileRoute("/404")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Página não encontrada — IA Indígena Soberana" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NotFoundView,
});
