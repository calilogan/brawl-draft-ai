import { defineConfig } from "@playwright/test";
import voice from "./playwright.voice.config";
export default defineConfig({
  ...voice,
  testDir: "./tests/conversation-browser",
  outputDir: ".data/conversation/browser-artifacts",
  reporter: [
    ["list"],
    [
      "json",
      {
        outputFile:
          process.env.CONVERSATION_TEST_REPORT ??
          ".data/conversation/browser.json",
      },
    ],
  ],
});
