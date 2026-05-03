import { defineConfig } from "vite";
import { resolve } from "path";

// Separate build for content script — IIFE format (required for MV3 content scripts)
export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: false,
    lib: {
      entry: resolve(__dirname, "src/content/content-script.ts"),
      name: "BetcuinContent",
      formats: ["iife"],
      fileName: () => "content/content-script.js",
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
