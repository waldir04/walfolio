# Phase 1 Data Model: Shared Motion System

**Feature**: `015-shared-motion-system` | **Date**: 2026-12-09

The feature has no persistence and no backend. All models are presentation-only, live for the
current document visit, and cannot change content, navigation, or locale. Types are designed for
strict TypeScript (`exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`) and live under
`src/features/section-motion/model/`.

## Entity: Motion Effect

One approved visual behavior from the vocabulary.

| Field | Type | Rules |
| --- | --- | --- |
| `kind` | `'entrance' \| 'scale' \| 'crossfade' \| 'hover-lift'` | Vocabulary is closed (FR-013). `crossfade` is allowed but unused in 015. |
| `properties` | readonly `'opacity' \| 'transform'`[] | Only these may animate (FR-012). |
| `tokens` | `MotionTokenSet` values | Every value comes from a token (FR-021). |
| `finalState` | `{ opacity: 1; scale: 1; translateY: 0 }` | Final geometry equals non-animated layout (FR-033/SC-013). |

**Relationships**: Effects compose into `ChoreographyRecipe`; each recipe is applied by one
`SectionMotionBoundary`.

**Validation**: `hover-lift` is pointer-only and transform-only, ≤ `motion.hover-lift`; `scale`
uses `motion.reveal-scale-start`; `entrance` uses duration/offset/easing tokens.

## Entity: Motion Token Set

Semantic values shared by documentation, CSS, and typed constants.

| Token | Type | Value | CSS custom property |
| --- | --- | --- | --- |
| `motion.reveal-duration` | duration | 500 ms (retained) | `--motion-reveal-duration: 500ms` |
| `motion.reveal-offset` | length | 24 px (retained) | `--motion-reveal-offset: 24px` |
| `motion.reveal-threshold` | ratio | 0.2 (retained) | not a CSS property |
| `motion.reveal-scale-start` | number | 0.98 | `--motion-reveal-scale-start: 0.98` |
| `motion.stagger-step` | duration | 50 ms | `--motion-stagger-step: 50ms` |
| `motion.stagger-max-items` | integer | 4 | `--motion-stagger-max-items: 4` |
| `motion.stagger-max-spread` | duration | 200 ms | `--motion-stagger-max-spread: 200ms` |
| `motion.hover-lift` | length | 4 px | `--motion-hover-lift: 4px` |
| `motion.easing-standard` | easing | `cubic-bezier(0.2, 0, 0, 1)` (reused) | `--motion-easing-standard` |

**Validation (FR-060/FR-061, SC-017)**: a contract test parses `tokens.css` and
`docs/design/design-system.md`, compares each value with the typed constants, and fails on drift.
`motion.duration-fast` remains the existing token used for hover lift.

## Entity: Reveal Policy

Pure decision inputs and outputs; no DOM access inside the decision.

```ts
type RevealTrigger = 'scroll' | 'mount';
type RevealSectionKey = HomeSectionId | ProductSectionId;

type RevealInput = {
  readonly trigger: RevealTrigger;
  readonly sectionKey: RevealSectionKey;
  readonly hash: string;
  readonly prefersReducedMotion: boolean;
  readonly historyRestore: boolean;
  readonly geometry: { top: number; height: number; targetTop: number; viewportHeight: number };
  readonly alreadyRevealed: boolean;
};

type RevealDecision = 'visible' | 'armed' | 'excluded';
```

**Evaluation order (first match wins)**:

1. `prefersReducedMotion` → `visible`.
2. `alreadyRevealed` → `visible` (once-only, no replay; FR-010).
3. `hash === '#' + section.anchorId` → `visible` (FR-041/FR-042).
4. `historyRestore` → `visible` (FR-044).
5. `trigger === 'mount'` → `armed` only for the Hero and only when no suppression applies; every
   other mount use → `excluded`.
6. Section intersects the post-destination viewport → `visible` (FR-011, no hidden first frame).
7. Otherwise → `armed`.

**Validation**: the function is total, side-effect free, and unit-tested for every branch and
boundary (20% threshold, zero-height viewport, above/below fold).

## Entity: Reveal State (component state)

| State | Meaning | `data-motion-state` | Observable styling |
| --- | --- | --- | --- |
| `idle` | Not armed; visible final state | `idle` | opacity 1, transform none |
| `armed` | Hidden initial state, awaiting trigger | `armed` | opacity 0, translateY(24px), scale(0.98) |
| `revealing` | Transition in progress | `revealing` | opacity/transform transitioning |
| `visible` | Revealed, observation released | `visible` | final state, no residual transform |
| `excluded` | Not eligible in this render | `excluded` | no wrapper motion styles |

**Transitions**: `idle → armed` only on the client mount decision for a below-fold section;
`armed → revealing → visible` on the first threshold crossing; `armed → visible` immediately on
hash, reduced motion, preference change, or history restore; `visible` is terminal for the visit.
`excluded` is static. Focus, reading order, and accessible names never change across states.

## Entity: Choreography Recipe

A content-shaped plan referencing only approved effects and tokens.

```ts
type RecipeKind = 'section' | 'pair' | 'stagger' | 'hero';
type RecipeVariant = 'entrance' | 'fade-scale';

type ChoreographyRecipe = {
  readonly kind: RecipeKind;
  readonly variant: RecipeVariant;
  readonly stagger?: { readonly stepMs: 50; readonly maxItems: 4; readonly maxSpreadMs: 200 };
  readonly hoverLift?: boolean;
};
```

| Recipe | Used by | Effects | Limits |
| --- | --- | --- | --- |
| `section` | Home Video, product eligible sections | entrance | one trigger, no items |
| `pair` | Home About, Life | entrance + fade/scale | two parts, no extra state |
| `stagger` | Home Skills, Experience, Ecosystem, Contact | entrance (+ hover lift where approved) | max 4 items, 200 ms spread |
| `hero` | Home Hero | entrance + fade/scale portrait | max 4 groups, mount-only |

**Validation**: `stagger` recipes pass item count through `groupDelay(index)`; indices ≥
`maxItems - 1` clamp to the last group, so total spread ≤ `maxSpreadMs`. `hoverLift` is only valid
on pointer-target cards, never on links that depend on hover for information.

## Entity: Adoption Manifest

The static mapping of page roles to eligible section roles. No product identifier appears.

```ts
type HomeSectionId = 'skills' | 'about' | 'experience' | 'ecosystem' | 'video' | 'life' | 'contact';
type ProductSectionId = 'overview' | 'features' | 'technical' | 'process' | 'links' | 'sibling';
type ExcludedRegionId = 'top' | 'gallery' | 'header' | 'footer' | 'skip-link' | 'scroll-to-top';
```

| Page role | Eligible sections | Excluded |
| --- | --- | --- |
| Home | 7 content sections (video/life conditional) | Hero handled by mount recipe; header/footer/skip-link/scroll-to-top/nav overlays |
| Product | Overview, Features, Technical, Process, Links, Sibling | Product Hero, Gallery/Lightbox, header/footer |

**Validation**: the manifest contains no `ProductId` field; a source contract test fails on
product-identifier branching (FR-004, FR-037, SC-015). Conditional sections absent from a view
produce no boundary, wrapper, or reserved space (FR-040).

## Relationships

```text
Adoption Manifest ──selects──> Choreography Recipe ──uses──> Motion Effect ──reads──> Motion Token Set
        │                              │
        └──renders──> SectionMotionBoundary ──owns──> Reveal Policy ──produces──> Reveal State
```

## Non-goals

No content entity, route, locale resource, product state, or storage record is added or changed.
