import { defineConfig, devices } from "@playwright/test";

// Serves the built Pages output. GH Pages serves the artifact at the domain
// root but exposes it under /<repo>/, so we reproduce that mapping locally by
// exposing .output/public behind an /iaindigena symlink served by python's
// http.server (available on ubuntu runners and locally).
export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4173/iaindigena/",
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command:
      "mkdir -p /tmp/iaindigena-pages-root && ln -sfn $(pwd)/.output/public /tmp/iaindigena-pages-root/iaindigena && python3 -m http.server 4173 --directory /tmp/iaindigena-pages-root",
    url: "http://127.0.0.1:4173/iaindigena/",
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
