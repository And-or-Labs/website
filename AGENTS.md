## Development

Start the dev server with `npm run dev` (Astro 7).

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project notes (And/or Labs)

- **Design (2026-11-27, new system)**: the And/or Labs Design System artifact is the only design source; see the Design Context section at the end of this file (mirrors `.impeccable.md`). The drawing-sheet layout, ASCII figure and its tokens below describe the current pre-port code only and are retired as design direction.
- Layout: `src/layouts/Sheet.astro` uses `ClientRouter`. The figure `<aside>` is `transition:persist`, so it survives navigation and can morph. Each page sets `fig` and `color` on the layout.
- IA (Oct 2026, four lines of work): MediaContext [1], Forward deployed marketer [2] at `/fdm/` (monthly retainer, $4,995 a month, three-month minimum), Lab notes [3] at `/notes/` (experiments plus field notes), On record [4] at `/record/` (bylines, coverage, reports, podcast, archives). `/gtm`, `/lab`, `/experiments` and `/published` 301. MediaContext and FDM use `src/layouts/Listing.astro`: a one-screen two-column product listing (decision column + bento). Section headers use `src/components/Section.astro`; priced offers and the subscribe box use the `.card` surface; `.btn.primary` is the elevated button. Butter pages set `--ct: var(--butter-ink)` via `tone()` for text contrast.
- Content lives in `src/data/site.ts`; blog posts are in `src/content/blog/` and served at `/notes/<slug>/` (`/blog/*` 301s).
- Copy rules: no em dashes, no exclamation marks. Claims rule: VJ led marketing and sales ops at Blockthrough and AdPushup through their acquisitions. Never "exited founder".
- Hosting (2026-11-04): the Worker `andorlabs` (`wrangler.jsonc`, `@astrojs/cloudflare`). Pages are prerendered into `dist/client`; `src/pages/api/*` (subscribe, brief, jev/decision) run on demand. Secrets `LOOPS_API_KEY`, `EXA_API_KEY`, `TYPESAFE_API_KEY` are Worker secrets (`npx wrangler secret put`); KV `BRIEF` is bound in `wrangler.jsonc`. The old Pages project `andorlabs` no longer serves the domain.
- Subscribe posts to `src/pages/api/subscribe.ts` (Loops).
- Dev: `npm run dev` (Node >= 22.23.4). Deploy: `npm run deploy` (build + `wrangler deploy`). Preview a build without promoting it: `npm run build && npx wrangler versions upload`.
- Old site content (source of truth for legacy copy and press): `~/Developer/_archive/andorlabs-site-old/content/pages/*.json`. `portfolio.json` holds 9 bylines, 8 earned media, 7 research citations, author archives, projects and investments. Check it before calling any content missing.
- Analytics: GTM container GTM-MFGN59WT is injected at the Cloudflare edge (not in the Astro source); it loads PostHog (default project), Snitcher and CookieYes. `src/scripts/analytics.ts` switches on PostHog exception autocapture + dead clicks once GTM has loaded the SDK.
- Production deploy: `npm run deploy` from `main`.

<!-- routingcat -->
This site uses RoutingCat to try page variants, route visitors between them and measure conversions.
Before working on the site's conversion, its experiments or results, `routingcat/`, `routingcat.config`, its slot markup, or any `track` or `identify` call, read `.agents/skills/routingcat/SKILL.md` and the file it names for the site's stack; `npx routingcat docs <page>` prints the docs for the site's version, also in `node_modules/routingcat/docs/` where the package is installed.
<!-- /routingcat -->

## Design Context

