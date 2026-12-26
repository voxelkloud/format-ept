import { defineConfig } from "tsup";

export default defineConfig({
  // Two entries, not one: the worker has to land in `dist` as its own file so
  // `new URL("./decode-worker.js", import.meta.url)` resolves next to index.js.
  entry: ["src/index.ts", "src/decode-worker.ts"],
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
});
