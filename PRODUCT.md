# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 7 with MDX and TypeScript, deployed as the Cloudflare Worker `andorlabs` (`wrangler.jsonc`, `@astrojs/cloudflare`). Pages prerender to static assets; `src/pages/api/*` (subscribe, brief, jev/decision) run on demand. Design comes from the And/or Labs Design System artifact (LxAmRHTk11T8ApmxfdM4dq); see `.impeccable.md`.

## Users

Primary: founders and growth or marketing leads at media and adtech startups whose positioning, site or pipeline is underperforming. They scan between calls, judge credibility fast, and want to know what And/or would change and how. Secondary: readers of the writing who may subscribe.

## Product Purpose

Sell the consulting practice: a senior operator working inside the client team for at least three months, across positioning and design, content strategy, and GTM engineering. Success is a booked call (cal.com) or a newsletter signup (Loops).

## Positioning

"We engineer growth for media, adtech & emerging tech startups." Founded by Vishveshwar Jatain, who led marketing and sales ops at AdPushup (acquired by Geniee) and Blockthrough (acquired by eyeo) through their acquisitions. Never "exited founder".

## Operating Context

Copy lives in `src/data/site.ts`; posts in `src/content/blog/` (12 MDX posts). Legacy copy and press: `~/Developer/_archive/andorlabs-site-old/content/pages/*.json`. Deploy: `npm run deploy` from main. Analytics: GTM at the edge, PostHog, consent gating.

## Capabilities and Constraints

December 2026 redesign: a traditional scroll homepage plus a blog at `/blog/` (structure in `.scratch/redesign-2026-12/`). The one-fold home and its 301s (`/fdm`, `/notes`, `/record`, `/blog/*`) are being replaced. No public pricing (dropped 2026-11-30). Testimonials: four approved quotes (Scott Konopasek, Marty Kratky-Katz, Trevor Thomas, Goswijn Thijssen), verbatim. Supported-by row: NVIDIA Inception, Claude for Startups, ElevenLabs, Neon, TinyFish. Nothing may be invented; sections without source copy wait for VJ.

## Brand Commitments

Copy is VJ's, verbatim. No em dashes, no exclamation marks, no agency hype.

## Evidence on Hand

Press in `PRESS` (`src/data/site.ts`): 9 bylines, 8 earned media, 7 research citations, author archives, PageFair reports, the Slice of AdTech podcast. Case study: Filament (assets in `public/case-studies/filament/`). Experiments: Megafly, the zero-click doomsday clock. No audited metrics.

## Product Principles

1. Evidence before adjectives: work, quotes and press carry the claims.
2. Copy is sourced, never invented.
3. One clear ask per screen: book a call, or subscribe.

## Accessibility & Inclusion

WCAG AA contrast, visible focus, keyboard-complete paths, 40-44px targets, reduced motion (binary field goes still).
