/**
 * ART CONFIG — every visual on the site is a named slot here.
 * Swap placeholders for the team's own art without touching components.
 * See ART-README.md at the project root for a step-by-step guide.
 *
 * Files go in /public/art/… and are referenced as "/art/my-file.webp".
 * Any `svg`, `tile` or `src` value that starts with "<svg" is treated as inline SVG markup.
 */
import type { CSSProperties } from "react";
import * as ph from "./placeholders";

/** Palette names, defined as colours in src/styles.css. */
export type Tone = "teal" | "terracotta" | "slate" | "forest" | "clay" | "ink" | "paper";

/** Alt text per language code. `null` = decorative (hidden from screen readers). */
export type AltText = Partial<Record<string, string>> | null;

type SlotBase = {
  /** Stacking order inside its scene. Higher is in front. Text sits at 10. */
  layer?: number;
  /** Parallax depth: 0 = fixed to the page, 0.3 = gentle drift, negative = drifts the other way. */
  depth?: number;
  /** CSS position inside the scene, e.g. { top: "10%", right: "-5%", width: "40%" }. */
  position?: Pick<
    CSSProperties,
    "top" | "left" | "right" | "bottom" | "width" | "height" | "inset"
  >;
  opacity?: number;
  /** CSS mix-blend-mode, e.g. "multiply", "screen", "soft-light". */
  blend?: CSSProperties["mixBlendMode"];
  /** Rotation in degrees. */
  rotate?: number;
  tone?: Tone;
  alt?: AltText;
  /** Hide this layer on small screens (under 768px). */
  hideOnMobile?: boolean;
};

export type SvgSlot = SlotBase & { kind: "svg"; svg: string };
export type PatternSlot = SlotBase & {
  kind: "pattern";
  /** Tile as inline SVG or a file path. */
  tile: string;
  /** Tile size in px. */
  size: number;
  /** true: tile shape is filled with `tone` (good for one-colour line art). false: tile shown in its own colours. */
  tint?: boolean;
};
export type TextureSlot = SlotBase & { kind: "texture"; src: string; size?: number };
export type PhotoSlot = SlotBase & {
  kind: "photo";
  /** Transparent PNG or WebP cut-out. */
  src: string;
  width: number;
  height: number;
};
export type VideoSlot = SlotBase & {
  kind: "video";
  /**
   * How the video blends into the page:
   * - "alpha": the file itself has transparency (provide webmAlpha AND hevcAlpha for Safari).
   * - "screen": footage shot on BLACK — black disappears.
   * - "multiply": footage shot on WHITE — white disappears.
   */
  blendMethod: "alpha" | "screen" | "multiply";
  sources: { webmAlpha?: string; hevcAlpha?: string; mp4?: string };
  /** Still image shown before playing and for visitors who prefer reduced motion. */
  poster?: string;
};

export type ArtSlot = SvgSlot | PatternSlot | TextureSlot | PhotoSlot | VideoSlot;
export type IconSlot = SvgSlot | PhotoSlot;

/* ---------------------------------------------------------------- */

