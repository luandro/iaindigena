import { expect, test } from "@playwright/test";

test("home page renders prerendered content with prefixed assets", async ({ page }) => {
  const bad: string[] = [];
  page.on("requestfailed", (r) => {
    if (r.failure()?.errorText !== "net::ERR_ABORTED") bad.push(`failed ${r.url()}`);
  });
  page.on("response", (r) => {
    if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`);
  });
  await page.goto("./", { waitUntil: "networkidle" });
  await expect(page).toHaveTitle(/IA Indígena Soberana/);
  expect(bad).toEqual([]);
  await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute(
    "href",
    /^\/iaindigena\//,
  );
  const unprefixed = await page.$$eval("a[href], img[src], source[src], video[poster]", (els) =>
    els
      .flatMap((e) => ["href", "src", "poster"].map((a) => e.getAttribute(a) ?? ""))
      .filter((u) => /^\/(?!\/|iaindigena(\/|$))/.test(u)),
  );
  expect(unprefixed).toEqual([]);
});

test("blog index links to posts under the basepath", async ({ page }) => {
  await page.goto("./blog");
  await expect(page).toHaveTitle(/Blog — IA Indígena Soberana/);
  const href = await page.locator('a[href*="/blog/"]').first().getAttribute("href");
  expect(href).toMatch(/^\/iaindigena\/blog\//);
});

test("client-side navigation to a post works under the basepath", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  await page.evaluate(() => Object.assign(window, { __spa: true }));
  const link = page.locator('a[href*="/blog/"]').first();
  const title = (await link.locator("h3").innerText()).trim();
  await link.click();
  await expect(page).toHaveURL(/\/iaindigena\/blog\/[^/]+\/?$/);
  await expect(page.locator("h1")).toHaveText(title);
  expect(await page.evaluate(() => "__spa" in window)).toBe(true);
  const unprefixed = await page.$$eval("a[href], img[src], source[src], video[poster]", (els) =>
    els
      .flatMap((e) => ["href", "src", "poster"].map((a) => e.getAttribute(a) ?? ""))
      .filter((u) => /^\/(?!\/|iaindigena(\/|$))/.test(u)),
  );
  expect(unprefixed).toEqual([]);
});
