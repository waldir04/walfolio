# Phase 1 Data Model: Walday Product Detail — Production Content Update

**Feature**: `009-walday-production-content`  
**Date**: 2026-12-04

This document describes the additive data-model changes and the approved Walday records that the implementation will supply. Existing types keep their meaning; new fields are optional so preview, Walplay, and fixtures remain valid.

---

## 1. Model Changes (additive)

### 1.1 `ScreenshotItem` — locale-specific source

Location: `src/pages/product/model/content.ts`

```ts
import type { Locale } from '@/shared/i18n/messages';

export type ScreenshotItem = {
  readonly id: string;
  readonly role: 'primary' | 'secondary';
  /** Fallback/monolingual source; kept for preview, Walplay, and legacy fixtures. */
  readonly src: string | null;
  /**
   * Locale-specific production sources. When present for the active locale, it takes
   * precedence over `src`. One item, one order, one alt/caption pair across locales.
   */
  readonly srcByLocale?: Readonly<Partial<Record<Locale, string>>>;
  readonly altKey: TranslationKey | null;
  readonly captionKey: TranslationKey | null;
  readonly width: number;
  readonly height: number;
  readonly aspectRatio: string;
  readonly loading: 'lazy' | 'eager';
  readonly rights: string | null;
  readonly personalDataRedacted: boolean;
  readonly srcSet?: string;
  readonly sizes?: string;
  readonly approval: Approval;
};
```

Resolution:

```ts
export const resolveScreenshotSrc = (
  item: ScreenshotItem,
  locale: Locale,
): string | null =>
  item.srcByLocale === undefined ? item.src : (item.srcByLocale[locale] ?? null);
```

`src` remains the monolingual source for records with no locale map. When a locale map is present, the exact active-locale entry is required; a missing entry resolves to `null` and is omitted, never to `src` or another locale.

Rules:

- A screenshot is renderable only when `isApproved(approval)`, the locale-resolved source is non-null/non-blank, `rights` is non-null, `personalDataRedacted === true`, `altKey` is non-null, and `width > 0` and `height > 0`.
- Runtime resolution omits a non-renderable screenshot; it never substitutes another locale or a placeholder.
- The asset-presence test must use the same resolution helper so it checks exactly the URL that runtime would emit.
- Walday records define explicit `srcByLocale.en` and `srcByLocale.es` values. `src` may hold the English path for the publication gate and monolingual consumers, but it is never used to resolve a different locale when `srcByLocale` is present.
- Missing-file detection happens in test/build validation. Runtime omission applies to an absent/non-renderable locale source; a file that is recorded but fails to load keeps the existing aspect-ratio-preserving failure state.

### 1.2 `ArchitectureEdge` — reciprocal relationship

Location: `src/pages/product/model/content.ts`, `src/pages/product/model/presenters.ts`

```ts
export type ArchitectureEdge = {
  readonly from: string;
  readonly to: string;
  readonly labelKey: TranslationKey | null;
  /** True when the relationship is reciprocal (request/response or read/write). */
  readonly bidirectional?: boolean;
};

export type ArchitectureEdgeView = {
  readonly from: string;
  readonly to: string;
  readonly label: string | null;
  readonly bidirectional: boolean;
};
```

Rules:

- Default is `false`, preserving every existing diagram.
- `ArchitectureEdgeView.from`/`to` are node ids, matching `ArchitectureNodeView.id` and the preview view; display labels are resolved from the node map. Do not store translated labels in these fields or the layout cannot match edges to nodes.
- Layering treats a bidirectional edge as one forward edge; it does not add reverse indegree.
- Rendering preserves direction: a bidirectional edge uses a double-headed connector and its text alternative describes both directions.
- An edge whose endpoints are unknown still omits the diagram entirely.

### 1.3 No other type changes

`LocalizedCopy`, `CapabilityClaim`, `TechnicalRecord`, `ProcessRecord`, `ProjectLink`, `ArchitectureNode`, `ArchitectureDiagram`, `ProductDetailContent`, `GalleryItemView`, `GalleryView`, and `ProductPageView` keep their shapes. `ProductPage` continues to accept an optional resolved `view` for preview/tests; production passes `productId` so it resolves from `useLocale()`.

---

## 2. Approved Walday Content Record

Location: `src/pages/product/model/content.ts` (`waldayContent`).

