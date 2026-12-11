# Phase 0 Research: Mobile Menu Motion and Wal-Brand Favicon

All spec decisions are resolved (OD-1, OD-2, OD-3). No `NEEDS CLARIFICATION` remains. This document
records the technical decisions and the alternatives that were rejected.

## R1. How to animate a native modal without losing modal semantics

**Decision**: Keep the native `<dialog>` as the only modal element and animate its contents with the
existing `motion` runtime. The dialog and its `::backdrop` become transparent; an internal
`aria-hidden` full-viewport backdrop layer and an opaque full-height panel are the animated layers.
`showModal()`, native focus containment, Escape, inert background, and native focus return are
retained. A native `cancel` listener prevents the browser's immediate dismissal and routes Escape
through the shared close lifecycle.

**Rationale**: Native `<dialog>` supplies the accessibility and top-layer behavior the spec requires
(FR-013). Animating the dialog element or its pseudo-element directly makes completion and backdrop
timing fragile: `::backdrop` is not script-animatable by the element animation APIs, and a closed
dialog loses its top layer immediately. An internal backdrop layer plus Motion variants gives
deterministic sequencing while keeping the dialog mounted until exit completes.

**Alternatives considered**:

- Custom `div` overlay with `role="dialog"`, manual focus trap, and `inert` toggling — rejected:
  reimplements native behavior, increases accessibility risk, and contradicts the preserved native
  semantics.
- CSS `@starting-style`/`allow-discrete` dialog transitions — rejected for this iteration: close
  transitions on `display: none` dialogs and their pseudo-elements are harder to bound and test
  deterministically, and browser behavior differs.
- Animating the `<dialog>` opacity only while leaving the native backdrop static — rejected: the
  backdrop still appears in one frame, failing the sequential reveal and feeling abrupt.

## R2. Deterministic completion, interruption, and bounded fallback

**Decision**: Use an explicit phase machine (`closed → opening → open → closing → closed`) and a
completion budget derived from approved values: reveal duration (500 ms) + panel stagger step
(50 ms) + maximum stagger spread (200 ms) = 750 ms. Exit finalization is scheduled at that budget;
reduced motion uses a synchronous path with no timer. A ref guard rejects stale timers and duplicate
close requests, and `closing` is idempotent. A native `close` listener syncs externally triggered
closes.

**Rationale**: A reported animation completion is not guaranteed (background tab, interrupted
transition, unsupported animation), and FR-005/FR-008 require dismissal before unmount plus a
bounded fallback. Using the maximum approved choreography duration as the single completion budget
satisfies both the normal path and the fallback path, and makes tests deterministic with controlled
timers. Entering `closing` from `opening` leaves the visual state continuous; Motion animates from
the current values instead of restarting.

**Alternatives considered**:

- Wait only for `transitionend`/`animationend` — rejected: may never fire, and pseudo-elements and
  interrupted transitions complicate event attribution.
- Wait only for Motion `onExitComplete` — rejected as the sole mechanism: robust in browsers but not
  a bounded fallback, and harder to force in tests. The budget remains authoritative.
- Unmount immediately and animate a cloned overlay — rejected: duplicates navigation links and
  focus targets and risks FR-015/FR-014 violations.

## R3. Reduced motion and print

**Decision**: Reuse the existing reactive `usePrefersReducedMotion` hook, promoted through the
`section-motion` public API. Under `prefers-reduced-motion: reduce`, open and close set state
synchronously, render no entrance/exit variants, and never schedule a close timer. Add print safety
CSS so any menu layers that are rendered in print are fully visible with no transform/opacity
animation, and no close is delayed by JS timers (reduced-motion path or immediate dismissal).

**Rationale**: The hook already subscribes to `matchMedia` changes, which the constitution and spec
require. A synchronous path is the only way to guarantee zero animation delay (SC-002) and avoids a
one-frame exit in jsdom/browsers.

**Alternatives considered**:

- Rely only on CSS `motion-reduce` — rejected: CSS removes visual motion but JS would still wait for
  the 750 ms budget before unmounting, violating FR-009.
- A second reduced-motion implementation in `site-navigation` — rejected: duplication and drift.

## R4. Favicon delivery in the static MPA and prerender pipeline

**Decision**: Add `<link rel="icon" href="/logo.svg" type="image/svg+xml" />` and
`<meta name="theme-color" content="#0B1215" />` to every published shell: `index.html`,
`es/index.html`, the four product shells, and both `404` shells. Keep `public/logo.svg` unchanged;
Vite copies `public/` to `dist/`, and the root-absolute URL resolves from `/`, `/es/`, nested
product paths, and the 404 document served for unknown paths. Do not add an apple-touch icon, mask
icon, manifest, or raster asset because none is approved.

**Rationale**: The head tags must exist in the served HTML before JavaScript, and the prerender step
only injects title/description/robots; it does not build icon tags. Root-absolute paths are stable
across the MPA and locale directories. A build check (`scripts/check-dist.mjs`) verifies the asset
and tags in the final artifact, turning SC-005 into an observable guard rather than a manual hope.

**Alternatives considered**:

- Inject the tags from `applyDocumentMetadata` — rejected: the client effect runs after load, so the
  first request would not carry the icon; SSR-only injection would still miss the static 404 shells.
- Put the icon in a subdirectory or use a relative path — rejected: relative paths break from `/es/`
  and nested product URLs or duplicate references.
- Add an `apple-touch-icon` by redrawing or rasterizing the SVG — rejected: FR-024/FR-025 prohibit
  inventing an unapproved asset.
- Change `preview.html`/preview shells — rejected: they are non-public and excluded from `dist`;
  browser identity is a published-document concern.

## R5. Desktop hover/focus scope

**Decision**: Add the existing approved pointer-only lift (`HOVER_LIFT_CLASS`, 4 px, transform only)
to the desktop navigation links. Keep the global focus-visible outline, target sizes, and layout
unchanged. If owner review finds it inconsistent with the verified reference, remove it and record
the omission.

**Rationale**: This reuses an already-approved token and CSS contract, adds no visual language, and
is automatically suppressed under reduced motion and on touch-only devices by the existing global
rules. The desktop navigation is secondary; no new animation duration or easing is introduced.

**Alternatives considered**:

- Leave desktop unchanged — allowed by OD-3, but the owner approved a restrained enhancement; the
  existing utility makes the approved path low risk.
- Add a new color, underline, scale, or shadow treatment — rejected: would introduce an unapproved
  visual pattern or exceed the verified reference.

## R6. Token status and governance record

**Decision**: Use only the spec 015 approved values and derive all menu delays from them. Record that
`motion.easing-standard` is still labeled Proposed in `design-system.md` §9 while spec 019 explicitly
reuses it as owner-approved (OD-2). Do not edit the design documents, do not mark OI-01/OI-13
resolved, and do not add a new motion token.

**Rationale**: FR-017/FR-018 permit reuse of approved values and block new menu-specific values.
FR-027 requires the open design decisions to remain open. Updating design-document status is a
separate owner-approved task. The plan therefore treats the spec's explicit owner decision as the
authority for this feature and documents the documentation-status gap instead of silently resolving
it.

**Alternatives considered**:

- Propose a menu-specific timing and update the design system — rejected: OD-2 explicitly reuses the
  shared values, and any new value would block implementation under FR-018.
- Mark OI-01/OI-13 resolved in the design documents — rejected: out of scope and unapproved.
