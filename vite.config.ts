import { defineConfig, type Plugin } from "vite";

// Visitor counting with GoatCounter (no cookies, so no cookie banner needed).
// Put the account name from goatcounter.com here, e.g. "janine-portfolio" for
// https://janine-portfolio.goatcounter.com. Left empty, no script is added.
const GOATCOUNTER_CODE = "janine";

// Adds the GoatCounter script to every page of the build (not to the dev server,
// so local previews are never counted).
function goatcounter(): Plugin {
  return {
    name: "goatcounter",
    apply: "build",
    transformIndexHtml() {
      if (!GOATCOUNTER_CODE) return [];
      return [
        {
          tag: "script",
          attrs: {
            "data-goatcounter": `https://${GOATCOUNTER_CODE}.goatcounter.com/count`,
            async: true,
            src: "https://gc.zgo.at/count.js",
          },
          injectTo: "body",
        },
      ];
    },
  };
}

// One HTML file per page; Vite fingerprints the styles, script, fonts and images they reference.
export default defineConfig({
  // Relative paths in the build: the site works at any address, also under
  // https://<user>.github.io/<repository>/ on GitHub Pages.
  base: "./",
  plugins: [goatcounter()],
  build: {
    // Fonts and images stay files of their own instead of being inlined into the styles.
    assetsInlineLimit: 0,
    rollupOptions: {
      // archive.html is kept in the repository but left out of the build, so it is not published.
      input: ["index.html", "release.html", "cloud.html", "ai.html", "assistant.html", "rollout.html"],
    },
  },
});
