// Links in the site header and footer.
// The scroll redesign brings /blog/ and the home page's #services, #work and #about. Until it ships, this
// header also runs on the one-fold site, where those links would go nowhere.
export const scrollSite = Object.keys(import.meta.glob("../pages/blog/index.astro", { query: "?raw" })).length > 0;
export const nav = scrollSite ? [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Writing", href: "/blog/" },
  { label: "About", href: "/#about" },
] : [
  { label: "Home", href: "/" },
  { label: "Experiments", href: "/experiments/" },
];
