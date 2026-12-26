import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  // The shipped entry sits outside web/. Give it the same React instance as the test host.
  resolve: {
    dedupe: ["react"],
    alias: { "@hermes/plugin-sdk": fileURLToPath(new URL("./test-sdk.mjs", import.meta.url)) },
  },
  // A stylesheet imported with "?raw" is read as text (a plain .css import stays empty, as it is only text for the
  // bundler), so a test can put the real styles on the page and check what they do (core/testing.tsx: withStyles).
  test: { environment: "jsdom", css: { include: [/\?raw$/] } },
});
