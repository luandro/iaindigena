import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

test("pages artifact ships a branded 404.html with prefixed assets", async ({ page }) => {
  const html = readFileSync(".output/public/404.html", "utf8");
  expect(html).toContain("Página não encontrada");
  expect(html).toMatch(/\/iaindigena\//);
  await page.goto("./404/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("404");
});
