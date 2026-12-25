// @ts-check
import cloudflare from "@astrojs/cloudflare";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { readdirSync, readFileSync } from "node:fs";
import routingcat from "routingcat/astro";

// Guides stay out of the sitemap until their frontmatter says `noindex: false`. The sitemap integration
// can't read content collections, so this reads the flag from the files. Same default as the schema.
const guideDir = new URL("./src/content/guides/", import.meta.url);
const listedGuides = readdirSync(guideDir)
  .filter(f => f.endsWith(".mdx") && /^noindex:\s*false\s*$/m.test(readFileSync(new URL(f, guideDir), "utf8").split(/^---$/m)[1] ?? ""))
  .map(f => `/guides/${f.replace(/\.mdx$/, "")}/`);
/** @param {string} page */
const inSitemap = page => {
  const path = new URL(page).pathname.replace(/\/?$/, "/");
  if (!path.startsWith("/guides/")) return true;
  return path === "/guides/" ? listedGuides.length > 0 : listedGuides.includes(path);
};

// https://astro.build/config
export default defineConfig({
  site: "https://andorlabs.ca",
  integrations: [mdx(), sitemap({ filter: inSitemap }), routingcat()],
  // Pages stay prerendered; only routes with `prerender = false`
  // (src/pages/api/*) run on the Worker per request.
  output: "static",
  adapter: cloudflare(),
  trailingSlash: "ignore",
  devToolbar: { enabled: false },
});