| Field | Approved value / mapping | Notes |
| --- | --- | --- |
| `id` | `walday` | Unchanged. |
| `editorialDescription` | v1.1 §1 "Meet Walday" intro | Approved; rendered as the dominant hero paragraph. |
| `problem` | v1.1 §2 "The Challenge" | Approved; rendered under The Challenge. |
| `audience` | v1.1 §3 "Who It's For" | Approved; rendered under Who It's For. |
| `overview` | v1.1 §4 "Overview" | Approved; rendered in Overview. |
| `capabilities` | 8 implemented + 2 planned | See §2.1. |
| `technical` | Stack + architecture records + categories | See §2.2. |
| `architectureDiagram` | 4 nodes, 3 bidirectional relationships | See §2.4. |
| `process` | 4 ordered stages | See §2.3. |
| `links` | Source approved; demo pending/null | See §2.5. |
| `media` | `null` (no approved hero media in v1.1) | Gallery carries the visuals. |
| `screenshots` | 4 per locale via `srcByLocale` | See §2.6. |
| `gallerySequences` | `[]` | One unified gallery, no secondary carousel. |
| `metadata` | Unchanged pending `pageMetadata.walday` | Stays `noindex`. |
| `approval` | Approved with v1.1 reference | Visible content only. |

Evidence: add `EvidenceRecord`s in `productEvidence` for every approved capability, technical record, process stage, diagram, and media/asset claim that resolves evidence. The source link does not require evidence; it requires approval, a destination, and `lastVerified`.

### 2.1 Capabilities (exactly 10 records)

Implemented (in order):

| # | id (suggested) | Title (EN) | Description source |
| --- | --- | --- | --- |
| 1 | `walday-cap-task-management` | Task Management | v1.1 §6 |
| 2 | `walday-cap-commitment-management` | Commitment Management | v1.1 §6 |
| 3 | `walday-cap-daily-agenda` | Daily Agenda | v1.1 §6 |
| 4 | `walday-cap-available-time` | Available Time | v1.1 §6 |
| 5 | `walday-cap-planning-suggestions` | Planning Suggestions | v1.1 §6 (deterministic, rule-based) |
| 6 | `walday-cap-weather` | Weather Information | v1.1 §6 (backend + Open-Meteo) |
| 7 | `walday-cap-preferences` | Preferences and Personalization | v1.1 §6 |
| 8 | `walday-cap-bilingual` | Bilingual Experience | v1.1 §6 |

Planned (in order):

| # | id (suggested) | Title (EN) | Description source |
| --- | --- | --- | --- |
| 1 | `walday-cap-authentication` | Authentication | v1.1 §6 (email + Google sign-in direction) |
| 2 | `walday-cap-cloud-pwa` | Cloud Synchronization and PWA Support | v1.1 §6 |

Rules:

- `state` is exactly `implemented` or `planned`; no `in-progress` record.
- Every record has a non-null `titleKey`, `descriptionKey`, resolvable `evidenceId`, and approved `approval`.
- Planned items must not read as available; planning suggestions must not read as AI; local-first must not read as cloud sync; authentication must not read as current.

### 2.2 Technical records

| Kind | id (suggested) | Label | Body / category |
| --- | --- | --- | --- |
| `stack` | `walday-tech-frontend` | Frontend | Category "Frontend"; lists React 19, TypeScript 5.9, Vite 8, React Router 7, Tailwind CSS 4, TanStack Query 5, Zod 4, i18next, Lucide, Inter |
| `stack` | `walday-tech-backend` | Backend | Category "Backend"; lists Node.js 24, Express 5, Open-Meteo integration, in-process caching |
| `architecture` | `walday-tech-architecture` | Architecture | v1.1 §7 narrative: local-first, browser storage, backend weather/geocoding, deterministic client planning logic |

Notes:

- The existing presenter groups stack records by an approved `categoryKey`; the implementation may use one record per category or one record per technology. Prefer the smallest data that renders the approved two-category list without duplicating labels.
- The architecture body must state that agenda/suggestions run on the frontend and the backend does not manage tasks/commitments/planning.
- The challenge kind remains in the type but is not rendered.

### 2.3 Process (four ordered stages)

| Order | id (suggested) | Title (EN) |
| --- | --- | --- |
| 1 | `walday-process-discovery` | Discovery & Planning |
| 2 | `walday-process-design` | Design & Architecture |
| 3 | `walday-process-development` | Development |
| 4 | `walday-process-testing` | Testing & Refinement |

Each stage has approved `titleKey`, `bodyKey`, and a resolvable `evidenceId`. No fabricated metrics, ceremonies, or methodology claims.

### 2.4 Architecture diagram

Nodes (4):

| id | Label (EN) | Responsibility source |
| --- | --- | --- |
| `frontend` | React SPA | v1.1 §7.1 |
| `storage` | Local Storage | v1.1 §7.2 (browser-local, versioned) |
| `express` | Express API | v1.1 §7.3 (weather/geocoding, validation, cache, retries/rate limiting) |
| `open-meteo` | Open-Meteo | v1.1 §7.4 (forecast + geocoding provider) |

