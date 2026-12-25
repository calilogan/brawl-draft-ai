import { defineConfig, mergeConfig } from "vitest/config";
import base from "./vitest.config";
// Individual research observations remain offline; runtime behavior is tested here.
export default mergeConfig(
  base,
  defineConfig({
    test: {
      exclude: [
        "tests/features.test.ts",
        "tests/evidence-publication.test.ts",
        "tests/hierarchical-evidence.test.ts",
        "tests/improvement-artifacts.test.ts",
        "tests/ml-runtime.test.ts",
      ],
    },
  }),
);
