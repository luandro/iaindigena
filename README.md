# Encontro de saberes — IA Indígena Soberana

A local-first invitation by Associação Portal sem Porteiras, with four storytelling chapters and a Markdown blog.

- [Replace artwork](ART-README.md)
- [Write posts, add translations and host locally](EDITING.md)
- [Remaining tasks](roadmap.md)

## Development

```sh
bun install --frozen-lockfile
bun run dev
bun run test
```

Built with TanStack Start, React, TypeScript and Tailwind CSS. Fonts and placeholder artwork are bundled locally. No visitor login or database is required.

The public invitation lives at `/`; blog index at `/blog`; each post at `/blog/<filename>`. Canonical URLs and `/sitemap.xml` use the public site origin, with post publication dates as their `lastmod` values.
