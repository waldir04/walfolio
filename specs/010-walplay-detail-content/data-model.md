# Phase 1 Data Model: Walplay Product Detail — Approved Content, Gallery, and Lightbox

**Feature**: `010-walplay-detail-content`  
**Date**: 2026-12-07

This document describes the additive model changes and the approved Walplay records the implementation will supply. Existing meanings are preserved; Walday records keep their current shape and values.

---

## 1. Model Changes (additive)

### 1.1 `CapabilityState` — three public statuses (Revision 1.1)

Location: `src/pages/product/model/content.ts`

```ts
export type CapabilityState = 'implemented' | 'planned' | 'exploration';
```

- The public model has exactly three statuses. The former `'disabled'` and `'in-progress'` values are removed.
- `'exploration'` resolves the label “Future Exploration”.
- Presenter group order: `implemented → planned → exploration`.
- Walday continues to use `implemented` and `planned` only; its groups and rendering do not change.
- The development preview catalogue uses the same three statuses; no public disabled/in-progress label exists.

### 1.2 `LightboxPresentation` — opt-in viewer mode

Location: `src/pages/product/model/content.ts` and `src/pages/product/model/presenters.ts`

```ts
export type LightboxPresentation = 'fit' | 'width-scroll-zoom';
```

- `'fit'` is the preserved shared behaviour: complete image scaled to fit, no internal scroll, no zoom.
- `'width-scroll-zoom'` is the Walplay mode: initial width-fit, internal vertical scroll, 100/200/300% zoom, return-to-fit.
- Walday uses `'fit'`; Walplay uses `'width-scroll-zoom'`.
- No component branches on product id; the mode is data-driven.

### 1.3 `ProductDetailContent` — new approved fields

Location: `src/pages/product/model/content.ts`

```ts
export type ProductDetailContent = {
  // ...existing fields unchanged...
  /** Approved process introduction rendered before the ordered stages; `null` omits it. */
  readonly processIntro: LocalizedCopy | null;
  /** Approved Explore Wal Ecosystem copy; rendered even without a sibling detail link. */
  readonly ecosystem: LocalizedCopy | null;
  /** Viewer behaviour for this product's gallery. */
  readonly galleryPresentation: LightboxPresentation;
};
```

- Walday: `processIntro: null`, `ecosystem: null`, `galleryPresentation: 'fit'`.
- Walplay: all three populated from approved content.
- Existing fixture and content literals must add these required fields, including the two Walday records and the test fixtures.

### 1.4 `ProductPageView` and `GalleryView`

Location: `src/pages/product/model/pageView.ts`, `src/pages/product/model/presenters.ts`

```ts
export type ProductPageView = {
  // ...existing fields unchanged...
  /** Resolved Explore Wal Ecosystem copy, or `null`. */
  readonly ecosystem: string | null;
  /** Resolved process introduction, or `null`. */
  readonly processIntro: string | null;
};

export type GalleryView = {
  readonly primary: GalleryItemView | null;
  readonly secondary: readonly GalleryItemView[];
  readonly sequences: readonly GallerySequenceView[];
  readonly presentation: LightboxPresentation;
};
```

- `resolveProductionPageView` sets `ecosystem` and `processIntro` from `content.ecosystem` and `content.processIntro`, and `gallery.presentation` from `content.galleryPresentation`.
- The preview resolver sets `ecosystem: null`, `processIntro: null`, and `presentation: 'fit'`; preview behaviour is otherwise unchanged.
- `ProductPage` passes `view.processIntro` to `ProductProcess` and `view.ecosystem` plus the optional `view.sibling` link to `ProductSiblingNav`.
- Gallery test literals add `presentation: 'fit'`.
- `ImageLightbox` receives `presentation` and, only for `'width-scroll-zoom'`, renders the scroll/zoom controls.

### 1.5 Lightbox zoom model

Location: `src/features/product-gallery` (small model module and/or component state)

```ts
export type ZoomLevel = 1 | 2 | 3;
export const ZOOM_LEVELS: readonly ZoomLevel[] = [1, 2, 3];
export const nextZoom = (level: ZoomLevel): ZoomLevel; // clamped at 3
```

Rules:

- Initial state is `1` (100% width-fit).
- `nextZoom(3) === 3`; the enlarge control is disabled at `3`.
- Return-to-fit sets `1`.
- Zoom resets to `1` whenever the displayed image id changes.
- The rendered image width is `zoom * 100%` of the available content width; height stays `auto`; aspect ratio is preserved.
- No zoom library is introduced.

### 1.6 No other type changes

