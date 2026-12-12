/**
 * Placeholder art: simplified, hand-drawn-feeling organic shapes.
 * They use `currentColor`, so the `tone` set on each slot in art.ts colours them.
 * Replace any of them in art.ts with the team's own art — nothing here is required.
 */

const svg = (viewBox: string, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none">${body}</svg>`;

/* ---------- Blobs ---------- */
export const blobA = svg(
  "0 0 200 200",
  `<path fill="currentColor" transform="translate(100 100)" d="M43.5,-58.1C55.6,-49.4,64.2,-35.6,68.9,-20.4C73.6,-5.2,74.4,11.4,68.2,24.9C62,38.4,48.8,48.8,34.5,56.6C20.2,64.4,4.8,69.6,-11.6,69.1C-28,68.6,-45.4,62.4,-56.7,50.4C-68,38.4,-73.2,20.6,-72.7,3.6C-72.2,-13.4,-66,-29.6,-55,-38.9C-44,-48.2,-28.2,-50.6,-13.4,-58.5C1.4,-66.4,31.4,-66.8,43.5,-58.1Z"/>`,
);
export const blobB = svg(
  "0 0 200 200",
  `<path fill="currentColor" transform="translate(100 100)" d="M38.9,-47.3C50.2,-36.5,58.6,-24,63.4,-9.2C68.1,5.6,69.2,22.7,61.6,34.9C54,47.1,37.7,54.4,21.4,59.8C5.1,65.2,-11.2,68.7,-26.4,64.3C-41.6,59.9,-55.7,47.6,-63.6,32.1C-71.5,16.6,-73.2,-2.1,-67.4,-17.6C-61.6,-33.1,-48.3,-45.4,-34.3,-55.6C-20.3,-65.8,-5.6,-73.9,7.2,-72.4C20,-70.9,27.6,-58.1,38.9,-47.3Z"/>`,
);
export const blobC = svg(
  "0 0 200 200",
  `<path fill="currentColor" transform="translate(100 100)" d="M47.7,-61.6C60.5,-47.5,68,-30.7,70.2,-13.4C72.4,3.9,69.3,21.7,60.1,35.4C50.9,49.1,35.6,58.7,18.6,65.5C1.6,72.3,-17.1,76.3,-31.6,69.6C-46.1,62.9,-56.4,45.5,-63.4,27.6C-70.4,9.7,-74.1,-8.7,-68.4,-23.9C-62.7,-39.1,-47.6,-51.1,-32.1,-64.3C-16.6,-77.5,-0.7,-91.9,14.1,-89.3C28.9,-86.7,34.9,-75.7,47.7,-61.6Z"/>`,
);

/** A ring of uneven strokes, like a hand-drawn circle. */
export const ringLoose = svg(
  "0 0 200 200",
  `<g stroke="currentColor" stroke-linecap="round" stroke-width="3"><path d="M100 18c46 2 82 36 80 82-2 47-38 82-84 80-44-2-78-40-76-84 2-40 34-74 70-78"/><path d="M104 32c36 3 64 32 62 70-2 38-32 66-70 64-36-2-62-34-60-70" opacity=".55"/></g>`,
);

/** A "cut-out" stand-in: a seed / leaf form with inner fibres, as if photographed and trimmed. */
export const seedCutout = svg(
  "0 0 200 260",
  `<path fill="currentColor" d="M100 8C150 50 186 110 172 170c-12 52-48 82-72 82S40 222 28 170C14 110 50 50 100 8Z"/>
   <g stroke="var(--background)" stroke-linecap="round" stroke-width="3" opacity=".55">
   <path d="M100 30v210"/><path d="M100 80c-20 10-34 24-44 42"/><path d="M100 80c20 10 34 24 44 42"/>
   <path d="M100 130c-24 10-40 26-50 46"/><path d="M100 130c24 10 40 26 50 46"/><path d="M100 180c-18 8-30 20-36 34"/><path d="M100 180c18 8 30 20 36 34"/></g>`,
);

/* ---------- Pattern tiles (used as masks, so only shape matters) ---------- */
export const weaveTile = svg(
  "0 0 40 40",
  `<g stroke="#000" stroke-width="3" stroke-linecap="round"><path d="M0 10c10-6 10 6 20 0s10 6 20 0"/><path d="M0 30c10-6 10 6 20 0s10 6 20 0"/><path d="M10 0c-6 10 6 10 0 20s6 10 0 20" opacity=".6"/><path d="M30 0c-6 10 6 10 0 20s6 10 0 20" opacity=".6"/></g>`,
);
export const dotsTile = svg(
  "0 0 24 24",
  `<g fill="#000"><circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="17" r="1.6"/><circle cx="17" cy="5" r="1"/></g>`,
);
export const zigzagTile = svg(
  "0 0 48 16",
  `<path d="M0 12 L8 4 L16 12 L24 4 L32 12 L40 4 L48 12" stroke="#000" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`,
);

/* ---------- Texture: paper/fibre grain made from noise ---------- */
export const grainTexture = svg(
  "0 0 240 240",
  `<filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .18  0 0 0 0 .14  0 0 0 .55 0"/></filter><rect width="240" height="240" filter="url(#n)"/>`,
);

/* ---------- Diagram icons: soft organic glyphs (viewBox 0 0 64 64) ---------- */
const icon = (body: string) => svg("0 0 64 64", body);
export const icons = {
  /** three gathered seeds */
  gathering: icon(
    `<g fill="currentColor"><ellipse cx="32" cy="22" rx="9" ry="10"/><ellipse cx="17" cy="36" rx="8" ry="9" opacity=".7"/><ellipse cx="47" cy="36" rx="8" ry="9" opacity=".7"/><path d="M10 56c4-10 14-14 22-14s18 4 22 14z" opacity=".45"/></g>`,
  ),
  /** concentric sound ripples */
  ripples: icon(
    `<g stroke="currentColor" stroke-width="3.5" stroke-linecap="round"><path d="M14 22c-6 6-6 14 0 20"/><path d="M50 22c6 6 6 14 0 20"/><path d="M22 27c-3 3-3 7 0 10" opacity=".7"/><path d="M42 27c3 3 3 7 0 10" opacity=".7"/></g><circle cx="32" cy="32" r="6" fill="currentColor"/>`,
  ),
  /** two overlapping leaves, open hands */
  leaves: icon(
    `<g fill="currentColor"><path d="M30 54C14 48 8 30 14 12c14 6 22 22 16 42z" opacity=".75"/><path d="M34 54c16-6 22-24 16-42-14 6-22 22-16 42z"/></g>`,
  ),
  /** a spoken word: soft speech blob */
  voice: icon(
    `<path fill="currentColor" d="M12 30c0-11 9-18 20-18s20 7 20 18-9 18-20 18c-3 0-6 0-8-1l-10 5 3-9c-3-3-5-8-5-13z"/><g fill="var(--card)"><circle cx="24" cy="30" r="2.5"/><circle cx="32" cy="30" r="2.5"/><circle cx="40" cy="30" r="2.5"/></g>`,
  ),
  /** hills and a sun: territory */
  land: icon(
    `<circle cx="44" cy="20" r="7" fill="currentColor" opacity=".6"/><path fill="currentColor" d="M4 52c8-14 16-20 24-20s12 6 18 6 10-4 14-4v18z"/>`,
  ),
  /** spiral: study, inquiry */
  spiral: icon(
    `<path stroke="currentColor" stroke-width="3.5" stroke-linecap="round" d="M32 32c0-3 4-4 6-1 3 4-1 10-7 10-8 0-12-8-9-15 4-9 16-11 23-4 9 9 5 25-8 29"/>`,
  ),
  /** a small hearth: something running close by */
  hearth: icon(
    `<path fill="currentColor" d="M32 8c6 10 14 14 14 26a14 14 0 0 1-28 0c0-8 6-12 8-18 2 5 4 7 6 8 0-6-2-10 0-16z"/><path fill="currentColor" opacity=".4" d="M10 54h44v4H10z"/>`,
  ),
  /** a seed held inside a shell: protection */
  shell: icon(
    `<path fill="currentColor" opacity=".45" d="M32 6c14 6 22 10 22 24 0 14-10 24-22 28C20 54 10 44 10 30 10 16 18 12 32 6z"/><ellipse cx="32" cy="32" rx="8" ry="11" fill="currentColor"/>`,
  ),
  /** a circle of stones: collective decision */
  circle: icon(
    `<g fill="currentColor"><circle cx="32" cy="12" r="5"/><circle cx="51" cy="26" r="5" opacity=".8"/><circle cx="44" cy="49" r="5" opacity=".7"/><circle cx="20" cy="49" r="5" opacity=".7"/><circle cx="13" cy="26" r="5" opacity=".8"/><circle cx="32" cy="32" r="3" opacity=".5"/></g>`,
  ),
  /** a sprout */
  sprout: icon(
    `<path stroke="currentColor" stroke-width="3.5" stroke-linecap="round" d="M32 58V30"/><path fill="currentColor" d="M32 32C30 18 20 12 8 14c2 12 12 20 24 18z"/><path fill="currentColor" opacity=".7" d="M32 26c2-10 10-16 22-14-2 10-10 16-22 14z"/>`,
  ),
  /** woven basket weave: tools that support */
  weave: icon(
    `<g stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M10 22c8-6 14 6 22 0s14 6 22 0"/><path d="M10 34c8-6 14 6 22 0s14 6 22 0" opacity=".75"/><path d="M10 46c8-6 14 6 22 0s14 6 22 0" opacity=".5"/></g>`,
  ),
};
