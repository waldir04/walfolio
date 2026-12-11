# Contract: Links, Ecosystem, and Publication Posture

**Feature**: `010-walplay-detail-content`  
**Scope**: `src/pages/product/model/{content,pageView,presenters,publication}.ts`, `src/entities/product/model/catalog.ts`, `src/shared/config/site.ts`

---

## 1. Project Links

| Link | Behaviour |
| --- | --- |
| Source Code | Approved at `https://github.com/waldir04/walplay`; labelled by kind; external/new-context with the existing safe indication. |
| Live Demo | Pending with no destination; the row is omitted. No placeholder or dead link is rendered. |

- No deployment URL is invented.
- The page does not describe Walplay as publicly deployed, launched, or generally available.
- Link rendering still requires approval, a non-empty destination, and a verification date.

---

## 2. Explore Wal Ecosystem

- The approved ecosystem copy renders in the existing `sibling` region.
- The copy renders even when no sibling product is published.
- `ProductPage` gates the region on `view.ecosystem !== null || view.sibling !== null`; `ProductSiblingNav` accepts an optional sibling link and renders the copy alone when the link is `null`.
- The region keeps the existing heading and order; no new region or navigation pattern is added.
- The copy preserves the distinction between:
  - Walplay — independent entertainment discovery project,
  - Walday — independent daily planning project,
  - Walfolio — the portfolio that presents them.
- The Walday detail link appears only if Walday is published under the existing catalog rules.
- While Walday is unpublished, no Walday detail link is presented.
- No dead or unavailable destination is added.

---

## 3. Publication Gates

This feature approves only visible Walplay content and assets. The following remain unchanged and pending:

- catalog publication state (`unpublished`),
- catalog approval and product status/summary,
- page metadata and share metadata (`noindex`),
- base URL, canonical, and `hreflang`,
- owner sign-off,
- Live Demo destination,
- deployment/hosting.

Consequences:

- `derivePublication` remains `false`.
- Both product pages remain `noindex`.
- No canonical or `hreflang` link is emitted.
- No catalog, metadata, route, or prerender target changes.
- The structured availability status remains subject to OD-04 / DEF-10 and is not assigned by this feature.

---

## 4. Honesty

- The page presents Walplay as an evolving functional prototype.
- Editorial approval does not imply that assets, the architecture diagram, manual accessibility review, provider/legal review, third-party rights, deployment, or final bilingual validation are complete.
- Streaming availability, promotional trailers, and recommendations are classified as Implemented and are part of the intended production release. Their development feature flags may remain disabled until provider coverage/regional availability, third-party integration verification, terms, attribution, legal/third-party content requirements, and any other release checks pass. If an Implemented feature cannot be made available, the blocker is reported explicitly rather than published as available while inaccessible.
- No screenshot, demo, or copy may imply functionality that does not exist.

---

## 5. Acceptance Checks

| ID | Check |
| --- | --- |
| PL-1 | One Source link renders with the approved URL and safe external behaviour. |
| PL-2 | No Live Demo link or placeholder renders. |
| PL-3 | The ecosystem copy renders in both locales without a sibling link. |
| PL-4 | No Walday detail link appears while Walday is unpublished. |
| PL-5 | Walplay stays `unpublished`/`noindex`; no canonical or `hreflang` is emitted. |
| PL-6 | No catalog, status/summary, metadata, base-URL, route, or prerender-target change. |
| PL-7 | The page makes no deployment or public-availability claim. |
| PL-8 | All Implemented features are recorded as part of the intended release; release checks and blockers are tracked without changing publication state. |

---

## 6. Non-Goals

- No publication, deployment, metadata approval, product-state assignment, or link invention.
- No catalog change and no new route or URL pair.
