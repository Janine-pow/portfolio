import { defineConfig } from "vite";

// One HTML file per page; Vite fingerprints the styles, script, fonts and images they reference.
export default defineConfig({
  // Relative paths in the build: the site works at any address, also under
  // https://<user>.github.io/<repository>/ on GitHub Pages.
  base: "./",
  build: {
    // Fonts and images stay files of their own instead of being inlined into the styles.
    assetsInlineLimit: 0,
    rollupOptions: {
      // archive.html is kept in the repository but left out of the build, so it is not published.
      input: ["index.html", "release.html", "cloud.html", "ai.html", "assistant.html", "rollout.html"],
    },
  },
});