Source of truth: the And/or Labs Design System artifact (https://claude.ai/artifact/LxAmRHTk11T8ApmxfdM4dq, created 2026-11-27). Read its `project/README.md`, `brand.md`, `imagery.md`, `motion.md` and `tokens.json` before any design work. This file summarizes it; where they disagree, the design system wins. The live site still runs the pre-YC drawing-sheet tokens until it is ported; those are not the system.

### Users
And/or Labs is an applied AI company. It builds intelligence products (MediaContext, which has its own site) and helps adtech startups with positioning, design and growth systems. This site sells the second part.

- Primary: founders and growth or marketing leads at adtech startups who know their positioning, site or pipeline is underperforming. They scan between calls, judge credibility fast, and want to know what And/or would change, how, and what it costs.
- MediaContext appears here as proof of operating ability (we build and run our own intelligence product), not as the pitch.
- The job: decide that And/or is real and specific enough to book a call or teardown, or subscribe to Lab notes.

### Brand Personality
Precise, curious, a little playful: a lab that ships. Voice is a lab notebook: lead with the result, then the method; numbers over adjectives; say what didn't work; plain words with exact adtech terms explained once; short sentences; sentence case; no hype words, no exclamation marks, no em dashes. Headlines are claims or findings. Eyebrows may use notebook labels (`EXP-014`, `RESULT`, `METHOD`, `NEXT`). Buttons are one to three words, verb first.

Emotional goals: confidence that this team has done it before, curiosity about the work, and a small deadpan grin from the hidden details. Humour lives inside the lines (the binary field's hidden symbol, empty and error states), never in claims.

### Aesthetic Direction
Warm paper and ink, built from a teardown of ycombinator.com's production CSS (layout, type scale, spacing) with And/or's own colour, depth, mark and imagery.

- Theme: light only. Page is `paper` #f5f5ee, never white; text is `ink` #16140f. Surfaces step `paper` → `paper-raised` → `paper-sunk`. The footer (`blue-deep`) is the only dark surface. Dark mode is not designed yet.
- Colour has meaning: `blue` #1B4DFF is anything you can press (buttons, links, focus, main chart series). `pink` #FF4FA3 is expression (underlines, highlights, hover ledges); never a button, never under text; pink text uses `pink-text`. Raspberry #B0145F is the Venn overlap and MediaContext only.
- Type is fixed by the system, not open for reselection: Source Serif 4 talks (statements, headlines, quotes, wordmark, often italic), Outfit at weight 300 works (UI, body, data). The impeccable reflex-font list does not override this.
- Depth is hard ledges, never blur: keycap buttons on a 4px ledge that press 3px; tags on 2px; cards (`f-card`) on a grey 4px ledge that turns pink on hover. Fields are pressed in.
- Imagery: isometric paper models (30°, 1.5px ink line, warm grey faces, one accent). Photos are rare and real; portraits get the signature gradient-map and stipple treatment. The Venn is the only pattern.
- Motion: interaction feedback (key lift and press, card lift) plus one ambient binary field in view at a time, faint and slow, never behind text.
- Anti-references: the retired drawing-sheet site (split pane, ASCII figure, Newsreader, Departure Mono, coral), dashboard-style stat tiles, blurred shadows, AI tropes (blue-purple gradients, emoji cards, side-stripe cards, gradient text), agency hype.

### Design Principles
1. Build only from the system. Use its components and `f-` classes and its tokens by name; extend a component rather than adding a look-alike. Never hand-roll a new look.
2. Colour is a signal. Blue means pressable, pink means look here, raspberry means overlap. If an element doesn't carry that meaning, it stays paper and ink.
3. Evidence before adjectives. Results lead, numbers are the headline, claims carry a source line or footnote, and nothing is invented. Lists of hairline rows beat dashboard tiles.
4. Physical and restrained. Hard ledges, short real-world motion (80ms press, 150ms lift), one ambient field per screen, generous section spacing (120px desktop, 40px mobile).
5. Every path works for everyone. WCAG AA contrast in every pairing (`muted` only at 24px+ serif), visible blue focus rings, keyboard-complete flows, 40-44px hit targets, reduced motion turns the binary field to `still`. Mobile adapts, never amputates.
