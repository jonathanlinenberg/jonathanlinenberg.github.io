import { defineConfig } from "astro/config";
import yaml from "@rollup/plugin-yaml";

// User site (<user>.github.io): served from the domain root, so no `base`.
export default defineConfig({
  vite: { plugins: [yaml()] },
  site: "https://jonathanlinenberg.github.io",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
});
