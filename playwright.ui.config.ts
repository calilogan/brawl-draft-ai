import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/ui-review",
  outputDir: ".data/ui-review/artifacts",
  fullyParallel: false,
  workers: 1,
  timeout: 90000,
  expect: { timeout: 15000 },
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3102",
    headless: true,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "desktop-edge",
      use: {
        browserName: "chromium",
        channel: "msedge",
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "mobile-edge",
      use: {
        ...devices["Pixel 7"],
        browserName: "chromium",
        channel: "msedge",
      },
    },
    {
      name: "mobile-webkit",
      use: { ...devices["iPhone 13"], browserName: "webkit" },
    },
  ],
  reporter: [
    ["list"],
    ["json", { outputFile: ".data/ui-review/browser.json" }],
  ],
});
