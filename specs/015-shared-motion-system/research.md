# Phase 0 Research: Shared Motion System and Home Visual Polish

**Feature**: `015-shared-motion-system` | **Date**: 2026-12-09

The plan's Technical Context has no unresolved `NEEDS CLARIFICATION`; the specification records all
owner-authorized values in its Clarifications. This document records the implementation-shaping
decisions, the evidence behind them, and the rejected alternatives, after inspecting the repository,
the governing documents, spec 014's implementation, and the installed `motion@15.0.2` package.

## R-001 — Where the shared contract lives

**Decision**: Rename `src/features/home-section-reveal/` to `src/features/section-motion/` and make
it the single page-agnostic contract consumed by both `pages/home` and `pages/product`.

**Rationale**:

- Constitution IV requires imports to flow downward; `pages` may compose `features`, so a
  page-agnostic feature is the correct layer and needs no layer exception.
- `shared` MUST NOT hold business rules; reveal policy and choreography are feature behavior, not a
  primitive. Keeping it in `features` also preserves 014's dependency boundary (Motion imports stay
  in one feature) while allowing both page families to consume it through a public API.
- The existing files (`revealConstants`, `revealTypes`, `revealDecision`, `usePrefersReducedMotion`,
  `RevealSystem`, `RevealBoundary`) already have the right responsibilities; renaming and extending
  them avoids duplication and a parallel second mechanism.

**Alternatives considered**:

- `shared/ui/motion`: defensible for a primitive, but it would put reveal policy in `shared` and
  blur Constitution IV's "no business rules" rule.
- Keep `home-section-reveal` and add a product copy: violates FR-003/FR-039 (product pages must not
  copy Home logic) and duplicates observers and decisions.
- Put the provider in `app`: over-broad; the system must not run on the not-found page, and FR-078
  forbids motion cost on pages that do not adopt it.

## R-002 — Provider scope and SSR visibility

**Decision**: Keep a scoped provider (`SectionMotionProvider`, the evolved `RevealSystem`) inside
each adopting page composition (`HomePageLayout` around Home `main` content, `ProductPage` around
the product `main` content). The provider owns the reactive reduced-motion subscription, the
active-hash/history-restore context, and `MotionConfig reducedMotion="user"`. All boundaries render
visible on the server and first client render; only a client-only layout-effect decision may arm
below-fold, non-destination sections before paint.

**Rationale**: This retains 014's proven SSR/no-JS guarantee and avoids an `app`-global cost.
Product and Home providers are the same component, so behavior cannot drift. Hash and history
behavior stay single-owner with `useAnchorFocus`; the provider only reads state (FR-041–FR-048).

**Alternatives considered**: A global `app` provider (adds motion cost to non-adopting pages); a
custom observer per page (duplicates logic and violates FR-001/FR-003).

## R-003 — Stagger orchestration without per-item observers

**Decision**: Add `RevealGroup` and `RevealItem` to the feature. `RevealGroup` is one boundary with
a single `useInView` trigger (retained) and orchestrates children with Motion variants and
`staggerChildren`/`delayChildren`. `RevealItem` renders a `motion.div` wrapper that inherits the
parent variants. Stagger is capped by a pure `choreography.ts` helper that maps an item index to a
delay group: indices 0–3 use the 50 ms step; all later indices join the final batch, so the spread
never exceeds 200 ms.

**Rationale**: FR-007/FR-008 require one trigger per section and forbid per-item observers. Motion's
parent variant propagation is the documented mechanism; the cap is enforced in one pure function and
unit-tested. Item wrappers are presentation-only; they add no heading, landmark, list semantics, or
focusable element and do not change reading order (FR-005, FR-006). Existing cards, disclosure
behavior, and anchors keep their own semantics.

**Alternatives considered**:

- One `IntersectionObserver` per card: explicitly forbidden (FR-008).
- CSS-only `transition-delay` per item with a hand-written observer: works, but forks the motion
  mechanism away from the approved Motion dependency and duplicates state.
- Per-item `useInView`: creates nested observers and replays; rejected.

