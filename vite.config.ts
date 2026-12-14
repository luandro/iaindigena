// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { readdirSync } from "node:fs";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages project sites are served under /<repo>/ — the Pages CI sets
// PAGES_BASE_PATH=/iaindigena so assets and links carry the prefix. Without it
// (local dev, Lovable/cloudflare) the config is unchanged.
const pagesBase = process.env["PAGES_BASE_PATH"]?.replace(/\/+$/, "") || undefined;

export default defineConfig({
  ...(pagesBase ? { vite: { base: `${pagesBase}/` } } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(pagesBase ? { basepath: pagesBase } : {}),
    pages: [
      { path: "/404" },
      { path: "/" },
      { path: "/blog" },
      { path: "/sitemap.xml" },
      ...readdirSync(new URL("./src/content/posts", import.meta.url))
        .filter((file) => file.endsWith(".md"))
        .map((file) => ({ path: `/blog/${file.replace(/\.md$/, "")}` })),
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
