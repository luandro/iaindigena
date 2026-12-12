# Writing and publishing

## Current state

The public site and markdown blog work without GitHub, an editor service, a database, or visitor accounts. Three sample posts are clearly marked and should be replaced before public distribution.

A browser-based GitHub editor is not connected yet: the project repository will be created later. Once it exists, the editor needs its `owner/repository` name, branch and an editor sign-in choice. Do not create a second repository for posts: use the project repository.

## Create the project repository

In Lovable, open Project settings → Git and connect GitHub. This creates the project's repository and enables two-way sync. Each team member who edits posts needs a GitHub account and write access. Changes on the synced branch reach Lovable; publishing the public site remains a separate step.

## Write a post now, using GitHub's editor

Until the dedicated editor is connected, use GitHub's file editor to add a `.md` file in `src/content/posts`. The filename becomes the address: `our-conversation.md` becomes `/blog/our-conversation`.

```md
---
title: "Uma nova conversa"
date: "2026-12-12"
excerpt: "Um breve resumo da publicação."
author: "Equipe PSP"
language: "pt"
tags: ["Encontro", "Território"]
cover: "/uploads/conversa.webp"
sample: false
---

O texto da publicação começa aqui.

## Um subtítulo

Podemos usar **negrito**, listas e citações.
```

Keep metadata strings quoted and tags in the shown JSON-array form. Use an ISO date (`YYYY-MM-DD`). Upload cover photos to `public/uploads`; omit `cover` if there is none. Keep images local. Raw HTML and unsafe links are intentionally discarded. Do not include confidential knowledge or images without permission.

The homepage shows the newest six posts. The blog lists all posts, newest first. Posts matching the chosen language appear first as a collection; when none exist, Portuguese posts are shown in their original language. This does not automatically translate blog entries.

## Dedicated editor setup, once the repository exists

Use a locally bundled Sveltia CMS under `/admin/`, not a CDN script. Configure its GitHub backend with the actual repository and synced branch. The collection is a folder collection at `src/content/posts`, Markdown format, with fields matching the example above. Media goes to `public/uploads` and is referenced under `/uploads`. Include title, date, excerpt, author, language, tags, optional cover, sample toggle and Markdown body.

Choose the editor's supported GitHub sign-in method with the team. If token-based sign-in is used, use narrowly scoped individual access and never put tokens into source files or shared content. GitHub access is only needed by editors; the public site must never import the editor or contact GitHub. Editing requires internet access; the exported public site does not.

## Languages

Portuguese is the source in `src/content/locales/pt.ts`. English and Spanish are drafts requiring human review. To add a community translation, copy `indigena-modelo.ts`, fill in approved text, register a real language code in `locales/index.ts`, and enable it only with the community's agreement. Missing or blank text falls back to Portuguese. The browser language is used unless a visitor chooses another enabled language.

## Publishing and community hosting

After a post change, rebuild the site; the blog is not a live database. In Lovable, review and publish changes. For independent hosting, run `bun install --frozen-lockfile` followed by `bun run build` from the source checkout. The Vite client output is `dist/client` (the publish wrapper may also copy it to its hosting output). Verify that this folder contains:

- `index.html`
- `blog/index.html`
- `blog/<each-post-slug>/index.html`
- bundled assets including local fonts, media, JavaScript and CSS

Serve the complete client output through a static HTTP server with directory-index support; do not open files through `file://`. For example, use `python3 -m http.server 8000 --directory dist/client`. No Node server, secrets or database should be needed for this exported public site. The repository, dependencies and build toolchain are needed to rebuild; install those before going offline.

The static output is configured but its final files have not been independently inspected here; verify all listed HTML files after your first export build. Also test opening a blog address directly, changing languages, and reading the site with external internet access blocked. Plain reading-reference links open outside the site only when clicked.
