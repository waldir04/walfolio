# Data Model: Public Live Demo Links and Availability Status

**Feature**: `022-live-demo-links` | **Date**: 2026-12-15

This feature changes existing repository records and documentation; it introduces no new entity
type in code and no storage, API, or runtime schema. The shapes below describe the authoritative
records and their invariants after the change.

## 1. Entities

### 1.1 Product record (`ProductIdentity`)

Source: `src/entities/product/model/catalog.ts` (unchanged type).

| Field | Type | Value / rule |
| --- | --- | --- |
| `id` | `'walday' \| 'walplay'` | Exactly two products, order Walplay then Walday |
| `path` | `` `/products/${ProductId}` `` | Unchanged |
| `nameKey` | `TranslationKey` | Unchanged |
| `statusKey` | `TranslationKey \| null` | `'ecosystem.availability.available'` for both |
| `summaryKey` | `TranslationKey \| null` | Unchanged |
| `publication` | `'unpublished' \| 'published'` | `'published'` for both |
| `approval` | `Approval` | `{ status: 'approved', approvalReference: 'D-025', notes: null }` |

Invariants:

- Both products share the same `statusKey`, so Home cards, detail pages, and sibling navigation
  cannot drift (FR-001–FR-004).
- `ecosystem.availability.available` resolves to `Available` in English and `Disponible` in Spanish
  (D-012 vocabulary; FR-005).
- No product record references `ecosystem.availability.functionalPrototype`.
- Product order and publication remain as approved under D-018; D-025 supersedes the status clause.

### 1.2 Project link record (`ProjectLink`)

Source: `src/pages/product/model/content.ts` (unchanged type).

| Field | Type | Rule |
| --- | --- | --- |
| `id` | `string` | `walday-link-source`, `walday-link-demo`, `walplay-link-source`, `walplay-link-demo` |
| `kind` | `'source' \| 'demo' \| 'docs' \| 'other'` | `'source'` then `'demo'` per product |
| `labelKey` | `TranslationKey` | Unchanged (`product.linkKinds.source` / `.demo`) |
| `cardLabelKey` | `TranslationKey \| null` | Existing `product.linkCards.github.label` / `product.linkCards.demo.label` |
| `descriptionKey` | `TranslationKey \| null` | Existing GitHub / demo description keys |
| `href` | `string \| null` | Exact approved destination; non-null for approved demo records |
| `external` | `boolean` | `true` for all four records |
| `newContext` | `boolean` | `true` for all four records |
| `lastVerified` | `string \| null` | Source dates unchanged; demo records `'2026-12-15'` |
| `approval` | `Approval` | Source records unchanged; demo records approved with `'D-025'` |

Approved destinations:

| Product | Link kind | Exact `href` | `lastVerified` | Approval |
| --- | --- | --- | --- | --- |
| Walday | `demo` | `https://walday.waldir04.workers.dev/` | `2026-12-15` | `D-025` |
| Walplay | `demo` | `https://walplay.waldir04.workers.dev/` | `2026-12-15` | `D-025` |

Invariants:

- A link is renderable only when `isApproved(approval)`, `href` is a non-empty string, and
  `lastVerified` is non-null (existing `renderableLink` rule).
- `href` is locale-independent and byte-identical on English and Spanish pages.
- Each product contains its own destination only; no cross-assignment.
- Source records remain exactly as previously approved.
- No placeholder, disabled, coming-soon, or fabricated demo record may resolve.

### 1.3 Localized copy keys (existing; unchanged values)

| Key | English | Spanish |
| --- | --- | --- |
| `ecosystem.availability.available` | `Available` | `Disponible` |
| `product.linkCards.demo.label` | `Live Demo` | `Demo en vivo` |
| `product.linkCards.demo.description` | `Explore the deployed application.` | `Explora la aplicación desplegada.` |
| `common.externalNewContext` | existing announcement | existing announcement |

No key is added, renamed, or edited. English/Spanish parity and translation inventory remain valid.

### 1.4 Decision record (`D-025`)

File: `docs/decisions/D-025-live-demo-links-and-availability-status.md`.

Required content:

- Owner approval for both products' definitive demo URLs and verification date `2026-12-15`.
- Same URL for both Walfolio locales; external application selects language internally; Walfolio
  makes no language-control claim.
- Move of Walplay and Walday to `Available` / `Disponible`.
- Preserves D-012's three-state vocabulary and meanings; no new state.
- Supersedes D-018 decision 1 (Functional prototype status) and updates catalog approval reference;
  D-018 order and publication decisions remain in force.
- Scope boundaries: no feature-completeness, production-launch-readiness, SEO, hosting, or planned
  capability claim.
- Related references, consequences, and existing decision-record table format.

### 1.5 Content approval records

Files: `docs/content/walday-content-v1.md`, `docs/content/walplay-content-en-v1.md`,
`docs/content/walplay-content-es-v1.md`.

Required updates:

- §9 Project Links / Enlaces del proyecto states the approved active demo URL, verification date, and
  shared-URL language behavior.
- Publication Readiness table marks Project Links ready/approved with GitHub and Live Demo, and
  reflects Available status for the product presentation.
- Implementation Notes render the approved Live Demo card alongside GitHub and remove the
  "live demo pending" and "unpublished functional prototype" requirements.
- Existing evolving-product narrative and implemented-vs-planned capability distinctions remain;
  unrelated pending statuses remain unchanged.

## 2. Relationships

```text
ProductIdentity (catalog)
  ├── statusKey ──> i18n ecosystem.availability.available (EN/ES)
  └── id ──> ProductDetailContent (pages/product/model/content)
                 ├── links[source] (unchanged)
                 └── links[demo] ──> exact approved external URL (locale-independent)
                                      └── resolved by existing presenters/presenters
```

## 3. State transitions

| Record | Before | After |
| --- | --- | --- |
| Product `statusKey` | `ecosystem.availability.functionalPrototype` | `ecosystem.availability.available` |
| Product `approval` | `approved('D-018')` | `approved('D-025')` |
| Walday demo link | `href: null`, `lastVerified: null`, `approval: pending(...)` | exact URL, `2026-12-15`, `approved('D-025')` |
| Walplay demo link | `href: null`, `lastVerified: null`, `approval: pending(...)` | exact URL, `2026-12-15`, `approved('D-025')` |
| GitHub/source links | approved with prior refs/dates | unchanged |

## 4. Validation rules

1. Both products' `statusKey` equals `ecosystem.availability.available`; no source contains
   `functionalPrototype` status presentation in production surfaces.
2. Each product's renderable links are exactly `[source, demo]` in that order.
3. Demo destinations equal the exact approved URLs for the corresponding product in both locales.
4. Demo records are approved with non-empty `D-025`, non-null `href`, and `lastVerified ===
   '2026-12-15'`.
5. Home/Footer contain no Live Demo project link card.
6. Existing GitHub record fields equal their pre-change approved values.
7. `docs/product-overview.md`, `docs/design/*`, and `.specify/memory/constitution.md` are unchanged.