Edges (3, all bidirectional):

| From | To | Label (EN) |
| --- | --- | --- |
| `frontend` | `storage` | Reads and writes local data |
| `frontend` | `express` | API requests and responses |
| `express` | `open-meteo` | Weather and geocoding requests and responses |

Forbidden implications: database, authentication, cloud synchronization, remote/server-side persistence of user planning data, server-side agenda/suggestion calculation, or direct frontend→Open-Meteo as the primary path.

### 2.5 Project links

| id | kind | href | lastVerified | approval |
| --- | --- | --- | --- | --- |
| `walday-link-source` | `source` | `https://github.com/waldir04/walday` | `2026-12-04` | approved |
| `walday-link-demo` | `demo` | `null` | `null` | pending (omitted) |

The source link is external/new-context and safe. The Live Demo row is absent, not a dead link.

### 2.6 Screenshots (one set, locale sources)

Order: `home`, `tasks`, `commitments`, `settings`. `home` is `primary` with `loading: 'eager'`; the rest are `secondary` and `lazy`.

Measured asset dimensions (owner-approved PNGs, 1425 px wide):

| Screenshot | EN size (w×h) | ES size (w×h) | Aspect ratio (EN / ES) |
| --- | --- | --- | --- |
| `home.png` | 1425×1495 | 1425×1527 | `1425 / 1495` / `1425 / 1527` |
| `tasks.png` | 1425×1265 | 1425×1265 | `1425 / 1265` |
| `commitments.png` | 1425×1157 | 1425×1177 | `1425 / 1157` / `1425 / 1177` |
| `settings.png` | 1425×1441 | 1425×1521 | `1425 / 1441` / `1425 / 1521` |

Because heights differ by locale, the locale resolution must also select the correct `width`/`height`/`aspectRatio`. Recommended shape: put locale-specific display metrics alongside the source, e.g. add an optional `sizeByLocale` map or derive a locale-specific screenshot descriptor in the resolver. The simplest compatible approach is to add:

```ts
readonly srcByLocale?: Readonly<Partial<Record<Locale, string>>>;
readonly sizeByLocale?: Readonly<
  Partial<Record<Locale, { width: number; height: number; aspectRatio: string }>>
>;
```

with `width`/`height`/`aspectRatio` retained as the English/default fallback. The resolver uses `sizeByLocale[locale] ?? { width, height, aspectRatio }`. This keeps declared dimensions truthful per locale (Principle IX) without duplicating the whole item.

Sources:

- EN: `/projects/walday/en/{home,tasks,commitments,settings}.png`
- ES: `/projects/walday/es/{home,tasks,commitments,settings}.png`
- Records keep an English `src` for the publication gate and define both locale entries explicitly; because `srcByLocale` is present, the resolver never uses `src` for the other locale.

Alt text and captions are localized editorial copy: `altKey` describes the actual interface shown; `captionKey` is the approved per-screenshot description (v1.1 §5 table). Both appear in the gallery and lightbox.

The 1425 px measured width instead of the specified 1440 CSS px is recorded as a capture/export detail; it is not silently corrected or replaced.

---

## 3. Localized Message Catalogue

Location: `src/shared/i18n/en.ts` and `src/shared/i18n/es.ts`.

Proposed `walday.*` key groups (names indicative; final names must be descriptive and grouped by locale):

```text
walday.intro.description
walday.intro.problem
walday.intro.audience
walday.overview.body

walday.capabilities.<id>.title
walday.capabilities.<id>.description

walday.technical.categories.frontend
walday.technical.categories.backend
walday.technical.<id>.label
walday.technical.<id>.body

walday.process.<id>.title
walday.process.<id>.body

walday.links.source.label

walday.architecture.title
walday.architecture.description
walday.architecture.nodes.<id>.label
walday.architecture.nodes.<id>.description
walday.architecture.edges.<id>.label

walday.gallery.<id>.alt
walday.gallery.<id>.caption
```

The Spanish catalogue must also author every shared key visible on the Walday page, including at minimum:

- `header.brand` (proper noun, may equal English), `header.navLabel`, `header.nav.*`, `header.contactCta`, `header.menuLabel`, `header.menuOpen`, `header.menuClose`
- `footer.heading`, `footer.explore`, `footer.connect`
- `common.skipToContent`, `common.externalNewContext`, `common.languageSwitcher`, `common.activeLanguage`, `common.languages.en`, `common.languages.es`, `common.present`
- `product.backToEcosystem`, `product.overviewHeading`, `product.challengeHeading`, `product.audienceHeading`, `product.featuresHeading`, `product.technicalHeading`, `product.architectureNodesLabel`, `product.architectureEdgesLabel`, `product.architectureConnectionLabel`, `product.processHeading`, `product.processStepLabel`, `product.linksHeading`, `product.siblingHeading`, `product.siblingExplorePrefix`
- `product.capabilityStates.implemented`, `product.capabilityStates.planned`, `product.capabilityStates.in-progress` (label retained even if no group renders)
- `product.linkKinds.source`, `product.linkKinds.demo`, `product.linkKinds.docs`, `product.linkKinds.other`
- Product name (`ecosystem.products.walday.name`) and `meta.title` are proper nouns and may be identical.

Localization rules:

- No visible Walday-page string may resolve through the English fallback in Spanish, except proper nouns explicitly allowed by FR-014.
- Spanish is a faithful translation of v1.1: same sections, same number of capabilities/stages, same meaning/tone, no added or removed claims.
- No parallel translation mechanism.
- Spanish copy authored in this feature is subject to owner review before any publication decision; it does not by itself satisfy the release parity gate.

---

## 4. Validation Rules

| Entity | Rule | Failure behavior |
| --- | --- | --- |
| Approved copy | `key !== null` and `isApproved(approval)` | Omit the field/section; no placeholder. |
| Capability | approved + keys + resolvable evidence | Omit the claim; no empty group. |
| Technical record | approved + label; body for non-stack; evidence | Omit the record/group. |
| Process record | approved + title/body + evidence | Omit the stage. |
| Project link | approved + non-empty `href` + `lastVerified` | Omit the row; no dead link. |
| Diagram | approved + evidence + ≥1 node + known edge endpoints | Omit the diagram. |
| Screenshot | approved + resolved src + rights + redacted + altKey + dimensions | Omit the item; keep composition valid. |
| Gallery sequence | approved + justified + all item ids present | Omit the sequence. |
| Locale sources | each locale has its own explicit 4 approved assets; no cross-locale `src` fallback for Walday | Runtime omits; test fails naming the missing path. |
| Publication | minimum set + all rendered records + design/chrome + base URL + share metadata + owner sign-off | Keep unpublished/`noindex`. |

---

## 5. State Transitions

### 5.1 Content approval (this feature)

```text
Walday visible editorial/capability/technical/process/link/screenshot/diagram records
  pending  --(v1.1 approval + evidence + Spanish copy)-->  approved
```

Only visible content and assets transition. `editorialDescription`, `problem`, `audience`, `overview`, `capabilities`, `technical`, `architectureDiagram`, `process`, `links.source`, `screenshots`, and `content.approval` become approved with v1.1 references.

Unchanged:

```text
catalog.approval                     pending
catalog.statusKey / summaryKey       null
catalog.publication                  unpublished
pageMetadata.walday(.Es)             pending / noindex
siteConfig.baseUrl                   null
share metadata                       pending
links.demo                           pending / null
```

### 5.2 Publication aggregate

`derivePublication` remains `false` because the catalog approval/status/summary, share metadata, base URL, and owner sign-off are still absent. `publicationAgreesWithCatalog` remains true because the product is not marked published.

### 5.3 Locale transition

```text
active locale en --(navigation or programmatic setLocale)--> es
  product view re-resolves with Spanish messages
  gallery source/size/alt/caption update
  if lightbox open: stays open, index clamped to the new set, labels update
```

The URL remains authoritative in production; the in-memory transition is a robustness path for the same resolved view pipeline. The production language switcher uses paired-URL link navigation (a full page load), so the open-lightbox locale transition is exercised through an in-memory/programmatic locale change, not a language link.

---

## 6. Resolved View Flow

```text
productContent.walday (approved)
  + resolveMessages(locale)
  + locale
        │
        ▼
resolveProductionPageView({ messages, locale, productId })
  ├─ introduction  ── approved copy via keys
  ├─ overview      ── approved copy via key
  ├─ capabilities  ── approved + evidence, grouped implemented/planned
  ├─ gallery       ── toGalleryView(content, messages, locale)
  │                     srcByLocale[locale] / sizeByLocale[locale]
  │                     alt/caption via keys
  ├─ architecture  ── approved nodes/edges + bidirectional view
  ├─ technical     ── approved groups/categories
  ├─ process       ── approved ordered stages
  ├─ links         ── approved + verified only
  └─ sibling       ── only when the sibling is published
        │
        ▼
ProductPage renders resolved view (no approval logic in components)
```
