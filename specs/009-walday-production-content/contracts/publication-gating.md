# Contract: Publication Gating and Out-of-Scope Records

**Feature**: `009-walday-production-content`  
**Scope**: `src/entities/product/model/catalog.ts`, `src/pages/product/model/publication.ts`, `src/shared/config/site.ts`, `src/pages/product/model/content.ts`

This feature approves **visible editorial content and assets only**. It must not publish the page or imply availability.

---

## 1. What Becomes Approved

| Record | New state | Reference |
| --- | --- | --- |
| Walday introduction/challenge/audience/overview copy | approved | v1.1 |
| 8 implemented + 2 planned capability records | approved | v1.1 + evidence |
| Technical stack/architecture records | approved | v1.1 + evidence |
| 4 process stages | approved | v1.1 + evidence |
| Source link | approved with verified URL | v1.1 + verification date |
| 8 localized screenshots (4 EN, 4 ES) | approved, rights-cleared, redacted | v1.1 |
| Architecture diagram record | approved | v1.1 + evidence |
| `content.approval` | approved | v1.1 |

Only these records change. No unrelated product, page, or chrome record is approved as a side effect.

---

## 2. What Stays Pending and Unchanged

| Record | State |
| --- | --- |
| Catalog-level Walday `approval` | pending |
| Catalog `statusKey` (availability state) | `null` |
| Catalog `summaryKey` | `null` |
| Catalog `publication` | `unpublished` |
| `pageMetadata.walday` / `waldayEs` | pending, `noindex` |
| Share metadata | pending |
| `siteConfig.baseUrl` | `null` |
| Live Demo link | pending, `href: null` |
| Walplay catalog/publication | unchanged |

The page therefore stays **unpublished** and **`noindex`**. No canonical or `hreflang` links are emitted while the base URL remains unapproved.

---

## 3. Publication Aggregate

`derivePublication` MUST continue to return `false` because at least the following remain unsatisfied:

- catalog approval / status / summary
- page description and share metadata
- approved base URL
- owner sign-off

`publicationAgreesWithCatalog` MUST remain true because the product is not marked published.

No change to the publication aggregate, minimum publishable set, or availability vocabulary is permitted by this feature.

---

## 4. Honest Availability

- The Live Demo MUST NOT appear as an active or placeholder link.
- Walplay MUST NOT be presented as publicly available while unpublished.
- If Walplay becomes published under the existing rules, the existing sibling navigation applies with no new pattern.
- The page MUST NOT claim public availability, deployment, or publication readiness beyond what is true.
- The 1425 px screenshot width (vs. the specified 1440 CSS px) is recorded as a capture/export detail; it is not silently corrected, replaced, or used to claim compliance.
- The Spanish copy authored by this feature remains subject to owner review before any publication decision; authoring it does not satisfy the release parity gate by itself.
- A missing localized screenshot source is omitted and MUST NOT be resolved from the other locale.

---

## 5. Acceptance Checks

| ID | Check |
| --- | --- |
| PG-1 | All visible Walday content/assets resolve and render in both locales. |
| PG-2 | `derivePublication` is false and the product stays unpublished. |
| PG-3 | `pageMetadata.walday*` remains pending/`noindex`; no canonical/hreflang. |
| PG-4 | No demo or Walplay-available link is rendered. |
| PG-5 | Catalog approval/status/summary/base URL/share metadata are unchanged. |
| PG-6 | Existing metadata, routing, and prerender contracts still pass. |
