import { expect, test } from "@playwright/test";

test("home page renders prerendered content with prefixed assets", async ({ page }) => {
  const failed: string[] = [];
  page.on("requestfailed", (r) => failed.push(r.url()));
  await page.goto("./");
  await expect(page).toHaveTitle(/IA Indígena Soberana/);
  // every stylesheet and script actually loads under the basepath
  await expect.poll(() => failed.filter((u) => u.includes("/assets/"))).toEqual([]);
});

test("blog index links to posts under the basepath", async ({ page }) => {
  await page.goto("./blog");
  await expect(page).toHaveTitle(/Blog — IA Indígena Soberana/);
  const href = await page.locator('a[href*="/blog/"]').first().getAttribute("href");
  expect(href).toMatch(/^\/iaindigena\/blog\//);
});

test("client-side navigation to a post works under the basepath", async ({ page }) => {
  await page.goto("./");
  await page.locator('a[href*="/blog/"]').first().click();
  await expect(page).toHaveURL(/\/blog\/[^/]+/);
  await expect(page).toHaveTitle(/IA Indígena Soberana/);
});
