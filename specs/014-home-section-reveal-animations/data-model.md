# Phase 1 Data Model: Home Section Reveal Animations

**Feature**: `014-home-section-reveal-animations` | **Date**: 2026-12-09

This feature has no persistent data, backend entity, content record, route, or URL state. The "model"
is the small set of presentation values and transitions that decide whether an eligible Home section
starts hidden, when it reveals, and how it coexists with reduced motion and fragment navigation. It
lives only in memory for the current document visit.

## 1. Domain types

### 1.1 `RevealSectionId`

```ts
type RevealSectionId =
  | 'skills'
  | 'about'
  | 'experience'
  | 'ecosystem'
  | 'video'
  | 'life'
  | 'contact';
```

Rules:

- `video` and `life` are eligible only when the corresponding section is published and rendered.
- `top` (Hero) and `footer` are not members and must never render a boundary.
- The ids match the `SectionShell` `id` values exactly; `video` and `life` have no navigation
  targets but still qualify as reveal ids for their own section.

### 1.2 `RevealState`

```ts
type RevealState = 'idle' | 'armed' | 'visible';
```

| State | Meaning | Visual result |
| --- | --- | --- |
| `idle` | Not armed; the section is visible from the start. Used on the server, in the first client render, for reduced motion, for already-visible sections, and for hash destinations. | opacity 1, translateY(0) |
| `armed` | The client has decided this below-fold, non-destination section may animate. | opacity 0, translateY(24px), applied instantly |
| `visible` | The section has entered the viewport (once), or was forced visible. | opacity 1, translateY(0) |

The boundary exposes this state as `data-reveal-state` for tests and contracts.

### 1.3 `RevealGeometry`

```ts
type RevealGeometry = {
  readonly top: number;       // element top relative to the viewport at decision time
  readonly height: number;    // element height
  readonly targetTop: number; // current hash target's top, or 0 when no target
  readonly viewportHeight: number;
};
```

Validation:

- Values come only from `getBoundingClientRect()` and `window.innerHeight` on the client.
- On the server, no geometry is read and the state stays `idle`.
- `targetTop` is measured at the same scroll position as `top`, so `top - targetTop` is the section's
  position after `useAnchorFocus` scrolls the destination to the viewport top.

### 1.4 `RevealDecisionInput`

```ts
type RevealDecisionInput = {
  readonly sectionId: RevealSectionId;
  readonly hash: string;                 // window.location.hash, e.g. "#skills" or ""
  readonly prefersReducedMotion: boolean;
  readonly geometry: RevealGeometry;
};
```

## 2. Pure decision function

```ts
type RevealDecision = 'idle' | 'armed';

const decideReveal = (input: RevealDecisionInput): RevealDecision;
```

Evaluation order (first match wins):

1. `prefersReducedMotion === true` → `idle` (FR-041, FR-042).
2. `hash === "#" + sectionId` → `idle` (FR-033, FR-040).
3. Compute `adjustedTop = geometry.top - geometry.targetTop` and
   `adjustedBottom = adjustedTop + geometry.height`.
4. If the adjusted rectangle intersects the current viewport
   (`adjustedTop < viewportHeight && adjustedBottom > 0`) → `idle` (FR-029, FR-033).
5. Otherwise → `armed`.

Notes:

- With no hash, `targetTop` is 0 and step 4 is the ordinary initial-viewport check.
- With a hash, step 4 exempts the destination and any section that will be visible after the
  destination scroll, and arms sections above or below that window so they still reveal when the
  visitor scrolls to them.
- The function is total, side-effect free, and unit-testable without a DOM.

## 3. Boundary state machine

### 3.1 Inputs

| Input | Source | Notes |
| --- | --- | --- |
| `sectionId` | prop | One of `RevealSectionId`. |
| `prefersReducedMotion` | `RevealSystem` context | Reactive to `matchMedia` changes. |
| `activeHash` | `RevealSystem` context | Updated on `hashchange`/`popstate`; initial value from `window.location.hash` on the client. |
| `inView` | Motion `useInView(ref, { once: true, amount: 0.2 })` | Becomes true on first intersection and stays true. |

### 3.2 Local state

| State | Type | Initial | Meaning |
| --- | --- | --- | --- |
| `armed` | boolean | `false` | The hidden starting state has been applied. |
| `instant` | boolean | `false` | The next visible state must be immediate (hash destination or reduced motion). |

### 3.3 Transitions

```text
mount (client, useLayoutEffect):
  decision = decideReveal({ sectionId, hash: window.location.hash,
                            prefersReducedMotion, geometry })
  decision === 'armed' ? setArmed(true) : setArmed(false)

useInView reports true:
  (no state change required; derived visible)

activeHash becomes "#" + sectionId:
  setArmed(false); setInstant(true)

prefersReducedMotion becomes true:
  setArmed(false); setInstant(true)

locale change / re-render:
  no reset of armed/instant; state persists

scroll away after reveal:
  useInView stays true (once); no transition back to armed
```

### 3.4 Derived render values

```ts
const hidden = armed && !inView && !instant && !prefersReducedMotion;
const duration = hidden || instant || prefersReducedMotion ? 0 : 0.5;
const target = hidden
  ? { opacity: 0, y: 24 }
  : { opacity: 1, y: 0 };
```

Invariants:

- `hidden` may be true only after a client mount decision, never on the server.
- Once `instant` is true, `hidden` is always false for the rest of the visit.
- `inView` being true always forces the visible target.
- The visible target is opacity 1, translateY 0; no residual margin or reserved space exists.

## 4. `RevealSystem` model

`RevealSystem` is the Home-scoped composition provider. It owns shared, non-content state:

| Field | Type | Rule |
| --- | --- | --- |
| `activeHash` | string | Initialized from `window.location.hash` on the client and `""` on the server; updated once per `hashchange`/`popstate`. |
| `prefersReducedMotion` | boolean | Initialized from `matchMedia("(prefers-reduced-motion: reduce)")` on the client and `false` on the server; updated on `change`. |

It also renders `MotionConfig reducedMotion="user"` around its children. It does not own section
content, approval state, locale resolution, or navigation.

## 5. Constants (owner-approved 2026-12-09)

| Name | Value | Design-system token | Notes |
| --- | --- | --- | --- |
| Reveal duration | `500 ms` (`0.5 s`) | `motion.reveal-duration` / `--motion-reveal-duration` | Within FR-014's 400–600 ms range. |
| Reveal offset | `24 px` | `motion.reveal-offset` / `--motion-reveal-offset` | Within FR-008's 20–24 px range; default. |
| Visibility threshold | `20%` (`0.2`) | `motion.reveal-threshold` | Observer `amount`; not a CSS custom property. |
| Easing | `cubic-bezier(0.2, 0, 0, 1)` (`[0.2, 0, 0, 1]`) | existing `motion.easing-standard` | Reused; no new easing token (FR-067). |

## 6. Observer and listener budget

| Resource | Budget | Enforcement |
| --- | --- | --- |
| Viewport observers | ≤ 1 per eligible section; Motion shares one observer across the Home page in practice | `useInView` with `once`; test asserts observed targets return to 0 after reveal. |
| Scroll listeners | 0 from this feature | Source contract scan. |
| Resize/orientation listeners | 0 from this feature | Source contract scan. |
| `hashchange`/`popstate` listeners | 1 pair in `RevealSystem` | Implementation review and test. |
| `matchMedia` change listeners | 1 in `RevealSystem` | Implementation review and test. |
| `setTimeout`/`setInterval` | 0 in the feature | Source contract scan. |
