import { describe, expect, it } from "vitest";
import { gathering } from "./event";
import { LOCALES } from "@/content/locales";

describe("Gathering dates and place", () => {
  it("uses valid ISO dates that end on or after the start", () => {
    const start = new Date(`${gathering.startDate}T00:00:00Z`);
    const end = new Date(`${gathering.endDate}T00:00:00Z`);
    expect(Number.isNaN(start.getTime())).toBe(false);
    expect(Number.isNaN(end.getTime())).toBe(false);
    expect(end.getTime()).toBeGreaterThanOrEqual(start.getTime());
  });
  it("shows the place in every enabled language", () => {
    for (const locale of LOCALES.filter((l) => l.enabled)) {
      expect(locale.dict.hero?.when).toContain("Cotijuba");
    }
  });
  it("shows the same days and year as the config in every enabled language", () => {
    const [startYear, , startDay] = gathering.startDate.split("-").map(Number);
    const [endYear, , endDay] = gathering.endDate.split("-").map(Number);
    for (const locale of LOCALES.filter((l) => l.enabled)) {
      const when = locale.dict.hero?.when ?? "";
      expect(when).toMatch(new RegExp(`\\b${startDay}\\b`));
      expect(when).toMatch(new RegExp(`\\b${endDay}\\b`));
      expect(when).toContain(String(startYear));
      expect(when).toContain(String(endYear));
    }
  });
});
