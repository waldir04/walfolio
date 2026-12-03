# Data Model: Wal Product Detail Pages

**Feature**: `specs/007-wal-product-detail-pages/` | **Date**: 2026-12-03

The model separates authored content, approval/publication state, resolved page views, preview-only
content, and URL-derived locale. Production renders only resolved views built from approved records.
Preview resolves its own views and never mutates or claims approval state.

## 1. Product Identity

Existing `entities/product` record; unchanged.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `'walday' \| 'walplay'` | Exactly two products |
| `path` | `/products/{id}` | Matches the English static production document |
| `esPath` | `/es/products/{id}` | Matches the Spanish static production document |
| `nameKey` | `TranslationKey` | Must resolve; product names unchanged across locales |
| `statusKey` | `TranslationKey \| null` | Production status only when approved; uses the three-state vocabulary |
| `summaryKey` | `TranslationKey \| null` | Required for publication |
| `publication` | `'unpublished' \| 'published'` | Owner publish action; unpublished by default |
| `approval` | `Approval` | Approved requires non-empty reference |

Relationships: one identity has one `ProductDetailContent`, one production `ProductPageView` when
resolved, and one preview record in the preview graph.

## 2. Product Detail Content (authored, approval-gated)

Extends the Spec 003 record.

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `ProductId` | Must match the product identity |
| `problem`, `audience`, `overview` | `LocalizedCopy \| null` | Render only when approved with a non-null key |
| `capabilities` | `readonly CapabilityClaim[]` | Each claim has `implemented` / `in-progress` / `planned`, evidence id, approval |
| `technical` | `readonly TechnicalRecord[]` | Evidence-backed; stack labels may omit body |
| `process` | `readonly ProcessRecord[]` | Evidence-backed; only when real process evidence exists |
| `links` | `readonly ProjectLink[]` | Per-link approval, valid href, verification date |
| `media` | `MediaAsset \| null` | Existing optional introduction visual |
| `screenshots` | `readonly ScreenshotItem[]` | **New**; required array (may be empty); primary/secondary gallery records |
| `gallerySequences` | `readonly GallerySequence[]` | **New**; required array (may be empty); optional related-screen groups |
| `metadata` | `PageMetadata` | Pending/`noindex` until approved; pending records emit no fabricated description and do not satisfy unique-metadata requirements |
| `approval` | `Approval` | Page-level sign-off |

## 3. Screenshot Item (new)

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `string` | Unique within the product |
| `role` | `'primary' \| 'secondary'` | At most one renderable primary; secondary may be empty |
| `src` | `string \| null` | Real approved capture path; never invented |
| `altKey` | `TranslationKey \| null` | Required for meaningful images |
| `captionKey` | `TranslationKey \| null` | Optional; describes what is shown without implying unavailable functionality |
| `width`, `height` | `number` | Positive integers; used for intrinsic dimensions |
| `aspectRatio` | `string` | CSS aspect-ratio value derived from dimensions |
| `loading` | `'lazy' \| 'eager'` | Primary may be eager; below-the-fold secondary items are lazy |
| `rights` | `string \| null` | Required before publication |
| `personalDataRedacted` | `boolean` | Must be `true` before publication |
| `approval` | `Approval` | Approved requires a non-empty reference |

Validation:
- Renderable in production only if approved, `src !== null`, `rights !== null`,
  `personalDataRedacted === true`, and a meaningful alt key resolves.
- A failed image load preserves the aspect-ratio frame; no substitute image or fabricated UI.
- Decorative screenshots are not meaningful product evidence and are not used for gallery items.

## 4. Gallery Sequence (new)

| Field | Type | Rules |
| --- | --- | --- |
| `id` | `string` | Unique within the product |
| `labelKey` | `TranslationKey` | Visible sequence name |
| `itemIds` | `readonly string[]` | Ordered; every id must reference a renderable secondary screenshot |
| `carouselJustified` | `boolean` | `true` only for a genuinely related sequence |
| `approval` | `Approval` | Sequence renders only when approved and valid |

Rules: independent screens never use a sequence; a sequence renders as a keyboard-operable
previous/next carousel only when `carouselJustified` is true. An invalid or partially approved
sequence is omitted rather than trimmed into a misleading partial sequence.

## 5. Project Link

Existing record, with explicit production gate.

| Field | Type | Rules |
| --- | --- | --- |
| `id`, `kind`, `labelKey` | existing | `kind` is `source` / `demo` / `docs` / `other` |
| `href` | `string \| null` | Valid destination; no placeholder, empty, or constructed URL |
| `external`, `newContext` | `boolean` | Safe external behavior through `ButtonLink` |
| `lastVerified` | `string \| null` | Required for production rendering |
| `approval` | `Approval` | Approved requires reference |

Production rendering predicate: product `publication === 'published'` **and** link approved **and**
`href !== null` **and** `lastVerified !== null`. This per-link record is the explicit enablement;
there is no separate boolean, and GitHub/source and live/demo are independent, so one never enables
the other.

Resolved link row (discriminated by `status`):

```text
ProjectLinkRow =
  | { status: 'link', kindLabel, label, href, external, newContext }
  | { status: 'example', kindLabel, label, marker }   // review mode only, no href
```

