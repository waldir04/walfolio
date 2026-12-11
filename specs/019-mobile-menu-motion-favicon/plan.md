# Implementation Plan: Mobile Menu Motion and Wal-Brand Favicon

**Branch**: `feat/019-mobile-menu-motion-favicon` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/019-mobile-menu-motion-favicon/spec.md`

## Summary

Add a phased entrance/exit choreography to the existing full-screen native `<dialog>` mobile menu and
adopt the owner-supplied `public/logo.svg` as the site favicon with the approved `#0B1215` theme
color. The menu keeps native modal semantics (top layer, inert background, focus containment,
Escape dismissal, focus return) and gains an explicit `closed → opening → open → closing → closed`
state machine. Motion reuses the approved spec 015 values through the existing `motion` runtime; no
new duration, easing, offset, scale, stagger, dependency, label, destination, DOM order, or visual
token is introduced. Exit completion is bounded by a budget derived from the approved values, so a
missing or interrupted animation can never leave the menu mounted, invisible, or focus-trapped.
Reduced motion and print skip all motion and apply state immediately. Desktop navigation receives a
restrained hover/focus enhancement using the existing approved hover-lift utilities. The favicon,
theme color, and build verification are added across every published English and Spanish document,
including both not-found documents, without marking OI-01 or OI-13 resolved.

## Technical Context

**Language/Version**: TypeScript 5.x, React 19, Node.js 26 LTS (D-001)

**Primary Dependencies**: Existing `motion` (15.x, `motion/react`), React, Tailwind CSS v4, Vite 8,
Vitest, React Testing Library. No runtime or development dependency is added.

**Storage**: N/A — static content authored in the repository; no backend, API, CMS, or storage.

**Testing**: Vitest + React Testing Library (jsdom), with the existing native-dialog and
`matchMedia` shims; axe-core for the existing accessibility suite. Animation timing is exercised
with controlled timers, not real elapsed time.

**Target Platform**: Static multi-page build served from the origin root (Cloudflare static assets);
modern browsers with native `<dialog>` and `prefers-reduced-motion`. Manual verification at 390 px,
768 px, and 1440 px.

**Project Type**: Single static React frontend (FSD-lite) with a build-time prerender step. No
backend or separate frontend/backend directories.

**Performance Goals**: Animate only opacity and transform; no layout shift, no horizontal scroll,
no first-paint animation. The `motion` runtime is already loaded by the application; report the
measured bundle delta (SC-006).

**Constraints**: Preserve native modal semantics and all navigation behavior; use only
owner-approved motion values; reduced motion and print suppress motion entirely; favicon and theme
color must resolve on every published document and both locales without a failed icon request;
desktop enhancement must not alter the verified layout or focus visibility.

**Scale/Scope**: One shared header used by the home, product, and not-found pages; four navigation
destinations plus the contact action; eight HTML shells (six prerendered published documents and two
`404` documents) plus the post-build check.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Notes |
| --- | --- | --- |
| I. Clean Code, Simplicity, and Maintainability (NON-NEGOTIABLE) | PASS | One small state machine in the existing `site-navigation` feature; no new layer, speculative abstraction, or duplicated motion system. |
| II. Strict TypeScript and Type Safety (NON-NEGOTIABLE) | PASS | Explicit phase, close-intent, and variant types; no `any`, assertion, or suppression is required. |
| III. Design Fidelity and Token Governance (NON-NEGOTIABLE) | PASS with recorded status note | Motion consumes approved spec 015 values only; no design token is changed. `motion.easing-standard` is recorded as Proposed in `design-system.md` §9 but is explicitly reused as an approved value by this spec's owner decision (OD-2). OI-01/OI-13 remain open; the menu choreography is a Proposed Walfolio extension with final visual acceptance at review. No design document is edited. |
| IV. FSD-Lite Architecture and Module Boundaries (NON-NEGOTIABLE) | PASS | Changes stay in `features/site-navigation`, `widgets/site-chrome`, `app/styles`, static shells, and the build check. Approved motion values/reduced-motion hook are consumed through the `section-motion` public API; no upward import. |
| V. Component Design and Function Syntax (NON-NEGOTIABLE) | PASS | Phase/timing logic lives in a model hook/module; dialog layers stay presentational with explicit props. |
| VI. Accessibility as a Requirement (NON-NEGOTIABLE) | PASS | Native `<dialog>` semantics are preserved; focus return and destination focus are explicit; reduced motion is honored; focus-visible outline is untouched; manual keyboard validation is in scope. |
| VII. Internationalization Readiness (NON-NEGOTIABLE) | PASS | Labels and destinations are unchanged and remain externalized; the favicon and theme color are locale-neutral. |
| VIII. Testing, Zero-Warning Policy, and Coverage (NON-NEGOTIABLE) | PASS | New model and UI contract tests use deterministic timers; zero unexpected warnings/rejections; accessibility coverage is retained. |
| IX. Performance and Media Efficiency | PASS | Opacity/transform only; no dependency; no route-level impact; bundle delta is measured and reported. |
| X. SEO, Metadata, and Semantic Structure | PASS | Only favicon/theme-color head tags are added; title, description, canonical, hreflang, robots, and the noindex not-found behavior are unchanged. |
| XI. Honest Content and Product-Status Accuracy (NON-NEGOTIABLE) | PASS | No product claim, visual, or status is added or implied. |
| XII. Static Architecture, Privacy, and Security (NON-NEGOTIABLE) | PASS | No backend, API, CMS, analytics, tracking, or third-party script is added. |
| XIII. Technology Stack and Dependency Governance (NON-NEGOTIABLE) | PASS | Uses the existing approved stack and the already-installed `motion` runtime; no new dependency or deferred technology is selected. |
| XIV. Automated Quality Gates, Git Workflow, and Commit Convention (NON-NEGOTIABLE) | PASS | Branches follow `feat/NNN-slug`; implementation must pass the canonical script contract. No commit, tag, push, or PR is created by this plan. |
| XV. Documentation, Decision Records, and Visual Validation | PASS | This plan, research, data model, contracts, and quickstart are recorded; visual evidence must come from the running implementation at review; no design document is silently altered. |

