import { describe, expect, it } from "vitest";
import { enabledLocales, getCopy, pickLocale, mergeCopy } from "./index";
import { pt } from "./pt";
describe("Community language choices", () => {
  it("enables Portuguese, English and Spanish only", () => {
    expect(enabledLocales().map((l) => l.code)).toEqual(["pt", "en", "es"]);
  });
  it("follows the browser language and falls back to Portuguese", () => {
    expect(pickLocale(["pt-BR", "en-US"])).toBe("pt");
    expect(pickLocale(["en-US", "pt-BR"])).toBe("en");
    expect(pickLocale(["es-MX", "en"])).toBe("es");
    expect(pickLocale(["yrl"])).toBe("pt");
  });
  it("keeps a visitor's chosen language", () => {
    expect(pickLocale(["en"], "pt")).toBe("pt");
  });
  it("fills blank community translations from Portuguese", () => {
    expect(
      mergeCopy(
        { title: "Original", nested: { line: "Base" } },
        { title: "", nested: { line: "" } },
      ),
    ).toEqual({ title: "Original", nested: { line: "Base" } });
    expect(getCopy("ind-1")).toEqual(pt);
  });
});
