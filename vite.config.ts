import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" lets the build work on any GitHub Pages URL (user site or project site).
export default defineConfig({
  base: "./",
  plugins: [react()],
  // Two pages: the site and the playable version
  build: { rollupOptions: { input: ["index.html", "game.html"] } },
});
