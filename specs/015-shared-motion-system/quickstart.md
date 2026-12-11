# Quickstart Validation: Shared Motion System and Home Visual Polish

**Feature**: `015-shared-motion-system` | **Date**: 2026-12-09

This guide proves the feature end-to-end against `spec.md` and
[contracts/shared-motion.contract.md](./contracts/shared-motion.contract.md). It contains no
implementation bodies; details live in `tasks.md` and the implementation.

## Prerequisites

- Node.js 26 LTS (D-001), matching `.nvmrc`.
- Dependencies installed with the committed lockfile.
- The `motion` dependency already present (spec 014); this feature adds none.
- A modern browser for manual SSR/no-JS/reduced-motion/history checks.
- Test doubles already in the repo: `src/test/intersectionObserver.ts`, `src/test/matchMedia.ts`.

## Setup

```bash
node --version            # expect v26.x
npm ci
npm run dev               # local development server
```

## Automated gates

Run the canonical script contract and record real output:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test             # Vitest + coverage + axe
npm run build            # Vite build + prerender + dist checks
```

Expected:

- All commands exit 0.
- No unexpected `console.warn`, `console.error`, or unhandled rejections in `npm test`.
- `npm run build` succeeds and the prerender step emits visible HTML for Home and both product
  pages.

## Scenario 1 — Home choreography (P1)

1. `npm run dev`, open Home in English at the top.
2. Watch the Hero on a fresh load: heading, body, action group, portrait in ≤4 groups; portrait
   fades/scales without vertical travel.
3. Scroll through Skills, About, Experience, Ecosystem, Video (if published), Life (if published),
   Contact.
4. Inspect each section.

Expected: each eligible section reveals once with the shared entrance and its §6.1 recipe; card
groups stagger ≤4 items and ≤200 ms total; paired copy/image reveals are coordinated; the final
geometry matches the non-animated layout with no residual offset or scale. Header, footer, skip
link, scroll-to-top, nav overlays, and the video player/poster/selector never animate.

## Scenario 2 — Once-only, hash, refresh, history, locale (P1)

1. Reveal every section, scroll away, and return.
2. Open each Home section hash directly (`/#skills`, `/#about`, …) and refresh at a section.
3. Use back/forward after in-page navigation.
4. Switch English ↔ Spanish.
5. Arrive at `/#section` from a product page.

Expected: no replay after scroll return; destinations are visible at first usable paint with no
entrance and no waiting; back/forward never hides or replays revealed content; locale switching
replaces text in place with no reset, re-arm, or replay; the Hero runs once on a fresh top load and
not on a hash load, refresh-at-section, or history restore.

## Scenario 3 — Reduced motion, no JavaScript, print (P1)

1. Enable OS "reduce motion"; reload Home and both product pages.
2. With the page open, toggle reduce motion off then on.
3. Disable JavaScript (or block hydration) and reload the prerendered pages.
4. Print-preview Home and a product page.
5. Run keyboard and screen-reader spot checks; run axe in the test suite.

Expected: reduced motion shows all content immediately with no stagger, scale, translation, or
entrance; a live preference change completes any pending entrance; no-JS HTML is fully visible and
contains no hidden motion styles; print shows every section fully; focus order, focus visibility,
reading order, headings, landmarks, and target sizes are unchanged; axe reports no new critical or
serious violations.

## Scenario 4 — Product section-level adoption (P2)

1. Open Walday and Walplay in English and Spanish.
2. Scroll each page; reveal Overview, Features, Technical, Process, Project Links, and Sibling
   Navigation.
3. Interact with the gallery, lightbox, architecture diagram, disclosures, links, and sibling
   navigation.
4. Inspect product Hero and Gallery while loading and scrolling.

Expected: exactly the six eligible sections reveal once with the section-level entrance and no item
choreography; product Hero and Gallery receive no motion from this feature; existing interactions,
focus, and accessibility are preserved; eligibility/order/timing/final state are identical across
products and locales, with no product-identifier branch.

## Scenario 5 — Responsive and visual review (P2)

1. At 375, 768, 1024, 1280, and 1440 px, in English and Spanish, load Home and both product pages.
2. Reveal every section and inspect overflow, clipping, and layout stability.

Expected: all 10 locale/width combinations show no unexpected horizontal overflow, clipping, or
layout shift attributable to motion; the effect is subtle, coherent, and restrained, and no effect
exceeds the complexity budget (FR-073/FR-076, SC-010).

## Scenario 6 — Observer and bundle evidence (P2)

1. In tests, assert that after all reveal boundaries trigger, active observed targets reach 0, no
   per-item observers exist, and no scroll/resize/orientation listeners or timers are added.
2. Build for production and measure gzip sizes for the Home entry and each product entry, splitting
   shared from page-specific chunks.
3. Confirm the not-found page and other non-adopting entries import no motion code.

Expected: active reveal observations reach 0; only opacity/transform animate; measured gzip deltas
are recorded for Home and product entries with shared/page-specific separation; no budget is claimed
as approved; the values are presented to the owner for acceptance (FR-074/FR-075, SC-018).

## Evidence to record

- Real terminal output for each canonical script.
- Browser captures or recordings for Home Hero and section choreography, a product section reveal,
  reduced motion, no-JS, print, and the five widths in both locales.
- The bundle measurement table (entry, shared chunk, page-specific chunk, gzip delta).
- The owner acceptance decision for the measured bundle delta, recorded in `D-021` or the PR.

Do not present design references, mockups, or fabricated images as implementation evidence.