## R-004 — Hover lift as a tokenized, pointer-only CSS behavior

**Decision**: Implement hover lift as a small class contract (`data-hover-lift` / `.motion-hover-lift`)
using `transform: translateY(calc(var(--motion-hover-lift) * -1))`, the existing fast duration, and
the standard easing, inside an explicit `@media (hover: hover) and (pointer: fine)` query. No JS
pointer detection and no Motion hover state.

**Rationale**: FR-020 requires pointer-only, transform-only, ≤4 px, standard easing, existing fast
duration, and no information conveyed by hover alone. A CSS media query is the native, baseline way
to express hover capability, adds no listener, and cannot stick on touch. The existing
`prefers-reduced-motion` rule already suppresses transitions.

**Alternatives considered**: Motion `whileHover` (runs JS and needs a capability check); `:hover`
alone (sticks on touch); a new hook with `matchMedia` (extra listener for no benefit).

## R-005 — Hero mount-time exception

**Decision**: Add `HeroReveal`, used only by `HeroSection`. It renders visible on the server and
first client render, then in a client-only layout effect arms the sequence only when there is no
section hash, no reduced motion, and the navigation type is not `back_forward`. On mount it plays
once via a `played` ref/state. It uses at most four groups: heading; body; action group (primary,
secondary, and GitHub when present); portrait. The portrait uses fade/scale only (no translation).
Locale changes and re-renders never re-arm it.

**Rationale**: FR-011 makes the Hero the single approved mount-time entrance exception; its hash,
reduced-motion, no-JS, print, and history-restore suppression are explicit. Detecting restore with
`performance.getEntriesByType('navigation')[0]?.type === 'back_forward'` is a read-only platform
API, safe under SSR, and needs no storage (FR-010, FR-044). The GitHub link is conditional, so the
action group renders as one group whether or not it is present, avoiding empty stagger steps.

**Alternatives considered**: Reusing the scroll observer for the Hero (violates FR-011); always
playing on mount (replays on history/locale); storing "played" in `sessionStorage` (forbidden
persistent/cross-tab state).

## R-006 — Reveal policy, destination protection, and reduced motion

**Decision**: Generalize the pure `decideReveal` policy to take a trigger mode (`scroll` or
`mount`), the section key, the active hash, reduced motion, history restore, and measured geometry.
Evaluation order, first match wins: reduced motion → visible; hash match → visible; history restore
→ visible for previously revealed state; mount trigger → arm only for the Hero exception; otherwise
a section intersecting the initial viewport → visible; everything below the fold → armed. A
reduced-motion change after load or an active-hash change forces an armed section to the final
visible state.

**Rationale**: This preserves 014's proven order and protections while adding mount/history/locale
cases required by 015. The function stays total and side-effect free for unit tests. Reduced motion
is reactive (`matchMedia` change listener), not a one-time read (FR-050/FR-051).

**Alternatives considered**: Reading geometry in render (breaks SSR); one decision per item
(violates FR-007); skipping the initial-viewport check (hides first-frame content).

## R-007 — Token exposure and parity

**Decision**: Document the eight semantic motion tokens in `design-system.md` §9 as Approved, add
CSS custom properties to `tokens.css` (`--motion-reveal-scale-start: 0.98`,
`--motion-stagger-step: 50ms`, `--motion-stagger-max-items: 4`, `--motion-stagger-max-spread:
200ms`, `--motion-hover-lift: 4px`, retaining duration/offset/threshold), and mirror them as typed
constants in `motionConstants.ts`. A contract test parses CSS and documentation and asserts
equality with the constants (FR-059–FR-061, SC-017).

**Rationale**: Constitution III requires `design-system.md` first and semantic consumption. Numeric
non-length tokens (max items, scale, threshold) live as CSS custom properties where meaningful and
as typed constants where CSS does not consume them; the contract test is the single equality proof.
`motion.easing-standard` is reused, not replaced.

**Alternatives considered**: Tailwind theme-only tokens (not consumable by Motion); duplicating
values in code without docs (violates token governance); inventing a new easing (forbidden).

## R-008 — Product section-level adoption

