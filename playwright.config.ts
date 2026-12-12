import { defineConfig, devices } from "@playwright/test";

// Serves the built Pages output. GH Pages serves the artifact at the domain
// root but exposes it under /<repo>/, so we reproduce that mapping locally by
// exposing .output/public behind an /iaindigena symlink in a fresh mktemp root,
// served by python's http.server (available on ubuntu runners and locally).
// The command refuses to start when the Pages build output is missing.
export default defineConfig({
  testDir: "./e2e",
  timeout: 30_000,
  fullyParallel: true,
  forbidOnly: !!process.env["CI"],
  retries: process.env["CI"] ? 2 : 0,
  reporter: process.env["CI"] ? [["github"], ["list"]] : "list",
  use: {
    baseURL: "http://127.0.0.1:4321/iaindigena/",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command:
      'grep -q \'"/iaindigena/\' .output/public/index.html || { echo "run bun run build:pages first" >&2; exit 1; }; root=$(mktemp -d) && ln -s "$PWD/.output/public" "$root/iaindigena" && exec python3 -m http.server 4321 --bind 127.0.0.1 --directory "$root"',
    url: "http://127.0.0.1:4321/iaindigena/",
    reuseExistingServer: !process.env["CI"],
    timeout: 30_000,
  },
});
