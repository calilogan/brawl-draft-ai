import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/voice-browser",
  outputDir: ".data/phase6/voice-artifacts",
  workers: 1,
  fullyParallel: false,
  timeout: 90000,
  expect: { timeout: 20000 },
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3102",
    headless: true,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop-chrome",
      use: {
        browserName: "chromium",
        channel: "chrome",
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "desktop-edge",
      use: {
        browserName: "chromium",
        channel: "msedge",
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "android-chrome-emulation",
      use: {
        ...devices["Pixel 7"],
        browserName: "chromium",
        channel: "chrome",
      },
    },
    {
      name: "iphone-webkit-emulation",
      use: { ...devices["iPhone 13"], browserName: "webkit" },
    },
  ],
  reporter: [
    ["list"],
    [
      "json",
      {
        outputFile:
          process.env.VOICE_TEST_REPORT ?? ".data/phase6/voice-browser.json",
      },
    ],
  ],
});