**Decision**: In `ProductPage`, wrap the content of exactly Overview (`#overview`), Features
(`#features`), Technical (`#technical`), Process (`#process`), Project Links (`#links`), and Sibling
Navigation (`#sibling`) in a section `RevealBoundary` with the single entrance recipe. Do not wrap
`ProductHero` or `ProductGallerySection`. Eligibility is a static role map, never a product-id
branch. Provider wraps the product `main`.

**Rationale**: FR-034–FR-037 and §6.2 fix the scope. The six sections already render through
`SectionShell` with stable ids, so the boundary goes inside `Container` exactly like Home. The
gallery/lightbox and architecture connector keep their existing behavior and motion ownership
(016).

**Alternatives considered**: Wrapping the whole `main` (one observer for all sections, violates
one-trigger-per-section semantics and destination behavior); adding product item choreography
(explicitly out of scope); branching on `productId` (forbidden).

## R-009 — 014 migration and supersession

**Decision**: Move and rename the 014 feature; update Home imports; migrate
`src/test/home-section-reveal.contract.test.tsx` to `section-motion.contract.test.tsx` and extend
it. Add `docs/decisions/D-021-shared-motion-system.md` recording the system, budget, values, and
rejected alternatives (parallax, scroll-linked animation, blur/filter entrances, 3D, view
transitions). Update the relevant open item (OI-01) to reflect the resolved motion values and
remaining limitations. Do not edit spec 014's tasks or history.

**Rationale**: FR-062–FR-064 require the ADR and supersession record; renaming prevents a second
mechanism from lingering. The 014 contract test asserted the old boundary count and import path, so
it must follow the code; it is an implementation artifact, not 014's completed task record.

**Alternatives considered**: Leaving `home-section-reveal` as a re-export shim (permanent
duplication/dead path); keeping product adoption in `ProductPage` only (breaks the one-contract
requirement); editing 014 tasks (forbidden).

## R-010 — Bundle measurement and no-budget stance

**Decision**: After implementation, run the production build and record gzip sizes for the Home and
product entries, splitting shared from page-specific chunks. Present measured values to the owner;
claim no approved budget. Add a source check that pages without an adopting boundary do not import
the feature, so motion code is not loaded there.

**Rationale**: FR-074/FR-075 and SC-018 require measurement before a decision. Vite's manifest and
built chunk sizes provide the evidence; the shared feature chunk appears only where imported.
Tree-shaking plus the feature boundary keeps motion out of non-adopting entries.

**Alternatives considered**: Setting an upfront budget (not approved); optimizing before measuring
(premature); adding a performance dependency (forbidden).

## R-011 — Test strategy

**Decision**: Unit-test the pure decision and choreography functions; component-test
`RevealBoundary`, `RevealGroup`, `RevealItem`, `HeroReveal`, hover-lift eligibility, and the
provider; page-test Home per-section recipes and product section adoption; SSR-test visible output;
axe-test default and reduced motion; source-test token parity, dependency boundaries, no scroll
listeners/timers, no per-item observers, and no product-identifier branching. Manual browser
validation covers refresh/hash/back-forward/no-JS and the five widths in both locales.

**Rationale**: Constitution VIII requires behavior-focused Vitest/RTL tests and deterministic
time/media/observers; the existing doubles already provide that. Some browser journeys (real
refresh, bfcache, OS reduced motion) are not reproducible in jsdom and remain manual, as in 014.

**Alternatives considered**: Adding an E2E framework (DEF-19 not approved); snapshotting styles
(brittle and implementation-detail); testing Motion internals (not observable behavior).

## R-012 — Crossfade exclusion

**Decision**: Do not implement crossfade; the feature uses entrance, subtle scale, and hover lift.
Keep crossfade in the allowed vocabulary for a future approved use.

**Rationale**: FR-013 permits crossfade only when it needs no new state; every current need is met
by the smaller adjacent effect (FR-005, FR-022). Adding state or a second content layer would
violate the complexity budget.

**Alternatives considered**: Crossfading About/Life images (would need duplicate content/state);
blur/filter entrances (forbidden).
