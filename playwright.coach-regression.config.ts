import { defineConfig } from "@playwright/test";
import voice from "./playwright.voice.config";
export default defineConfig({
  ...voice,
  testDir: "./tests",
  testMatch: [
    "**/voice-browser/**/*.spec.ts",
    "**/conversation-browser/**/*.spec.ts",
    "**/ui-review/**/*.spec.ts",
  ],
  outputDir: ".data/chat/regression-artifacts",
  reporter: [
    ["list"],
    ["json", { outputFile: ".data/chat/coach-regression.json" }],
  ],
});
