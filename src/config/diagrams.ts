/**
 * DIAGRAM CONFIG — which diagram each chapter shows, and which icon each card uses.
 * Card texts live in the language files (src/content/locales/*.ts → diagrams).
 * Icons live in src/config/art.ts → icons.
 */
import type { ChapterId, DiagramId } from "@/content/types";
import type { Tone } from "./art";

/** Order the chapters appear on the page. */
export const chapterOrder: ChapterId[] = ["ecologia", "bemviver", "soberania", "conversa"];

/** Reassign diagrams freely; set a chapter to null to show no diagram. */
export const chapterDiagram: Record<ChapterId, DiagramId | null> = {
  ecologia: "confianca",
  bemviver: "aprender",
  soberania: "autonomia",
  conversa: "vida",
};

/** Icon id (from art.icons) for each of the three cards, left to right. */
export const diagramIcons: Record<DiagramId, [string, string, string]> = {
  confianca: ["escutar", "conversar", "respeitar"],
  aprender: ["oralidade", "territorio", "pesquisa"],
  autonomia: ["ia-local", "protecao", "decisao"],
  vida: ["comunidade", "territorio-vida", "tecnologia"],
};

/** Colour of each card position, left to right. */
export const cardTones: [Tone, Tone, Tone] = ["teal", "terracotta", "slate"];
