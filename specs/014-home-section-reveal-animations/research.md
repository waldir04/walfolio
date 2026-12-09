# Phase 0 Research: Home Section Reveal Animations

**Feature**: `014-home-section-reveal-animations` | **Date**: 2026-12-09

The plan's Technical Context has no unresolved `NEEDS CLARIFICATION`. This document records the
implementation-shaping decisions, the evidence behind them, and the alternatives rejected. It was
produced after inspecting the repository, the governing documents, and the actual `motion@15.0.2`
package internals (framer-motion 15.0.2, motion-dom 15.0.2, motion-utils 15.0.0).

## R-001 — Animation library and public API

**Decision**: Add `motion` (Motion for React) as the only new runtime dependency and import from
`motion/react`. Use `motion.div` for the opacity/transform animation, `useInView(ref, { once: true,
amount: 0.2 })` for viewport detection, and `MotionConfig reducedMotion="user"` as the global policy
at the Home composition root.

**Rationale**:

- `npm view motion version` reports `15.0.2`; `peerDependencies` declare `react` and `react-dom`
  `^18.0.0 || ^19.0.0`, matching the project's React 19 line; license is MIT.
- Official documentation confirms `import { motion, MotionConfig } from "motion/react"`,
  `useInView(ref, { once, amount })`, `motion.div` with `animate`/`transition`, and
  `MotionConfig reducedMotion="user"`.
- `useInView` returns a boolean, is `0.6 kB` per the docs, accepts `once` (stop observing and stay
  true) and `amount` (`"some" | "all" | number`), and uses a shared `IntersectionObserver` per
  root/settings. This satisfies FR-024 (real viewport intersection), FR-025/FR-026 (once), FR-027
  (observer release, no scroll listeners), and FR-065 (Motion viewport detection).
- `motion.div` with `initial={false}` renders the `animate` values and disables the enter animation,
  which is required so the server output is visible rather than pre-hidden.
- `MotionConfig reducedMotion="user"` is the documented global reduced-motion configuration.

**Alternatives considered**:

- Native CSS transition plus a hand-written `IntersectionObserver`: viable and dependency-free, but
  the spec selects Motion and explicitly asks for its viewport detection instead of a custom
  visibility implementation; it would also be a second in-house motion mechanism.
- `whileInView`: works, but it couples visibility to animation state and is harder to gate behind a
  client-only arming step; `useInView` gives an explicit boolean that the decision model can drive.
- GSAP or another animation library: rejected by the spec and would duplicate capability.

## R-002 — Animation boundary placement

**Decision**: Render one `RevealBoundary` inside the `SectionShell` content area of each eligible
Home section, wrapping that section's children. Do not wrap the `<section>` element, do not modify
`SectionShell`, and do not animate Hero or Footer.

**Rationale**:

- `SectionShell` owns the stable fragment `id`, `aria-labelledby`, surface, diagonal boundary,
  section padding, and `Container`. Animating inside the `Container` keeps the fragment target,
  landmark, and document geometry intact (FR-005, FR-010, FR-022, FR-032).
- One boundary per section keeps one observer per section and one cohesive entrance (FR-019,
  FR-020, FR-027) with no per-item stagger (FR-021).
- `SectionShell` is shared by product pages (`src/pages/product/ui/sections/*`). Putting Motion into
  `SectionShell` would pull Motion into product chunks and violate the dependency boundary
  (FR-059). Instead, only the seven eligible Home section components import the feature.
- Hero uses `SectionShell id="top"` and stays untouched (FR-003). Footer is a plain `<footer>` and
  gets no wrapper (FR-004).

**DOM impact**: The boundary is a single neutral block `div` (`motion.div`) inside the existing
`Container`. It adds no landmark, heading, focus target, id, margin, padding, height, or order
change. The contract requires that only `opacity` and `transform` are applied to it.

**Alternatives considered**:

- Modifying `SectionShell` with a `reveal` prop: rejected because shared must not import features,
  and because product pages share the component.
- Wrapping the whole `<section>`: rejected because animating transform on the fragment target can
  move/resize the target and change navigation geometry.
- One wrapper per card or paragraph: rejected by FR-019/FR-020 and would multiply observers.

## R-003 — Server output, no-JavaScript, and no hidden first frame

**Decision**: Render every boundary visible by default in render output. Apply the hidden reveal
state only on the client, in a `useLayoutEffect` after mount, and only to eligible below-fold,
non-destination sections. Use `initial={false}` so Motion renders the current target values without
an enter animation.

**Rationale**:

- The Home document is prerendered at build time (`scripts/prerender.ts`, `renderPageForPath`) and
  hydrated on the client. Emitting `opacity: 0` into that HTML would make content unreadable with
  JavaScript disabled, before hydration, or on hydration failure (FR-044, §6.6).
- `useLayoutEffect` runs after DOM mutation but before paint; arming below-fold sections there
  avoids a visible hidden frame. Sections already in the initial viewport are never armed, so they
  are never briefly missing (FR-029).
