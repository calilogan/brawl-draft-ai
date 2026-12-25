import { defineConfig } from "@playwright/test";
import voice from "./playwright.voice.config";
export default defineConfig({
  ...voice,
  testDir: "./tests/chat-browser",
  outputDir: ".data/chat/browser-artifacts",
  reporter: [
    ["list"],
    [
      "json",
      { outputFile: process.env.CHAT_TEST_REPORT ?? ".data/chat/browser.json" },
    ],
  ],
});
