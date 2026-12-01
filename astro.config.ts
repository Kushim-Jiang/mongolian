import { defineConfig, envField } from "astro/config";
import starlight from "@astrojs/starlight";
import svelte from "@astrojs/svelte";
import { satteri } from "@astrojs/markdown-satteri";
import { baseLinks } from "./src/hast-base-links";

const UTN_REVISION_STRING = process.env.UTN_REVISION;

// A mirror is published under a base path of its own: the GitHub Pages archive at
// https://kushim-jiang.github.io/mongolian/, built by the `sync-mongolian.yml`
// workflow of the `Kushim-Jiang/kushim-jiang.github.io` repository. `SITE_BASE`
// selects that path without disturbing the revision logic, and it is what the
// `baseLinks` plugin below is given as well.
const SITE_BASE = process.env.SITE_BASE;

const base = UTN_REVISION_STRING
  ? `/notes/tn57/utn57-mong-${UTN_REVISION_STRING}/`
  : (SITE_BASE ?? "/");

export default defineConfig({
  env: {
    schema: {
      UTN_REVISION: envField.number({
        context: "server",
        access: "public",
        optional: true,
        int: true,
        min: 1,
      }),
    },
  },
  base,
  markdown: {
    processor: satteri({ hastPlugins: [baseLinks(base)] }),
  },
  trailingSlash: "always",
  integrations: [
    svelte(),
    starlight({
      title: "Encoding and Shaping of the Mongolian Script",
      sidebar: [
        "index",
        "architecture",
        {
          label: "Writing systems",
          items: [
            "hudum",
            "todo",
            "sibe",
            "manchu",
            "hudum-ali-gali",
            "todo-ali-gali",
            "manchu-ali-gali",
          ],
        },
        "non-joining-characters",
        "single-font-implementation",
        {
          label: "Appendices",
          items: [
            "background",
            "phonology",
            "unicode-standard",
            "comparison",
            "modifications",
          ],
        },
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/Kushim-Jiang/mongolian",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/Kushim-Jiang/mongolian/edit/main/",
      },
      // The written-unit figures (`.wu`) are one letter, ligature or punctuation mark
      // each, drawn in the site webfont: they are the subject of the letter chapters,
      // but as search text they are glyph soup, and they make up about a tenth of the
      // words on those pages. Keep them out of the index, so a hit points at the prose
      // that discusses a form rather than at the table that shows it. The letter names
      // and code points in the cells around a figure are ordinary text and stay indexed.
      pagefind: {
        index: {
          excludeSelectors: [".wu"],
        },
      },
      customCss: ["./src/custom.css"],
      components: {
        ThemeProvider: "./src/ThemeProvider.astro",
      },
    }),
  ],
});
