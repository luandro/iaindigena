/**
 * The first gathering's dates and place, as the project team set them.
 * The Event structured data reads from this file. The hero line is written out in each
 * language (`hero.when` in src/content/locales/pt.ts, en.ts and es.ts), so a change here
 * must be made there too; event.test.ts fails if the days or the year drift apart.
 */
export const gathering = {
  /** First day of the gathering (participants arrive the day before). */
  startDate: "2027-01-31",
  /** Last day of the gathering. */
  endDate: "2027-02-04",
  place: "Ilha de Cotijuba",
  locality: "Belém",
  region: "PA",
  country: "BR",
} as const;