No gate violation requires Complexity Tracking. The only recorded tension is the pre-existing
Proposed status of `motion.easing-standard`; the spec's owner decision to reuse it is authoritative
for this feature, and a design-document status update remains an approval-gated follow-up.

## Project Structure

### Documentation (this feature)

```text
specs/019-mobile-menu-motion-favicon/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/
│   ├── menu-dialog.contract.md
│   └── document-head.contract.md
└── tasks.md             # Phase 2 output (NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
index.html                                   # + favicon link and theme color
404.html                                     # + favicon link and theme color
es/index.html                                # + favicon link and theme color
es/404.html                                  # + favicon link and theme color
products/walday/index.html                   # + favicon link and theme color
products/walplay/index.html                  # + favicon link and theme color
es/products/walday/index.html                # + favicon link and theme color
es/products/walplay/index.html               # + favicon link and theme color
public/logo.svg                              # owner-supplied canonical mark (untracked input)

src/features/site-navigation/
├── model/
│   ├── menuMotion.ts                        # NEW: phase types, delays, budget, variants
│   ├── menuMotion.test.ts                   # NEW: pure timing derivation
│   └── useMenuDialog.ts                     # REWRITE: phased state machine + close intents
├── ui/
│   ├── MobileNav.tsx                        # phase-aware trigger contract
│   ├── MobileMenuDialog.tsx                 # animated backdrop/panel/destinations/contact
│   └── MobileNav.test.tsx                   # UPDATED: all close paths, reduced motion, interruption
└── index.ts                                 # export any new public types/hooks

src/features/section-motion/
├── index.ts                                 # export the existing reduced-motion hook
└── model/usePrefersReducedMotion.ts         # reused unchanged

src/widgets/site-chrome/ui/SiteHeader.tsx    # desktop hover/focus lift on nav links

src/app/styles/global.css                    # reduced-motion/print safety for menu layers

scripts/check-dist.mjs                       # verify favicon asset + head tags in dist

src/test/
├── document.test.ts                         # UPDATED: favicon is now approved
├── favicon.contract.test.ts                 # NEW: every published shell + asset identity
└── prerender.contract.test.ts               # UPDATED if the head contract is asserted
```

**Structure Decision**: Keep the feature inside the existing FSD-lite slices. `site-navigation`
owns menu state, motion choreography, and the dialog UI; `widgets/site-chrome` owns the shared
header composition; `app/styles` owns cross-cutting reduced-motion/print safety; static document
shells and `scripts/check-dist.mjs` own browser identity delivery. No new layer, route, or feature
slice is introduced.

## Design and Implementation Approach

### Menu state machine

- Phases: `closed`, `opening`, `open`, `closing`. All transitions are total and guarded by a ref so
  a stale timer or native event cannot move the machine backwards.
- `open()`: from `closed`, call `showModal()` and enter `opening`; content mounts and plays the
  entrance; a derived timer marks the phase `open`. Interaction is never blocked (FR-003).
- Requested close (close control, Escape, destination, desktop crossing): from `opening` or `open`,
  enter `closing` exactly once, play the reverse choreography, and finalize only after the derived
  exit budget. From `closing`/`closed`, a repeated request is a no-op (FR-006, FR-007).
- Finalize: set `closed`, call `dialog.close()`, then apply the stored close intent — focus the
  trigger, the destination target, or the first desktop navigation target. `dialog.close()` keeps
  native focus return as a backstop; the explicit intent runs after it so destination/desktop focus
  wins.
- Reduced motion: `open()` reaches `open` synchronously and close finalizes synchronously; no timer,
  no animation, no delay (FR-009, SC-002).
- Bounded fallback: the same derived budget is the fallback when animation completion is not
  reported, so a background tab, interrupted transition, or unsupported animation still dismisses
  the menu and restores focus (FR-008).

### Choreography and approved values