export const art = {
  /** Fine grain laid over the whole page. Set to null to remove. */
  pageTexture: {
    kind: "texture",
    src: ph.grainTexture,
    size: 240,
    opacity: 0.35,
    blend: "multiply",
  } as TextureSlot | null,

  /** Layers behind the opening title. */
  hero: [
    {
      kind: "svg",
      svg: ph.blobA,
      tone: "teal",
      layer: 1,
      depth: 0.25,
      opacity: 0.85,
      position: { top: "-6%", right: "-6%", width: "104%" },
    },
    {
      kind: "svg",
      svg: ph.blobB,
      tone: "terracotta",
      layer: 2,
      depth: 0.45,
      opacity: 0.85,
      position: { bottom: "0", left: "-5%", width: "67%" },
    },
    {
      kind: "pattern",
      tile: ph.weaveTile,
      size: 40,
      tone: "paper",
      layer: 3,
      depth: 0.15,
      opacity: 0.65,
      position: { top: "25%", right: "22%", width: "50%", height: "44%" },
      hideOnMobile: true,
    },
    {
      kind: "svg",
      svg: ph.ringLoose,
      tone: "paper",
      layer: 4,
      depth: -0.2,
      opacity: 0.7,
      position: { top: "10%", left: "11%", width: "39%" },
    },
    {
      kind: "svg",
      svg: ph.seedCutout,
      tone: "clay",
      layer: 5,
      depth: 0.6,
      opacity: 1,
      rotate: 18,
      position: { bottom: "12%", right: "24%", width: "25%" },
      hideOnMobile: true,
    },
    {
      kind: "svg",
      svg: ph.blobC,
      tone: "slate",
      layer: 2,
      depth: 0.35,
      opacity: 0.55,
      position: { top: "55%", left: "12%", width: "21%" },
    },
  ] as ArtSlot[],

  /** Band between sections. */
  divider: {
    kind: "pattern",
    tile: ph.zigzagTile,
    size: 48,
    tone: "terracotta",
    opacity: 0.55,
  } as PatternSlot,

  /** Background layers for "Quem somos". */
  about: [
    {
      kind: "pattern",
      tile: ph.dotsTile,
      size: 24,
      tone: "teal",
      layer: 1,
      depth: 0.1,
      opacity: 0.35,
      position: { top: "10%", left: "-4%", width: "30%", height: "70%" },
    },
    {
      kind: "svg",
      svg: ph.blobB,
      tone: "slate",
      layer: 2,
      depth: 0.3,
      opacity: 0.18,
      position: { top: "-10%", right: "-8%", width: "34%" },
    },
  ] as ArtSlot[],

  /** Background layers drifting behind each chapter, keyed by chapter id. */
  chapters: {
    ecologia: [
      {
        kind: "svg",
        svg: ph.blobC,
        tone: "teal",
        layer: 1,
        depth: 0.3,
        opacity: 0.16,
        position: { top: "4%", right: "-10%", width: "40%" },
      },
      {
        kind: "svg",
        svg: ph.ringLoose,
        tone: "terracotta",
        layer: 2,
        depth: -0.15,
        opacity: 0.45,
        position: { bottom: "8%", left: "-4%", width: "18%" },
      },
    ],
    bemviver: [
      {
        kind: "svg",
        svg: ph.blobA,
        tone: "terracotta",
        layer: 1,
        depth: 0.25,
        opacity: 0.14,
        position: { top: "10%", left: "-12%", width: "42%" },
      },
      {
        kind: "pattern",
        tile: ph.weaveTile,
        size: 40,
        tone: "teal",
        layer: 2,
        depth: 0.1,
        opacity: 0.16,
        position: { bottom: "4%", right: "0", width: "28%", height: "40%" },
        hideOnMobile: true,
      },
    ],
    soberania: [
      {
        kind: "svg",
        svg: ph.blobB,
        tone: "slate",
        layer: 1,
        depth: 0.3,
        opacity: 0.16,
        position: { top: "0", right: "-8%", width: "40%" },
      },
      {
        kind: "svg",
        svg: ph.seedCutout,
        tone: "forest",
        layer: 2,
        depth: 0.5,
        opacity: 0.25,
        rotate: -24,
        position: { bottom: "10%", left: "2%", width: "10%" },
        hideOnMobile: true,
      },
    ],
    conversa: [
      {
        kind: "svg",
        svg: ph.blobC,
        tone: "forest",
        layer: 1,
        depth: 0.25,
        opacity: 0.12,
        position: { bottom: "0", left: "-10%", width: "44%" },
      },
      {
        kind: "pattern",
        tile: ph.dotsTile,
        size: 24,
        tone: "terracotta",
        layer: 2,
        depth: 0.15,
        opacity: 0.3,
        position: { top: "6%", right: "2%", width: "22%", height: "36%" },
      },
    ],
  } as Record<string, ArtSlot[]>,

  /** Layers behind "Como vamos caminhar". */
  method: [
    {
      kind: "svg",
      svg: ph.blobA,
      tone: "teal",
      layer: 1,
      depth: 0.2,
      opacity: 0.1,
      position: { top: "-6%", right: "-12%", width: "40%" },
    },
  ] as ArtSlot[],

  /** Icons on the diagram cards, keyed by icon id (see diagrams.ts). */
  icons: {
    escutar: { kind: "svg", svg: ph.icons.ripples },
    conversar: { kind: "svg", svg: ph.icons.voice },
    respeitar: { kind: "svg", svg: ph.icons.leaves },
    oralidade: { kind: "svg", svg: ph.icons.voice },
    territorio: { kind: "svg", svg: ph.icons.land },
    pesquisa: { kind: "svg", svg: ph.icons.spiral },
    "ia-local": { kind: "svg", svg: ph.icons.hearth },
    protecao: { kind: "svg", svg: ph.icons.shell },
    decisao: { kind: "svg", svg: ph.icons.circle },
    comunidade: { kind: "svg", svg: ph.icons.gathering },
    "territorio-vida": { kind: "svg", svg: ph.icons.sprout },
    tecnologia: { kind: "svg", svg: ph.icons.weave },
  } as Record<string, IconSlot>,

  /** Shown on blog cards whose post has no cover image. */
  blogFallback: { kind: "svg", svg: ph.blobB, tone: "teal", opacity: 0.85 } as SvgSlot,
};