Preview uses `status: 'example'` rows with the production button visual language and a visible
review marker; no fake URL or placeholder destination is created. Production uses only
`status: 'link'` rows.

## 6. Product Page View (resolved)

Shared renderer input. Discriminated by `mode`.

| Field | Type | Rules |
| --- | --- | --- |
| `mode` | `'production' \| 'review'` | Controls review-only markers and preview banner composition |
| `locale` | `'en' \| 'es'` | Derived from the URL |
| `url` | `string` | The current document URL |
| `productId` | `ProductId` | Identity |
| `name` | `string` | H1 text |
| `status` | `string \| null` | Approved production status or `null` |
| `reviewStatus` | `{ label, marker } \| null` | Review-only representative status; never production |
| `description`, `problem`, `audience` | `string \| null` | Approved or preview copy |
| `media` | `MediaView \| null` | Optional introduction visual |
| `overview` | `string \| null` | Region omitted when `null` |
| `capabilities` | `readonly CapabilityGroupView[]` | Region omitted when empty |
| `gallery` | `GalleryView \| null` | Region omitted when no renderable screenshots |
| `technical` | `readonly TechnicalGroupView[]` | Region omitted when empty |
| `process` | `readonly ProcessItemView[]` | Region omitted when empty |
| `links` | `readonly ProjectLinkRow[]` | Region omitted when empty; production rows are links, review rows are marked examples |
| `backLink` | `LinkView` | Production `/#ecosystem` or `/es/#ecosystem`; preview preview-Home ecosystem anchor in the current language |
| `sibling` | `LinkView \| null` | Production only when sibling published, in the current language; preview always allowed in the current language |
| `chrome` | resolved header/footer links | Shared `widgets/site-chrome` destinations |

Production invariants: no preview marker, no preview asset, no provisional copy, no unapproved
region, no external link on an unpublished product.

Review invariants: every planned section present; content and visuals visibly provisional; no
approval fields or approved state in the preview model; preview metadata `noindex`.

## 7. Gallery View (resolved)

```text
GalleryView
├── primary: GalleryItemView | null
├── secondary: readonly GalleryItemView[]
└── sequences: readonly GallerySequenceView[]
```

`GalleryItemView` fields: `id`, `src`, `alt`, `caption`, `width`, `height`, `aspectRatio`,
`loading`, optional `srcSet`/`sizes` for responsive raster delivery, `source` (`approved` in
production, `preview` in review), `previewMarker` (review only).
`GallerySequenceView` fields: `id`, `label`, `items`, `carouselJustified`.

Presence rules:
- No renderable screenshots → gallery region omitted entirely in production.
- One primary and no secondary → primary renders without an empty grid.
- Secondary independent screens → responsive grid; no forced sequence.
- Related sequence → labeled carousel with visible, named previous/next controls.
- Preview always supplies primary, secondary, and at least one sequence for both products; the two
  products use different gallery shapes and content.

## 8. URL Pair and Locale

| Field | Type | Rules |
| --- | --- | --- |
| `enPath` | `string` | English root path; canonical for the English document |
| `esPath` | `/es/${string}` | Spanish `/es/` counterpart; canonical for the Spanish document |
| `locale` | `'en' \| 'es'` | Derived from the requested URL, never from storage |
| `canonical` | `string \| null` | Self-referencing for the active URL; `null` without an approved base URL |
| `hreflang` | `readonly AlternateLink[]` | `en`, `es`, `x-default` (English); empty without an approved base URL |
| `fragment` | `string \| null` | Preserved when the language selector navigates to the paired URL |

Rules: the URL is authoritative. A stored preference, if any, is non-authoritative and MUST NOT
override the requested URL or trigger an automatic redirect. The language selector is a link to
the paired URL. Preview URL pairs follow the same pattern under `/preview/...` and
`/es/preview/...` but remain `noindex`.

## 9. Preview Content Record

Not an approval record and never part of the production graph.

| Field | Type | Rules |
| --- | --- | --- |
| `productId` | `ProductId` | One distinct record per product |
| `localeContent` | `{ en, es }` | Representative content for every planned section and control |
| `statusLabel` | `string` | Uses the approved three-state vocabulary |
| `statusMarker` | `string` | Clearly says review example/provisional, never an owner claim |
| `assets` | preview asset views | `source: 'preview'`, `src` under `src/preview/assets`, correct aspect ratio |
| `links` | representative link examples | Non-navigable, clearly marked; no invented destination |
| `metadata` | preview `PageMetadata` | Pending, preview-labelled, `noindex` for both English and `/es/` preview URLs; no production canonical or `hreflang` |

Validation: preview content contains no `approval`/`approvalReference` fields and no
`source: 'approved'`; both products differ in content and composition; both locales cover every
section and control. Provisional Spanish is clearly marked review-only under the 2026-12-03 owner
authorization; it is not a released translation and does not satisfy release parity.

## 10. Publication State Transition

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

Any missing gate keeps the product `unpublished`, `noindex`, unlinked from the production Home
Page, and with all external links hidden. Publication is never inferred from a passing test run,
the existence of a route, or the preview build.
