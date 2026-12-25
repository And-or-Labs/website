import { getCollection } from "astro:content";
// Every built guide, and the subset that may be linked from other pages. Unlisted guides exist only at their URL.
export const builtGuides = () => getCollection("guides", g => !g.data.draft);
export const listedGuides = async () =>
  (await builtGuides()).filter(g => !g.data.noindex).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
