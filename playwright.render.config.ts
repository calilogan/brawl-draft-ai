import { defineConfig, devices } from "@playwright/test";
// The isolated local PostgreSQL/gateway/TLS fixture must already be running.
export default defineConfig({
  testDir: "./tests",
  testMatch: [
    "**/chat-browser/**/*.spec.ts",
    "**/friendly-browser/**/*.spec.ts",
    "**/oracle-browser/**/*.spec.ts",
  ],
  outputDir: ".data/render-neon/browser-artifacts",
  workers: 1,
  fullyParallel: false,
  timeout: 120000,
  expect: { timeout: 30000 },
  use: {
    baseURL: "https://draft-preflight.onrender.com",
    ignoreHTTPSErrors: true,
    headless: true,
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    launchOptions: {
      args: [
        "--host-resolver-rules=MAP draft-preflight.onrender.com:443 127.0.0.1:3446",
        "--no-proxy-server",
      ],
    },
  },
  projects: [
    {
      name: "render-local-desktop",
      use: {
        browserName: "chromium",
        channel: "chrome",
        viewport: { width: 1440, height: 1000 },
      },
    },
    {
      name: "render-local-mobile-emulation",
      use: {
        ...devices["Pixel 7"],
        browserName: "chromium",
        channel: "chrome",
      },
    },
  ],
  reporter: [
    ["list"],
    ["json", { outputFile: ".data/render-neon/browser.json" }],
  ],
});
