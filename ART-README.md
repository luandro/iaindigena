# Your artwork, in one place

Every illustration is a named slot in `src/config/art.ts`. The supplied organic drawings are stand-ins, not artwork associated with any particular people. Replace them with work approved by your team and participating communities.

## Find the right place

- `hero`: layers behind the opening invitation.
- `about`, `chapters`, `method`: artwork behind those sections.
- `divider`: the repeating strip between sections.
- `icons`: the 12 diagram symbols.
- `blogFallback`: artwork when a post has no cover.
- `pageTexture`: grain over the page; set it to `null` to remove it.

Place your files in `public/art/`. A file named `public/art/seed.webp` is referenced as `/art/seed.webp`. Keep files local, rather than linking to another website. Use transparent PNG or WebP for cut-out photos. SVGs and configuration are trusted project source: do not insert unreviewed SVG code from strangers.

## Replace a drawing with a photo

```ts
{ kind: "photo", src: "/art/seed.webp", width: 600, height: 800,
  layer: 5, depth: 0.3, position: { bottom: "12%", right: "24%", width: "25%" },
  alt: { pt: "Uma semente", en: "A seed", es: "Una semilla" } }
```

`width` and `height` describe the original photo. `position.width` controls its size in the scene. The opening scene occupies the right side on desktop and narrows to the edge on phones.

## Slot options

| Option         | What it changes                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------- |
| `layer`        | Higher numbers appear in front. Text is above artwork at 10.                                      |
| `depth`        | Scroll drift; 0 keeps it still. Negative values drift the other way.                              |
| `position`     | `top`, `left`, `right`, `bottom`, `width`, `height`, or `inset`; percentages relate to the scene. |
| `rotate`       | Rotation in degrees.                                                                              |
| `opacity`      | 0 is invisible; 1 is fully visible.                                                               |
| `tone`         | `teal`, `terracotta`, `slate`, `forest`, `clay`, `ink`, `paper`. Colours are in the stylesheet.   |
| `blend`        | A CSS blend mode, such as `multiply` or `screen`.                                                 |
| `alt`          | Description per language; `null` or omitted means decorative.                                     |
| `hideOnMobile` | Hides a busy layer on phones.                                                                     |

SVG slots take `svg`, either inline markup or `/art/file.svg`. Inline `currentColor` uses the selected tone. External SVG files keep their own colours.

Patterns use `tile` (an SVG or local filename), `size` (tile size in pixels), and `tint`. Tint defaults to true and uses the tone; `tint: false` preserves the tile's colours. Texture slots use `src` and optional `size`.

## Transparent and blended video

```ts
{ kind: "video", blendMethod: "alpha",
  sources: { webmAlpha: "/art/leaf-alpha.webm", hevcAlpha: "/art/leaf-alpha.mov" },
  poster: "/art/leaf-still.webp", layer: 4, depth: 0.2,
  position: { right: "10%", bottom: "10%", width: "30%" }, alt: null }
```

For true transparency, supply VP9-alpha WebM and HEVC-alpha for Safari. For footage shot against black, use `blendMethod: "screen"`; against white, use `"multiply"` and an MP4 source. Blend modes affect all colours, not just the backdrop: test against the page. Always include a matching still poster; reduced-motion visitors see that instead of movement. Video is muted, looped and inline. Browser codec support varies, so test your actual files on target devices before distributing them.

## Diagrams

`src/config/diagrams.ts` controls chapter order, which diagram goes with each chapter, card tones and icon IDs. Set a chapter's diagram to `null` to omit it. The words live under `diagrams` in each language file, not in the SVG. Each diagram remains readable HTML.

Check the whole page on a phone after replacing art. Keep artwork away from text and preserve contrast.