`ScreenshotItem`, `srcByLocale`, `sizeByLocale`, `ArchitectureEdge.bidirectional`, `ProjectLink`, `TechnicalRecord`, `ProcessRecord`, and `PublicationGateInput` keep their shapes.

### 1.7 Supporting-image layout (Revision 1.1)

Location: `src/features/product-gallery/model/gallery.ts`

```ts
export type GallerySecondaryLayout = 'grid' | 'masonry';

export const gallerySecondaryLayout = (
  view: GalleryView | null,
): GallerySecondaryLayout;
```

- Returns `'masonry'` when a view has four or more supporting screenshots; otherwise `'grid'`.
- Walplay has six supporting screenshots → Masonry. Walday has three → unchanged grid.
- The composition is data-driven; no component branches on product id.
- Masonry uses CSS multi-column layout (`columns-1`, `sm:columns-2`, `lg:columns-3`) with `break-inside-avoid` per item and the existing spacing tokens. No library, container query, or fixed-height frame is added.
- `GalleryView` keeps its `presentation` field; the Masonry layout does not change the lightbox mode.
- DOM order and captions remain in the approved order; each image keeps its width/height/aspect ratio so the layout is stable while loading.

---

## 2. Approved Walplay Content Record

Location: `src/pages/product/model/content.ts` (`walplayContent`).

| Field | Approved value / mapping | Notes |
| --- | --- | --- |
| `id` | `walplay` | Unchanged. |
| `editorialDescription` | EN §1 “Meet Walplay”; ES §1 “Conoce Walplay” | Includes the subtitle sentence “Your personal companion for discovering what to watch.” |
| `problem` | EN §2 / ES §2 | Renders under The Challenge inside the introduction. |
| `audience` | EN §3 / ES §3 | Renders under Who It's For inside the introduction. |
| `overview` | EN §4 / ES §4 | Renders in Overview. |
| `processIntro` | EN §8 opening paragraphs / ES §8 | Renders before the four stages; includes the Spec-Driven Development statement. |
| `ecosystem` | EN §10 / ES §10 | Renders in the Explore Wal Ecosystem region even with no sibling link. |
| `capabilities` | 12 implemented + 2 planned + 1 exploration | See §2.1. |
| `technical` | 2 stack records with categories + 1 architecture record | See §2.2. |
| `architectureDiagram` | 5 nodes, 4 relationships | See §2.4. |
| `process` | 4 ordered stages | See §2.3. |
| `links` | Source approved; demo pending/null | See §2.5. |
| `media` | `null` | The gallery carries the visuals. |
| `screenshots` | 7 per locale via `srcByLocale`/`sizeByLocale` | See §2.6. |
| `gallerySequences` | `[]` | One unified gallery, no secondary carousel. |
| `galleryPresentation` | `'width-scroll-zoom'` | Walplay-only viewer mode. |
| `metadata` | Unchanged pending `pageMetadata.walplay` | Stays `noindex`. |
| `approval` | Approved with the approved-content reference | Visible content only. |

Evidence: add one `EvidenceRecord` per capability (15), technical record (3), architecture diagram (1), and process stage (4) to `productEvidence`. Source references are the approved content documents and the brief date. The technical stack versions are approved editorially; verification against the Walplay repository remains pending and MUST be recorded as pending, not as verified.

### 2.1 Capabilities (exactly 15 records; 12 Implemented)

Implemented (12, in the approved content-document order; titles verbatim from EN §6):

| # | id (suggested) | Title (EN) | Required qualifier |
| --- | --- | --- | --- |
| 1 | `walplay-cap-discovery` | Movie and TV Show Discovery | — |
| 2 | `walplay-cap-category-browsing` | Category Browsing | — |
| 3 | `walplay-cap-unified-search` | Unified Search | — |
| 4 | `walplay-cap-title-details` | Detailed Title Information | — |
| 5 | `walplay-cap-streaming-availability` | Streaming Availability | Depends on region and external provider data; part of the intended release subject to provider coverage, terms, attribution, and legal verification. |
| 6 | `walplay-cap-guest-collections` | Guest Personal Collections | — |
| 7 | `walplay-cap-trailers` | Promotional Trailers | Promotional previews activated explicitly by the user; not in-app playback. |
| 8 | `walplay-cap-recommendations` | Discovery Recommendations | Provider-popularity-based; not personalized. |
| 9 | `walplay-cap-responsive` | Responsive Experience | — |
| 10 | `walplay-cap-bilingual` | Bilingual Experience | — |
| 11 | `walplay-cap-accessibility` | Accessibility Foundations | — |
| 12 | `walplay-cap-provider-attribution` | Provider Attribution | — |

