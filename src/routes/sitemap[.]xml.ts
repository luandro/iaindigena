import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { posts } from "@/content/blog";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";

const BASE_URL = "https://iaindigena.lovable.app";
const POST_ROUTE_ID = "/blog/$slug";
const withoutTrailingSlash = (path: string) => (path === "/" ? path : path.replace(/\/$/, ""));

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({
          path: withoutTrailingSlash(path),
        }));

        if (isSitemapRouteIncluded(router.routesById[POST_ROUTE_ID])) {
          for (const post of posts) {
            const location = router.buildLocation({
              to: "/blog/$slug",
              params: { slug: post.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, POST_ROUTE_ID);
            // The Markdown publication date is the page-specific timestamp we have.
            if (path) entries.push({ path: withoutTrailingSlash(path), lastmod: post.date });
          }
        }

        if (entries.length === 0) {
          return new Response("No public pages are included in this sitemap.", {
            status: 404,
            headers: { "Cache-Control": "no-store" },
          });
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
