import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  testMatch: [
    "**/chat-browser/**/*.spec.ts",
    "**/friendly-browser/**/*.spec.ts",
    "**/oracle-browser/**/*.spec.ts",
  ],
  outputDir: ".data/oracle/browser-artifacts",
  workers: 1,
  fullyParallel: false,
  timeout: 90000,
  webServer: {
    command: "node scripts/oracle-local-smoke.mjs",
    url: "http://127.0.0.1:3312/",
    timeout: 60000,
    reuseExistingServer: false,
    gracefulShutdown: { signal: "SIGTERM", timeout: 75000 },
  },
  expect: { timeout: 20000 },
  use: {
    baseURL: "https://draft.acceptance-only.ts.net",
    ignoreHTTPSErrors: true,
    headless: true,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    launchOptions: {
      args: [
        "--host-resolver-rules=MAP draft.acceptance-only.ts.net:443 127.0.0.1:3445",
        "--no-proxy-server",
      ],
    },
  },
  projects: [
    {
      name: "oracle-desktop-chrome",
      use: {
        browserName: "chromium",
        channel: "chrome",
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "oracle-mobile-chrome-emulation",
      use: {
        ...devices["Pixel 7"],
        browserName: "chromium",
        channel: "chrome",
      },
    },
  ],
  reporter: [["list"], ["json", { outputFile: ".data/oracle/browser.json" }]],
});
