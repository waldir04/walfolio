# Data Model: Wal Product Detail Visual Refinement

**Feature**: `specs/008-wal-product-detail-visual-refinement/` | **Date**: 2026-12-04

This model is additive over [`specs/007-wal-product-detail-pages/data-model.md`](../../007-wal-product-detail-pages/data-model.md). Spec 007 remains authoritative for identity, approval, publication, preview isolation, URLs, metadata, and existing gallery records. The additions below support the editorial introduction, adaptive gallery, architecture diagram, technology categories, and descriptive project-link labels without breaking existing consumers.

## 1. Product Detail Content — additive fields

Existing `ProductDetailContent` fields remain unchanged: `id`, `problem`, `audience`, `overview`, `capabilities`, `technical`, `process`, `links`, `media`, `screenshots`, `gallerySequences`, `metadata`, and `approval`.

| Field | Type | Rules |
| --- | --- | --- |
| `editorialDescription` | `LocalizedCopy \| null` | Optional longer main description. Render only when approved with a non-null key. When absent, resolve the existing approved `summaryKey` as the main description. Never a publication blocker. |
| `architectureDiagram` | `ArchitectureDiagram \| null` | Optional evidence-backed diagram. Render only when approved; absence does not block publication. |
| `technical` | Existing `readonly TechnicalRecord[]` | Add optional `categoryKey` to stack records; preserve existing records. |
| `links` | Existing `readonly ProjectLink[]` | Add optional `displayLabelKey`; preserve existing records and gating. |

Validation:

- `editorialDescription` may be `null`; no placeholder copy is produced for production.
- `architectureDiagram` may be `null`; the Architecture narrative may still render when approved.
- Optional fields do not change `isMinimumPublishableSetApproved`.
- Existing approval, evidence, rights, redaction, verification, and metadata gates remain.

## 2. Editorial Description

| Field | Type | Rules |
| --- | --- | --- |
| `key` | `TranslationKey \| null` | Must resolve when approved. |
| `approval` | `Approval` | Approved requires a non-empty reference. |

Resolution:

```text
description =
  approved editorialDescription, if present and approved
  else approved ProductIdentity.summaryKey
  else null
```

- The resolved page view reuses the existing `ProductPageView.description` field; no duplicate `mainDescription` field is introduced.
- The fallback is the existing approved short summary, not invented copy.
- Preview may supply provisional editorial copy with a review marker.
- No new publication requirement is introduced.

## 3. Architecture Diagram

```text
ArchitectureDiagram
├── id: string
├── titleKey: TranslationKey
├── descriptionKey: TranslationKey
├── nodes: readonly ArchitectureNode[]
├── edges: readonly ArchitectureEdge[]
├── evidenceId: string | null
└── approval: Approval

ArchitectureNode
├── id: string
├── labelKey: TranslationKey
└── descriptionKey: TranslationKey | null

ArchitectureEdge
├── from: string
├── to: string
└── labelKey: TranslationKey | null
```

Rules:

- `id` is unique within the product.
- At least one node is required when the diagram exists.
- Every edge endpoint must reference an existing node.
- Every node/edge label must resolve in both locales before production rendering.
- `evidenceId` must resolve to an approved evidence record before production rendering.
- The diagram must describe the product's actual architecture. It must not encode invented layers, services, microservices, patterns, integrations, private endpoints, secrets, or internal hostnames.
- The two products may have different node/edge structures; the visual language is shared, not the data shape.

Resolution:

```text
ArchitectureDiagramView
├── id
├── title
├── description
├── nodes: readonly { id, label, description }[]
├── edges: readonly { from, to, label }[]
└── textAlternative
```

The text alternative communicates the nodes and relationships without requiring the visual layout.

### 3.1. View-only diagram layout

The resolved view stores nodes and edges only; it stores no invented grouping, layer names, or coordinates. The UI derives a reading order from the real edges:

- Nodes are assigned to dependency layers by a topological pass over `edges`.
- Sibling nodes with the same dependency depth share a layer.
- Directional connectors are rendered only for real edges, carrying the edge label.
- Edges that do not connect adjacent layers are shown as additional real relationships.
- A cyclic or unresolved graph falls back to one readable layer.

This layout is presentation-only and adds no content or architectural claim. Because no Walday/Walplay application source exists in the repository (Spec 008 A-011), production diagrams remain omitted until approved architecture evidence is supplied; preview diagrams are review-only.

## 4. Technology Categories

Existing `TechnicalRecord`:

```text
TechnicalRecord
├── id
├── kind: 'stack' | 'architecture' | 'challenge'
├── labelKey
├── bodyKey
├── evidenceId
└── approval
```

Additive field for `kind: 'stack'`:

| Field | Type | Rules |
| --- | --- | --- |
| `categoryKey` | `TranslationKey \| null` | Optional localized group label. Absence preserves the existing ungrouped Technology list. |

Resolution:

- Group stack records by resolved category when categories exist.
- Preserve source order within each group.
- If no category exists, render the existing flat Technology list.
- Do not infer a category from a technology name.
- Challenge records remain in the model but are filtered from the Technical page view on these two pages.

## 5. Project Link Display Label

Existing `ProjectLink` fields remain: `id`, `kind`, `labelKey`, `href`, `external`, `newContext`, `lastVerified`, `approval`.

Additive field:

| Field | Type | Rules |
| --- | --- | --- |
| `displayLabelKey` | `TranslationKey \| null` | Optional descriptive visible label. When present, it is the visible link text. When absent, existing `labelKey` behavior is preserved. |

Resolution:

```text
visibleLabel =
  resolved displayLabelKey, when approved and present
  else resolved existing labelKey
```