Planned (2, in this order):

| # | id (suggested) | Title (EN) |
| --- | --- | --- |
| 1 | `walplay-cap-accounts` | User Accounts and Authentication |
| 2 | `walplay-cap-preferences` | User Preferences |

Future Exploration (1):

| # | id (suggested) | Title (EN) |
| --- | --- | --- |
| 1 | `walplay-cap-live-tv` | Live TV |

Rules:

- Implemented titles/descriptions are verbatim from the approved content document; no rewriting.
- Streaming Availability, Promotional Trailers, and Discovery Recommendations are Implemented and part of the intended release. Their development feature flags may stay disabled, but they MUST NOT appear in a disabled-by-default public group.
- Planned and exploration items MUST NOT read as publicly available.
- Exactly three public status values exist; no record uses a removed status.
- Every record has approved `titleKey`, `descriptionKey`, resolvable `evidenceId`, and approved `approval`.

### 2.2 Technical records

| Kind | id (suggested) | Label | Content |
| --- | --- | --- | --- |
| `stack` | `walplay-tech-frontend` | Frontend | Category “Frontend”; EN §7 list: React 19, React DOM 19, TypeScript 5.9, Vite 7, Tailwind CSS 4, React Router 7, TanStack Query 5, Zod 4, i18next, Feature-Sliced Design, Inter. |
| `stack` | `walplay-tech-backend` | Backend | Category “Backend”; EN §7 list: Node.js 22 LTS, Express 5, TypeScript 5.9, Zod 4, TMDB provider adapters, in-memory TTL caching. |
| `architecture` | `walplay-tech-architecture` | Architecture | EN §7 narrative: React frontend, Node.js/Express API, TMDB through provider adapters, versioned browser `localStorage`, bounded in-memory TTL caching, no database/auth/cloud sync/server-side personal collections. |

- Do not substitute Walfolio's own Vite 8 / `@types/node` 24 versions for Walplay's approved editorial stack.
- The architecture body MUST state that personal collections stay browser-local and the frontend does not access TMDB with provider credentials.

### 2.3 Process (introduction + four ordered stages)

| Order | id (suggested) | Title (EN) |
| --- | --- | --- |
| — | `walplay-process-intro` (copy field) | EN §8 opening |
| 1 | `walplay-process-discovery` | Discovery & Planning |
| 2 | `walplay-process-design` | Design & Architecture |
| 3 | `walplay-process-development` | Development |
| 4 | `walplay-process-testing` | Testing & Refinement |

- Stage titles are the approved proper names in both locales.
- No fabricated metrics, coverage numbers, ceremony, or certification claim.
- The introduction describes Spec-Driven Development as applied, not as a rigid or certified methodology.

### 2.4 Architecture diagram

Nodes (5):

| id | Label (EN) | Responsibility source |
| --- | --- | --- |
| `frontend` | Frontend — React SPA | EN §7.1: UI, navigation, search, details, guest collections, language/region, local reads/writes, backend requests, provider/trailer/recommendation experiences when enabled. |
| `storage` | Local Storage | EN §7.2: versioned browser persistence for watchlist, favorites, language preference, selected region; not a remote database or cloud storage. |
| `express` | Backend — Express API | EN §7.3: catalog/search/details/related/availability requests, validation, provider adapters, bounded TTL cache, normalized responses; no guest data, auth, or server-side collections. |
| `tmdb` | TMDB | EN §7.4: external metadata provider through the Express API; the frontend does not hold provider credentials. |
| `youtube` | YouTube promotional video integration | EN §7.5: privacy-enhanced embed activated explicitly by the user; separate from the TMDB data flow; promotional previews only. |

Edges (4):

| From | To | Label (EN) | Bidirectional |
| --- | --- | --- | --- |
| `frontend` | `storage` | Reads and writes local data | `true` |
| `frontend` | `express` | API requests and responses | `true` |
| `express` | `tmdb` | Metadata requests and responses | `true` |
| `frontend` | `youtube` | Explicit trailer activation | `false` |

Forbidden implications: database, authentication, account sessions, server-side personal collection persistence, cloud/cross-device sync, direct credentialed frontend TMDB access, in-app playback, Live TV, or YouTube inside the TMDB data flow.

### 2.5 Project links

| id | kind | href | lastVerified | approval |
| --- | --- | --- | --- | --- |
| `walplay-link-source` | `source` | `https://github.com/waldir04/walplay` | `2026-12-07` (approval date; live reachability remains a manual check) | approved |
| `walplay-link-demo` | `demo` | `null` | `null` | pending (omitted) |

The Source link is external/new-context and safe. No Live Demo row is rendered.

