import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
// Artifact checks load sizeable independent snapshots. Bound concurrency on development laptops.
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { include: ["tests/**/*.test.ts"], maxWorkers: 2 },
});