- Reuse only spec 015 values: 500 ms reveal duration, 50 ms stagger step, 4-item cap, 200 ms maximum
  spread, 24 px offset, 0.98 scale start, and `cubic-bezier(0.2, 0, 0, 1)` easing.
- Entrance order: backdrop at 0 ms; panel at one stagger step (50 ms); destinations at panel delay
  plus the clamped stagger group (50–200 ms); contact action at panel delay plus the maximum spread
  (250 ms). Exit reverses the order and delay mapping. The maximum budget is therefore
  `500 + 50 + 200 = 750 ms`, derived from tokens rather than a new motion value.
- `menuMotion.ts` exposes the delay derivation, the phase type, and the entrance/exit variant
  builders. Tests assert the derivation and the reversed order without rendering.
- Only `opacity` and `transform` are animated. No shadow, filter, layout, or size animation is added;
  no element changes layout position (FR-004, FR-012).

### Native dialog and backdrop treatment

- The `<dialog>` remains the modal top-layer element and keeps native focus containment, Escape,
  inert background, and close events. Its own background and `::backdrop` become transparent.
- An internal `aria-hidden` backdrop layer inside the dialog carries the dimmed surface, followed by
  an opaque full-height panel. This makes the backdrop and panel separately animatable with the same
  runtime, avoids pseudo-element timing gaps, and keeps the visual result equivalent to the current
  `backdrop:bg-navy-800/60` overlay.
- A native `cancel` listener calls `preventDefault()` and routes Escape through the same close
  lifecycle; a `close` listener synchronizes externally triggered closes (FR-006, FR-013).
- While `phase !== 'closed'`, the header trigger stays `aria-hidden` and `tabIndex={-1}` and the
  dialog exposes the single close control. Content unmounts on `closed`, so no duplicate links
  remain (FR-014, FR-015).
- Motion wrappers preserve the existing DOM order: nav links stay `ul > li > a`; the contact action
  stays after the nav. No label, destination, or landmark is added or reordered (FR-016).

### Desktop navigation

- Add the existing approved pointer-only lift to desktop navigation links using
  `HOVER_LIFT_CLASS` from the `section-motion` public API (4 px, transform only). The global
  reduced-motion and hover media rules already suppress it on reduced motion and touch-only devices.
- Focus-visible outline and target sizes are untouched; no layout shift occurs. If review finds the
  lift conflicts with the verified reference, omit it and record the omission (FR-019, FR-020).

### Favicon and browser identity

- Use the owner-supplied `public/logo.svg` unchanged as the single icon source. Add
  `<link rel="icon" href="/logo.svg" type="image/svg+xml" />` and
  `<meta name="theme-color" content="#0B1215" />` to every published English/Spanish shell and both
  not-found shells. The absolute root path resolves from `/es/` and nested product URLs.
- Do not add an apple-touch icon, mask icon, manifest, or new raster asset: no approved asset exists
  (FR-024, FR-025). Preview shells stay non-public and unchanged.
- Extend `scripts/check-dist.mjs` to require `dist/logo.svg` and exactly one approved icon link and
  theme-color meta in every required document. This is verification of the published artifact, not
  a new CI gate.

### Testing and validation

- Pure model tests for phase guards, delay/budget derivation, and close-intent precedence.
- UI contract tests for entrance usability, each close path, focus return/destination focus, reduced
  motion, rapid interruption, bounded fallback, exactly one exposed close control, and no duplicate
  links while closed. Use controlled timers for the derived budget.
- Favicon contract test reads every published shell and the canonical asset; `document.test.ts`
  changes from "no favicon" to "exactly the approved favicon and theme color, still no other
  metadata/assets".
- Accessibility suite rerun; manual keyboard/focus and reduced-motion checks at 390, 768, and
  1440 px. Visual evidence is captured from the running implementation at review.

## Phase 0: Outline & Research

Completed in [research.md](./research.md). No `NEEDS CLARIFICATION` remains. Decisions cover native
dialog animation, deterministic completion/interruption, reduced-motion/print suppression, favicon
delivery in the MPA/prerender pipeline, and desktop affordance scope.

## Phase 1: Design & Contracts

- Entities and invariants: [data-model.md](./data-model.md)
- UI/DOM and focus contract: [contracts/menu-dialog.contract.md](./contracts/menu-dialog.contract.md)
- Published document head contract: [contracts/document-head.contract.md](./contracts/document-head.contract.md)
- Validation guide: [quickstart.md](./quickstart.md)

## Constitution Check (post-design)

Re-evaluated after Phase 1. All gates above remain PASS. The design introduces no new dependency,
layer, token, route, backend, analytics, or public conformance claim. The menu choreography uses only
approved values and remains a Proposed extension accepted for review; OI-01 and OI-13 are not marked
resolved, and no design document is edited. The favicon is delivered as an owner-supplied asset with
no invented variant. No unresolved clarification or gate failure blocks task generation.

## Complexity Tracking

No constitutional violations. No additional project, repository, or abstraction layer is
introduced.
