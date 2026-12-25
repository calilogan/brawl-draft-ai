import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/public",
  outputDir:
    process.env.PUBLIC_TEST_OUTPUT ?? ".data/public-verification/artifacts",
  fullyParallel: false,
  workers: 1,
  timeout: 90000,
  expect: { timeout: 20000 },
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3102",
    channel: process.platform === "win32" ? "msedge" : undefined,
    headless: true,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  reporter: [
    ["list"],
    [
      "json",
      {
        outputFile:
          process.env.PUBLIC_TEST_REPORT ??
          ".data/public-verification/browser.json",
      },
    ],
  ],
});
