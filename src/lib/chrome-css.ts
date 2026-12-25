// The site header and footer are built from the design system. Pages still on Sheet.astro have their own
// :root tokens under the same names (--paper, --ink, --blue), so they can't import the system's CSS whole.
// This takes the same two files and keeps only what the header and footer need, scoped to .ds-chrome.
import bundle from "../styles/ds/bundle.css?raw";
import tokens from "../styles/ds/tokens.css?raw";

const PARTS = /^\.f-(header|nav|btn|footer|container)(?![\w])|^\.f-btn-sm/;
const rules = bundle
  .replace(/\/\*[\s\S]*?\*\//g, "")
  .replace(/@import[^;]*;/g, "")
  .match(/[^{}]+\{[^{}]*\}/g) ?? [];

export const chromeCss = [
  tokens.replace(":root", ".ds-chrome"),
  ".ds-chrome{color:var(--ink);font-family:var(--font-sans);font-size:16px;font-weight:300;line-height:1.5}",
  ...rules.map(r => r.trim()).filter(r => r.split("{")[0].split(",").some(s => PARTS.test(s.trim()))),
].join("\n");

// The bundle's own Google Fonts request.
export const chromeFonts = bundle.match(/@import url\("([^"]+)"\)/)?.[1];
