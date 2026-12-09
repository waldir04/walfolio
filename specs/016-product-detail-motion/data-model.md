# Phase 1 Data Model: Product Detail Motion

**Feature**: `016-product-detail-motion` | **Date**: 2026-12-09

There is no persisted data. This model describes the typed motion vocabulary, the static region
plan, and the in-memory reveal state used by the product pages. Types live in
`src/features/section-motion/model/motionTypes.ts` or the files named below.

## 1. Enumerations and keys

### `RevealSectionKey`

Existing union plus one new product key:

```ts
type ProductSectionId =
  | 'overview'
  | 'gallery'          // NEW — 016-owned boundary
  | 'features'
  | 'technical'
  | 'process'
  | 'links'
  | 'sibling';

type RevealSectionKey = HomeSectionId | ProductSectionId | 'top';
```

- `'top'` is reused by the product hero mount sequence; no hash/observer path is used for it.
- `'gallery'` is added only for the 016-owned grid boundary.
- Validation: every rendered region has exactly one key; no key appears twice on a page.

### `RecipeKind` / `RevealBoundaryRecipe`

- `'hero'` — mount-time product hero sequence.
- `'stagger'` — one 015 boundary with item orchestration (gallery, features, technical, process).
- `'section'` — existing 015 entrance only (overview, links, sibling).
- `'pair'` — retained from 015; unused by 016.

### `RecipeVariant` (item effect)

```ts
type RecipeVariant = 'entrance' | 'fade-scale' | 'fade-translate';
```

| Variant | Hidden | Visible | Allowed use |
| --- | --- | --- | --- |
| `entrance` | opacity 0, y 24 px, scale 0.98 | opacity 1, y 0, scale 1 | Existing Home items only |
| `fade-scale` | opacity 0, scale 0.98 | opacity 1, scale 1 | Hero portrait |
| `fade-translate` | opacity 0, y 24 px (no scale) | opacity 1, y 0 | **All product items** (FR-012) |

Validation: product item wrappers MUST use `fade-translate`; any `scale` on a product item is a
contract failure.

## 2. Motion tokens (reused, not redefined)

| Token | Value | Source |
| --- | --- | --- |
| `motion.reveal-duration` | 500 ms | `motionConstants.ts`, `tokens.css`, design-system §9 |
| `motion.reveal-offset` | 24 px | same |
| `motion.reveal-threshold` | 0.2 ratio | same |
| `motion.reveal-scale-start` | 0.98 | same |
| `motion.stagger-step` | 50 ms | same |
| `motion.stagger-max-items` | 4 | same |
| `motion.stagger-max-spread` | 200 ms | same |
| `motion.hover-lift` | 4 px | same |
| `motion.easing-standard` | `cubic-bezier(0.2, 0, 0, 1)` | same |

Validation: no 016-specific value or token is added. The lightbox open fade reuses
`--motion-reveal-duration` and `--motion-easing-standard`.

## 3. Region plans

`ProductMotionRegion` is a static, product-agnostic description. It MUST NOT branch on product id.

| Region key | Boundary owner | Recipe | Observers | Item orchestration | Hover lift |
| --- | --- | --- | --- | --- | --- |
| `top` (hero) | 016 `HeroSequence` | `hero` | 0 | Back link, title, description+metadata, portrait | No |
| `overview` | 015 | `section` | 1 | None | No |
| `gallery` | 016 `RevealGroup` (opacity-only boundary) | `stagger` | 1 | Primary + secondary figures, max 4 batches | Yes, item wrapper |
| `features` | 015 `RevealBoundary` (extended, 015 entrance retained) | `stagger` | 1 | Capability cards, running index, max 4 | No |
| `technical` | 015 `RevealBoundary` (extended, 015 entrance retained) | `stagger` | 1 | Architecture nodes, running index, max 4 | No |
| `process` | 015 `RevealBoundary` (extended, 015 entrance retained) | `stagger` | 1 | Process item content, running index, max 4 | No |
| `links` | 015 | `section` | 1 | None | Existing only |
| `sibling` | 015 | `section` | 1 | None | Existing only |

Validation:
- At most one `data-motion="true"` boundary per region key (FR-008/FR-046).
- `features`, `technical`, and `process` keep the single `useSectionReveal` observer; only the
  recipe label and child orchestration change.
- `gallery` is rendered only when the gallery section is present.

## 4. Hero group model

### `HeroGroupSpec`

| Field | Type | Rules |
| --- | --- | --- |
| `key` | `'actions' \| 'title' \| 'metadata' \| 'portrait'` | Unique per hero |
| `present` | boolean | Derived from resolved content, never product id |
| `variant` | `'fade-translate' \| 'fade-scale'` | Portrait MUST be `fade-scale` |

### `productHeroGroupIndices`

Pure helper in `model/heroGroups.ts`:

```ts
type ProductHeroPresence = {
  readonly hasDescription: boolean;
  readonly hasSupporting: boolean; // challenge or audience
  readonly hasPortrait: boolean;
};

type ProductHeroIndices = {
  readonly actions: 0;
  readonly title: 1;
  readonly metadata: number | null; // 2 when any metadata content exists
  readonly portrait: number | null; // next index after present metadata groups
};
```

Validation:
- Index 0 (back link) and 1 (title) are always present.
- An absent metadata/portrait group yields `null`, and the next present group takes the next index,
  so no empty 50 ms step exists (FR-018, SC-001).
- Maximum index is 3; maximum group count is 4.

## 5. In-memory state

### `HeroSequenceState`

```
visible (initial/server) --mount decision--> hidden --next frame--> visible
visible --reduced motion/hash/history/no enabled--> visible (never hidden)
```

- Once `played` is true, no re-arm on re-render, locale change, hydration retry, or StrictMode
  double effect.
- `prefersReducedMotion` becoming true while hidden completes to visible immediately.

### `RevealState` (per section boundary)

Unchanged from 015:

```
idle | armed | revealing | visible | excluded
```

- `armed` renders `opacity: 0` + offset/scale for the boundary; items receive hidden variants.
- First intersection → `visible`; observation released; no replay.
- Hash destination, reduced motion, history restore, or already-in-view → `visible` immediately.
- Item delays use `groupIndex(index)` → `groupDelay(index)`; indices ≥ 4 share batch 3.

## 6. Lightbox motion model

`LightboxMotionRule` is CSS-only and not persisted.

| Attribute/state | Behavior |
| --- | --- |
| `dialog[open] [data-lightbox-content]` | opacity 0 → 1 over `--motion-reveal-duration`, standard easing |
| Close | immediate native close; no exit animation, no delayed focus return |
| Image change | no re-animation; zoom reset and scroll behavior unchanged |
| Reduced motion / print | animation disabled; content immediately visible |

Validation: no translate, backdrop animation, dual layer, directional slide, custom focus, or
Escape handler is added. `image.parentElement` remains `.lightbox-image-area` (existing tests).

## 7. Preserved entities

The following remain exactly as defined by specs 003/007/008/009/010/011/013 and are only wrapped
by presentation elements:

- `GalleryItemView` (src, srcSet, sizes, alt, dimensions, aspect ratio, loading, caption).
- `ArchitectureDiagramView`, `ArchitectureNodeView`, `ArchitectureEdgeView` (node count 4/5,
  labels, relationships, direction, text alternative).
- `CapabilityGroupView` / capability items and `ProcessItemView` order and content.
- `ProductPageView` section order and conditional omission.

Validation: a structure/content diff of rendered text, roles, headings, list counts, links, image
attributes, and architecture data attributes shows zero change.
