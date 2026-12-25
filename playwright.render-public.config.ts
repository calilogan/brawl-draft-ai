import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: [
    "**/chat-browser/**/*.spec.ts",
    "**/friendly-browser/**/*.spec.ts",
    "**/oracle-browser/**/*.spec.ts",
  ],
  outputDir: ".data/render-neon/public-browser-artifacts",
  workers: 1,
  fullyParallel: false,
  timeout: 150000,
  expect: { timeout: 45000 },
  use: {
    baseURL: "https://brawldraftai.onrender.com",
    headless: true,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "render-public-desktop",
      use: {
        browserName: "chromium",
        channel: "chrome",
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "render-public-mobile-emulation",
      use: {
        ...devices["Pixel 7"],
        browserName: "chromium",
        channel: "chrome",
      },
    },
  ],
  reporter: [
    ["list"],
    ["json", { outputFile: ".data/render-neon/public-browser.json" }],
  ],
});
