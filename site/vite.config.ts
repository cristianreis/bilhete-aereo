import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const root = resolve(import.meta.dirname);

export default defineConfig({
  plugins: [
    react(),
    {
      name: "github-pages-spa-fallback",
      closeBundle() {
        copyFileSync(resolve(root, "../dist/index.html"), resolve(root, "../dist/404.html"));
      },
    },
  ],
  base: process.env.BASE_PATH || "/",
  root,
  publicDir: resolve(root, "../public"),
  build: {
    outDir: resolve(root, "../dist"),
    emptyOutDir: true,
  },
});
