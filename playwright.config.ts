import { defineConfig } from "@playwright/test";
import { readFileSync } from "node:fs";
const privateStaging = process.env.PLAYWRIGHT_PRIVATE_STAGING === "1";
const credentials = privateStaging
  ? JSON.parse(readFileSync(".data/staging/tester-credentials.json", "utf8"))
  : undefined;
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 60000,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000",
    channel: process.platform === "win32" ? "msedge" : undefined,
    headless: true,
    ...(privateStaging
      ? {
          httpCredentials: {
            username: credentials.username,
            password: credentials.password,
          },
          ignoreHTTPSErrors: true,
        }
      : {}),
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  reporter: [["list"]],
});
