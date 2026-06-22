import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@jurisprompt/core/browser": fileURLToPath(new URL("./packages/core/src/browser.ts", import.meta.url)),
      "@jurisprompt/core": fileURLToPath(new URL("./packages/core/src/index.ts", import.meta.url))
    }
  },
  test: {
    environment: "node",
    include: ["packages/**/*.test.ts", "apps/**/*.test.ts", "apps/**/*.test.tsx"],
    globals: true,
    setupFiles: ["./vitest.setup.ts"]
  }
});