- `initial={false}` plus `animate` values of the visible state on the first render keeps server and
  client output consistent and visible.
- Print and reduced-motion stylesheets add `[data-reveal] { opacity: 1 !important; transform: none
  !important; }` as a CSS safety net for print and any client failure.

**Alternatives considered**:

- `whileInView` with `initial="hidden"`: rejected because the hidden style would be present in SSR
  output and before hydration.
- Hiding after paint: rejected by §6.6(2); below-fold arming before paint is strictly safer.
- A CSS-only reveal: cannot satisfy once-only, hash-destination, and reduced-motion-change rules
  without custom JavaScript.

## R-004 — Arming decision and hash/viewport handling

**Decision**: Extract a pure decision function with inputs `{ sectionId, hash, prefersReducedMotion,
rect, targetTop, viewportHeight }` returning `"visible" | "armed"`. It resolves to `visible` when
reduced motion is active, when the section is the current hash target, or when the section will
intersect the viewport after the destination scroll. Otherwise it arms.

**Rationale**:

- Normal load: `targetTop` is 0, so the comparison is the section's current viewport geometry. A
  section already visible is never hidden (FR-029).
- Fresh hash load, refresh at a section, and cross-page `/#section` arrival: the browser or
  `useAnchorFocus` scrolls the target to the top of the viewport. At mount, all rects are measured at
  the same scroll position, so `adjustedTop = rect.top - targetTop` is the section's top after the
  destination scroll, independent of the current scroll. Sections whose adjusted rectangle
  intersects `[0, viewportHeight)` are exposed immediately; others are armed and reveal normally when
  they later enter the viewport. This keeps the destination and its neighbours visible (FR-033,
  FR-034, FR-040) without suppressing animation for the rest of the page (SC-001).
- `useAnchorFocus` remains the single owner of hash scrolling and focus. The reveal feature only
  observes the hash and cooperates; it never scrolls, focuses, adds a timeout, or replaces the
  navigation mechanism (FR-037, FR-038, FR-039).

**In-page hash change**: `RevealSystem` subscribes to `hashchange` and `popstate` once and exposes
the active hash. A boundary whose `sectionId` matches the new hash sets an `instant` flag and clears
`armed`, so the destination becomes visible in the same update, without waiting for the observer.
Other armed sections remain armed and animate when they enter the viewport.

**Alternatives considered**:

- Suppressing all reveals on any hash load: rejected because it would violate SC-001 for non-target
  sections.
- Relying on the IntersectionObserver for the destination: rejected by FR-040 and FR-034.
- `scrollIntoView`/`setTimeout` compensation in the reveal feature: rejected by FR-037 and by the
  existing navigation ownership.

## R-005 — One-time state and observer lifecycle

**Decision**: Keep `armed`/`instant` state per boundary in React memory for the page visit. Use
`useInView(..., { once: true })` so the observer stops after the first intersection. Never store
reveal state in storage, cookies, the URL, or cross-tab state.

**Rationale**:

- `once: true` makes `useInView` unobserve the element and always return `true` after the first
  intersection, satisfying FR-025/FR-026/FR-027.
- Motion shares one `IntersectionObserver` per root and settings across components, so the Home page
  uses at most one observer for all boundaries, observing each eligible element once and releasing
  it after reveal. This is stronger than "one per section" and still satisfies SC-006.
- Because the state is component memory, locale changes, re-renders, and StrictMode re-mounts do not
  reset it in a way that replays the visible outcome; tests assert no duplicate observers/animations.
- No scroll, resize, or orientation listener is added; the only subscriptions are Motion's
  observer, one `hashchange`/`popstate` pair in `RevealSystem`, and one `matchMedia` change listener
  for reduced motion.

**Alternatives considered**:

- A module-level revealed set: rejected as unnecessary global state and a cross-test/cross-instance
  hazard.
- `localStorage` persistence: rejected by FR-025 (per visit only) and privacy/static constraints.

## R-006 — Reduced motion

**Decision**: Implement a small `usePrefersReducedMotion` hook (`window.matchMedia("(prefers-reduced-
motion: reduce)")` with a `change` listener and a `false` server/default snapshot) and use it to
bypass arming and complete any pending reveal instantly. Also render `MotionConfig
reducedMotion="user"` for the global Motion policy.

**Rationale**:

- Verified from `framer-motion@15.0.2`: `useReducedMotion()` reads `prefersReducedMotion.current`
  once through `useState` and does **not** subscribe for re-renders, despite the documentation's
  wording. FR-045 requires the effect to react to a preference change after load, so a dedicated
  reactive hook is required.
- Under reduced motion the boundary must never arm, must have `opacity: 1`, `translateY(0)`, and no
  entrance transition (FR-042). `MotionConfig reducedMotion="user"` alone only disables transform
  animations and leaves opacity animations running, so it is a policy/net, not sufficient proof on
  its own.