- `kind` continues to drive the visible kind tag.
- Source Code and Live Demo are the intended visible kinds on these pages; docs/other remain data-compatible.
- Existing production gate remains: published product, approved link, non-null `href`, and non-null `lastVerified`.
- Preview example rows use a non-link representation with a review marker, no `href`, and a representative display label.

## 6. Gallery Composition and Resolved View

`GalleryView` retains:

```text
GalleryView
├── primary: GalleryItemView | null
├── secondary: readonly GalleryItemView[]
└── sequences: readonly GallerySequenceView[]
```

For Walday and Walplay:

- `sequences` resolves to an empty array. The generic `GallerySequence` type/component remains for future use.
- `primary` may be `null` only when no renderable screenshot exists; production then omits the gallery.
- `secondary` contains at most three presented secondary screenshots in the current preferred composition. If more than four approved screenshots exist, the owner selects the four used in this composition or approves a future extension.
- The ordered unique image set for the lightbox is `primary` followed by `secondary`, de-duplicated by id.
- No image may be duplicated or fabricated to fill a slot.

Composition rules:

| Available unique screenshots | Presentation |
| --- | --- |
| 0 | Gallery region omitted in production. |
| 1 | Primary-only composition. |
| 2–3 | Adaptive composition with no empty slot, duplication, or fabricated image. |
| 4 | One primary plus three secondary screenshots in the preferred asymmetric composition. |
| More than 4 | Owner selects four for this composition or approves a future extension; no second gallery or duplicate image. |

The image record remains the Spec 007 `ScreenshotItem` with dimensions, aspect ratio, `srcSet`/`sizes`, loading, alt, caption, rights, redaction, and approval.

## 7. Product Page View — additive resolved fields

Existing `ProductPageView` fields remain. Add or refine:

| Field | Type | Rules |
| --- | --- | --- |
| `description` | `string \| null` | Existing field refined to resolve the approved editorial description first, then the approved summary fallback. No duplicate `mainDescription` field is introduced. |
| `challenge` | `string \| null` | Existing approved problem copy. |
| `audience` | `string \| null` | Existing optional approved audience. |
| `architecture` | `ArchitectureDiagramView \| null` | Optional resolved diagram. |
| `technical` | `readonly TechnicalGroupView[]` | Excludes `challenge` on these pages; may include technology categories. |
| `process` | `readonly ProcessItemView[]` | Ordered stage sequence. |
| `links` | `readonly ProjectLinkRow[]` | Uses descriptive display labels; production hides unavailable links. |
| `sibling` | `LinkView \| null` | Uses the "Explore {product}" label; production gating unchanged. |
| `backLink` | `LinkView` | Presents the leading arrow in the UI; no new data field required. |

No product-id branching belongs in shared section components. Product-specific differences are resolved in preview/production resolvers from content records.

## 8. Preview Content Record

The preview record remains a separate, non-approval graph.

Add or update representative fields for:

- main/editorial description, challenge, optional audience;
- four gallery images with no duplicate sequence;
- capabilities for layout validation;
- technology categories and architecture diagram data;
- ordered process stages;
- illustrative non-interactive link rows;
- localized labels for all refined controls.

Validation:

- Preview content carries no `approval`/`approvalReference` fields.
- Preview assets use `source: 'preview'`.
- Preview content is clearly marked review-only.
- Preview diagrams and process stages are representative, not factual production claims.
- Preview content never enters the production import graph or build.

## 9. Publication State — unchanged

The publication transition remains exactly as defined in Spec 007:

```text
unpublished (default)
  └─ owner approves minimum set:
       name, concise description, purpose, availability state, route,
       at least one approved real screenshot with accurate alternative text,
       approved title/description in both locales,
       approved links (if any), design/chrome/base-URL/share metadata gates,
       owner sign-off
     → published
```

Spec 008 changes no gate:

- `editorialDescription` is optional.
- `architectureDiagram` is optional.
- `categoryKey` is optional.
- `displayLabelKey` is optional.
- Audience remains optional under Spec 003 FR-020.
- Four screenshots are not required; at least one real approved screenshot remains required (AM-04).
- Zero-screenshot production remains unpublished.

## 10. Backward Compatibility

| Change | Compatibility rule |
| --- | --- |
| `editorialDescription` | Optional; existing content resolves to accepted summary fallback. |
| `architectureDiagram` | Optional; existing technical content renders without it. |
| `categoryKey` | Optional; existing stack records render ungrouped. |
| `displayLabelKey` | Optional; existing `labelKey` behavior remains. |
| Gallery sequence removal on these pages | `GallerySequence` types/components and other consumers remain. |
| Technical Challenge suppression | `TechnicalKind` and records remain; only the rendered page view excludes them. |
| Back-link arrow and sibling labels | Presentation/i18n changes; no route or data entity change. |
| Preview record changes | Preview-only; no production import or approval state. |

## 11. State and Validation Summary

| Rule | Validation |
| --- | --- |
| Production gallery requires a renderable approved screenshot | Existing Spec 007 predicate remains. |
| Production editorial description requires approval | `isApprovedCopy` plus non-null key. |
| Production diagram requires evidence and approval | Evidence id resolves; node/edge labels resolve. |
| Production technology requires approval and evidence | Existing `renderableTechnical` predicate; optional category labels also approved. |
| Production link requires approval, href, verification | Existing predicate; optional display label also approved/localized. |
| Preview may show provisional content | Must be marked; no approval fields; no production import. |
| Missing optional content | Omit the item/region; never render a placeholder. |
| No invented content | Content approval/evidence gates and review-only markers. |