### 2.6 Screenshots (one set, seven locale sources)

Order and roles: `home` primary/eager; `browse`, `search`, `saved`, `settings`, `details`, `details_trailer` secondary/lazy.

| # | Filename | Class | EN size (w×h) | ES size (w×h) | EN aspect | ES aspect |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `home.png` | full-page | 1425×1892 | 1425×1892 | `1425 / 1892` | `1425 / 1892` |
| 2 | `browse.png` | full-page | 1425×5887 | 1425×5935 | `1425 / 5887` | `1425 / 5935` |
| 3 | `search.png` | full-page | 1425×2357 | 1425×2357 | `1425 / 2357` | `1425 / 2357` |
| 4 | `saved.png` | full-page | 1425×1351 | 1425×1351 | `1425 / 1351` | `1425 / 1351` |
| 5 | `settings.png` | full-page (short) | 1440×900 | 1440×900 | `1440 / 900` | `1440 / 900` |
| 6 | `details.png` | full-page | 1425×5610 | 1425×5582 | `1425 / 5610` | `1425 / 5582` |
| 7 | `details_trailer.png` | viewport-sized | 1440×900 | 1440×900 | `1440 / 900` | `1440 / 900` |

Sources:

| Locale | Base path |
| --- | --- |
| English | `/projects/walplay/en/` |
| Spanish | `/projects/walplay/es/` |

Each of the seven records MUST also set the fields the existing renderer requires or it is dropped: an approved `approval`, non-empty `rights`, `personalDataRedacted: true`, both `altKey` and `captionKey`, and the required `width`, `height`, and `aspectRatio` defaults. Set `src` to the English path (publication gate only) and `srcByLocale` to both explicit locale paths.

Rules:

- Each item defines explicit `srcByLocale.en` and `srcByLocale.es`; `src` may hold the English path for the publication gate but is never used for Spanish resolution.
- Each item defines `sizeByLocale` matching the measured headers.
- `home` is the only `primary` and the only `eager`; the other six are `secondary`/`lazy`.
- Captions and alt text are authored keys (`walplay.gallery.<name>.caption` / `.alt`) from the approved interface descriptions and are owner-reviewed before publication.
- No file is cropped, stretched, normalized, regenerated, or replaced.

### 2.7 Explore Wal Ecosystem copy

- Rendered in the `sibling` region with the existing heading key.
- Present even when `getPublishedSibling('walplay')` returns `null`.
- The region renders the approved ecosystem copy; the Walday detail link appears only if Walday is published.
- The copy preserves the distinction between Walplay, Walday, and Walfolio.

---

## 3. Validation Rules

1. `capabilities` contains exactly 12 `implemented`, 2 `planned`, and 1 `exploration`; no removed state is used.
2. Planned and exploration capabilities are never presented as available; the three flag-controlled implemented features retain their qualifiers and are not labelled disabled by default.
3. `architectureDiagram` has exactly 5 nodes and 4 edges; every endpoint resolves; the text alternative contains all five labels and both directions for reciprocal edges.
4. `screenshots` has exactly 7 items in the approved order; every item is approved, rights-cleared, redacted, and has both locale sources and measured sizes; the asset test reads each PNG header and fails with the exact missing path.
5. Missing active-locale source resolves to `null`; no cross-locale fallback and no placeholder.
6. `links` renders one approved Source row; the pending demo row is omitted.
7. `ecosystem` resolves in both locales and renders without a sibling link.
8. `processIntro` resolves to `ProductPageView.processIntro` and renders before exactly four ordered stages.
9. No production-visible Walplay string resolves through English fallback in Spanish.
10. Catalog publication, status/summary, metadata, base URL, and `noindex` remain unchanged.
11. Walday content, gallery order (4 images), grid supporting layout, lightbox `'fit'` mode, and architecture (4 nodes) remain unchanged.
12. Walplay's six supporting screenshots resolve to `'masonry'`; the primary stays featured; column counts are one/two/three at the defined breakpoints; no image is cropped, stretched, forced to equal height, or removed from DOM/caption order.
13. Every Implemented feature is recorded as part of the intended production release; release-readiness checks and any blocker are tracked in the audit, and none is claimed verified without evidence.

---

## 4. Publication State

`derivePublication` continues to return `false` for Walplay because:

- the catalog record stays `unpublished` and unapproved,
- status/summary remain `null`,
- page metadata remains pending and `noindex`,
- no base URL or owner sign-off exists,
- the Live Demo link remains pending/null.

Editorial approval is not asset integration, manual accessibility review, provider/legal clearance, deployment verification, or publication approval.
