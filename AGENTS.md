<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Project architecture

- Keep the invitation at `/` with shared site modules under `src/components/site`; only blog index and post reading use separate routes, to preserve a single storytelling experience.
- Load markdown with Vite's eager raw import glob and strip raw HTML and unsafe URLs during rendering; posts work on static hosting without runtime filesystem access.
- Store invitation prose in per-section locale Markdown files with stable section keys and section-level source fallback; keep UI labels and diagram/citation contracts typed so translating prose cannot change layout.
- Render narrative and blog Markdown through the same safe, base-path-aware renderer so local links work on independent static hosting.
- Enumerate every markdown slug in Vite prerender pages at build time; new posts receive their own static HTML after rebuilding.
- Derive sitemap URLs from router inclusion decisions plus the local post collection; use page-specific publication dates or omit `lastmod`, and keep canonical URLs on the public origin rather than preview or base-path addresses.
- Keep art placement, tones and motion depth in the typed art config, not selector overrides, so replacing artwork never requires component changes.
- Bundle fonts from local packages; the public reading experience needs no external font or content service.
- Keep GitHub post editing in the project's future synced repository, not a separate content repository; this keeps static builds and source in one revision history.
- Keep the i18n React context in its dependency-free `i18n-context.ts` module so translation hot updates cannot replace the context identity shared by the provider and route consumers.
