import { defineConfig } from "@playwright/test";
import voice from "./playwright.voice.config";
export default defineConfig({
  ...voice,
  testDir: "./tests/friendly-browser",
  outputDir: ".data/friendly/browser-artifacts",
  reporter: [
    ["list"],
    [
      "json",
      {
        outputFile:
          process.env.FRIENDLY_TEST_REPORT ?? ".data/friendly/browser.json",
      },
    ],
  ],
});
