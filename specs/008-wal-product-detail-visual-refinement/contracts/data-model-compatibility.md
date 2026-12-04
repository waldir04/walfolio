# Contract: Data Model Compatibility

**Feature**: `specs/008-wal-product-detail-visual-refinement/` | **Date**: 2026-12-04

This contract records the smallest additive model changes and the compatibility rules that keep existing Spec 003/007 consumers working.

## Additive fields

| Entity | New field | Required? | Fallback / compatibility |
| --- | --- | --- | --- |
| `ProductDetailContent` | `editorialDescription: LocalizedCopy \| null` | No | Approved short summary remains the main description. |
| `ProductDetailContent` | `architectureDiagram: ArchitectureDiagram \| null` | No | Architecture narrative may render without a diagram; otherwise omit. |
| `TechnicalRecord` (stack) | `categoryKey: TranslationKey \| null` | No | Existing flat Technology list remains. |
| `ProjectLink` | `displayLabelKey: TranslationKey \| null` | No | Existing `labelKey` behavior remains. |

## Unchanged contracts

- `ProductIdentity`, approval, evidence, publication state, routes, URL pairs, metadata, and preview isolation are unchanged.
- `ScreenshotItem` fields and validation remain unchanged.
- `GalleryView` retains `primary`, `secondary`, and `sequences`.
- `GallerySequence` type/component remain available for future products.
- `TechnicalKind` retains `challenge`; only the rendered Technical page view excludes it.
- `ProjectLinkKind` retains `source`, `demo`, `docs`, and `other`; Source Code and Live Demo are the intended visible kinds on these pages.
- `isMinimumPublishableSetApproved` and `hasPublishableScreenshot` are unchanged.
- The four-image composition is not a publication minimum.
- Audience remains optional under Spec 003 FR-020.

## Resolver rules

### Introduction

```text
description =
  approved editorialDescription
  else approved summaryKey
  else null
```

- Reuse the existing `ProductPageView.description` field; no duplicate `mainDescription` field is introduced.
- No invented copy.
- Preview may provide a provisional editorial description.
- Missing audience removes the Who It's For block entirely.

### Gallery

- Production: approved screenshots only; `sequences` empty for these pages.
- Preview: marked provisional images; `sequences` empty for these pages.
- Lightbox set: pre-deduplicated ordered `primary` + `secondary`.
- More than four approved screenshots: owner selects four or a future extension is required.

### Technical

- Render stack technologies, grouped by approved `categoryKey` when present.
- Render approved architecture narrative and optional diagram.
- Exclude `challenge` groups from the resolved page view on these pages.
- Keep challenge records and types untouched.

### Process

- Preserve array order as the stage sequence.
- Require title/body/evidence/approval for production rendering.
- Omit the section when no meaningful evidence exists.

### Project links

- Production gate: published product + approved link + non-null `href` + non-null `lastVerified`.
- Visible label: approved `displayLabelKey`, else existing `labelKey`.
- Preview rows: non-interactive, marked, no `href`.
- Unavailable production links hidden entirely.

### Sibling

- Preview: always available between previews.
- Production: only when sibling is published.
- Label: "Explore {product}" / natural Spanish equivalent.

## Type and consumer compatibility

- All new fields are optional or default to existing behavior.
- No existing exported type is removed or narrowed.
- No existing production/test fixture requires immediate migration.
- New fields may be added to test fixtures deliberately where the refined composition is exercised.
- No preview type is imported by production.
- No new dependency or global type is introduced.

## Migration and data safety

- No content migration is required for existing approved records.
- Empty arrays/null optional fields are valid.
- A partially approved diagram is omitted rather than trimmed.
- A missing category produces the existing ungrouped stack.
- A missing display label produces the existing label behavior.
- An absent editorial description produces the approved summary.
- A missing audience produces no block.
- Production never reads preview content or provisional defaults.

## Validation checks

- TypeScript compile with strict flags.
- Existing tests and fixtures compile without forced changes.
- New model fields are exercised by production fixtures and preview content where appropriate.
- Publication tests continue to prove AM-04 remains the screenshot minimum.
- Preview-isolation tests prove no model/preview asset leak.
- Link gating tests prove independent source/demo enablement and hidden unavailable links.
- Technical tests prove Challenge suppression while retaining its type.
- Gallery tests prove sequence absence on these pages and generic sequence capability elsewhere.
