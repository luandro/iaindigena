/** Shape of every translation file. Portuguese (pt.ts) is the source; other languages may leave keys out and fall back to it. */
export type CardCopy = { title: string; subtitle: string };
export type DiagramCopy = { cards: [CardCopy, CardCopy, CardCopy]; pill: string };

export type ChapterCopy = {
  title: string;
  /** Paragraphs shown before the diagram. */
  before: string[];
  /** Paragraphs shown after the diagram. */
  after: string[];
  /** Read-only questions closing the chapter. Nothing is collected. */
  questions: string[];
  /** Optional closing line after the questions. */
  closing?: string;
};

export type MethodBlock = { title: string; summary: string; full: string[] };

export type Reading = { title: string; description: string; citation: string; url?: string };

export type Copy = {
  meta: { title: string; description: string };
  nav: {
    about: string;
    chapters: string;
    method: string;
    blog: string;
    readings: string;
    language: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    project: string;
    subtitle: string;
    /** Dates and place of the gathering, shown under the subtitle. */
    when: string;
    invitation: string;
    scrollHint: string;
  };
  about: { title: string; body: string };
  chapterLabel: string;
  questionsLabel: string;
  diagramCaption: string;
  chapters: {
    ecologia: ChapterCopy;
    bemviver: ChapterCopy;
    soberania: ChapterCopy;
    conversa: ChapterCopy;
  };
  diagrams: {
    confianca: DiagramCopy;
    aprender: DiagramCopy;
    autonomia: DiagramCopy;
    vida: DiagramCopy;
  };
  method: {
    title: string;
    intro: string;
    readMore: string;
    readLess: string;
    psp: MethodBlock;
    project: MethodBlock & { pillars: [string, string, string] };
    meeting: MethodBlock;
  };
  blog: {
    title: string;
    intro: string;
    seeAll: string;
    allTitle: string;
    allIntro: string;
    empty: string;
    readPost: string;
    back: string;
    backHome: string;
    sample: string;
    by: string;
    notFound: string;
  };
  readings: {
    title: string;
    intro: string;
    items: Reading[];
    disclaimer: string;
    footer: string;
    open: string;
  };
  reviewNote?: string;
};

export type ChapterId = keyof Copy["chapters"];
export type DiagramId = keyof Copy["diagrams"];

export type DeepPartial<T> = T extends string
  ? T
  : T extends Array<infer U>
    ? Array<U>
    : T extends object
      ? { [K in keyof T]?: DeepPartial<T[K]> }
      : T;