- The global CSS reduced-motion block is retained and extended with a `[data-reveal]` safety rule.
- Known library behavior: Motion's `VisualElement` calls `warnOnce(...)` in development when reduced
  motion is detected, emitting one console warning. The dedicated reduced-motion test asserts and
  clears that one warning explicitly so the zero-warning policy remains meaningful; the library
  initializes this state once per module, so reduced-motion tests are isolated in their own file.

**Alternatives considered**:

- `useReducedMotion()` from Motion: rejected for reactivity and warning coupling.
- CSS-only reduced motion: insufficient because Motion applies inline transform/opacity values.

## R-007 — Test-environment considerations for Motion

**Decision**: Provide a jsdom-safe default `IntersectionObserver` stub in `src/test/setup.ts` and use
the existing controllable double (`installIntersectionObserver`) in reveal tests, installed before
the render under test.

**Rationale**:

- Verified from `framer-motion@15.0.2`: `useInView` calls `observeIntersection`, which calls
  `new IntersectionObserver(...)` unconditionally inside an effect. jsdom has no
  `IntersectionObserver`, so rendering a boundary without a stub throws. A no-op default stub in
  setup keeps unrelated Home/page tests safe; the controllable double overrides it where behavior is
  asserted.
- Motion stores shared observers in a module-level `WeakMap` keyed by root and serialized options.
  Within one test file, install the controllable double before the first boundary render and keep it
  installed; components then reuse the controllable observer, and `triggerIntersection` reaches it.
  Do not re-install mid-file in a way that leaves a cached observer outside the new instance list.
- Motion applies animations through `requestAnimationFrame`. State assertions should use the
  boundary's own `data-reveal-state` (deterministic React state) for arm/reveal transitions, and use
  `waitFor` only where the final inline style must be observed. `MotionConfig` accepts a
  `skipAnimations` option if instant final styles are needed in a specific test.
- `useInView`'s `once` path calls the stop function as soon as `isIntersecting` becomes true, so a
  test can assert the observed target count returns to zero.

**Alternatives considered**:

- A custom reveal hook over the existing double: rejected by FR-065 (use Motion viewport detection).
- Installing the double globally for all tests: rejected because it changes the helper's explicit
  install/restore contract used by existing tests.

## R-008 — Tokens and constants

**Decision**: Record the owner-approved values in `docs/design/design-system.md` before code uses
them, add `--motion-reveal-duration: 500ms` and `--motion-reveal-offset: 24px` to `tokens.css`
(reusing `--motion-easing-standard`), and define typed constants for the JS-driven Motion values
(`0.5` s, `24` px, `0.2` threshold, `[0.2, 0, 0, 1]` easing). Add a contract test that parses
`tokens.css` and asserts the CSS and TS values agree.

**Rationale**:

- Motion animates through JavaScript values, not CSS transitions, so numeric constants are needed;
  CSS tokens remain the documented source of truth for design and for any CSS safety rules.
- A cross-check prevents drift between the design system tokens and the runtime values.
- The 20% threshold is an observer ratio, not a CSS value; it is documented as a design-system
  motion rule rather than a CSS custom property.

**Alternatives considered**:

- Animating `var(--…)` values: Motion does not resolve CSS variables as numeric animation targets
  reliably; rejected.
- Hardcoding values only in TS: rejected because Constitution III and FR-066 require design-system
  documentation and token governance.

## R-009 — Bundle measurement

**Decision**: Measure the production Home entry gzip delta with and without the feature using the
canonical `npm run build` output, record the baseline and new sizes, and report the result in the
implementation PR and the quickstart validation record. Do not invent a budget or claim an
unmeasured saving.

**Rationale**:

- Bundlephobia reports the full `motion` graph at roughly 70.5 kB gzipped as an upper bound; the
  actual Home entry cost after tree-shaking and code splitting is the only meaningful number
  (FR-055).
- The dependency is confined to the Home reveal feature and Home page chunk, so product entries
  should be unchanged; the measurement should distinguish Home from shared/product chunks.

**Alternatives considered**:

- Relying on the Bundlephobia figure as the acceptance number: rejected as a third-party upper
  bound, not a repository measurement.
- Code-splitting Motion into a separate async chunk: not planned for the initial implementation
  because the reveal is required below the fold on Home and an async boundary would add complexity;
  if the measured cost is unacceptable, this is the first mitigation to evaluate before the native
  fallback.

## R-010 — Dependency exclusion boundary

**Decision**: Allow direct `motion`/`motion/react` imports only in `src/features/home-section-reveal/`.
Permit `src/pages/home/` to import the feature's public API, but not Motion directly. Add a source
contract test.

**Rationale**:

- FR-059 forbids Motion in product detail pages, the not-found page, site chrome, galleries,
  lightboxes, and navigation modules. A file-level import scan is a cheap, durable guard.
- `SectionShell` remains Motion-free, so shared UI cannot accidentally pull the dependency into
  product chunks.

**Alternatives considered**:

- Relying on review only: rejected because the constitution requires durable boundaries and the
  spec requires a contract assertion.
