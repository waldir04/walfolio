# Walplay Detail — Grounding Audit

**Feature**: `010-walplay-detail-content`
**Date**: 2026-12-07
**Purpose**: Record the pre-implementation state (FR-001, FR-002, FR-047, FR-059) and, after delivery, the real implementation outcome.

---

## 1. Current Walplay page (pre-implementation)

`src/pages/product/model/content.ts` holds Walplay as an all-pending record. `editorialDescription`,
`problem`, `audience`, and `overview` are `pendingCopy` with `key: null`. Capabilities, technical
records, and process records are single pending placeholders with `null` keys and evidence ids.
`architectureDiagram` is `null`. Source and demo links have `href: null`. `screenshots` is empty and
`metadata`/`approval` are pending. `resolveProductionPageView` therefore renders only the name, so
`/products/walplay` shows no approved sections.

`src/entities/product/model/catalog.ts` keeps Walplay `publication: 'unpublished'` with a pending
catalog approval. `pageMetadata.walplay`/`walplayEs` stay `pendingMetadata(..., 'noindex')`.

## 2. Pending records

- Content: introduction, problem, audience, overview, capabilities, technical, process, links,
  screenshots, architecture, gallery presentation, process introduction, and ecosystem copy.
- Publication: catalog status/summary, page metadata, base URL, owner sign-off, Live Demo.
- Evidence: no Walplay `EvidenceRecord` entries exist in `productEvidence`.

## 3. Missing Spanish `walplay.*` keys

`src/shared/i18n/en.ts` and `es.ts` contain **zero** `walplay.*` leaves. The Spanish catalogue is a
partial override with an English-fallback inventory test and an `approvedSpanishStructuralKeys`
allowlist. All Walplay visible strings currently resolve through English fallback (or not at all).

## 4. `CapabilityState` gap

`CapabilityState` is `'implemented' | 'in-progress' | 'planned'`. There is no `'disabled'` state for
"implemented in code but disabled by default" and no `'exploration'` state for "future exploration".
`toCapabilityGroups` iterates a fixed `CAPABILITY_STATES` array and cannot order four distinctions.

## 5. Conditional ecosystem region

`ProductSiblingNav` requires a non-null `link` and renders only the link. `ProductPage` renders the
region only when `view.sibling !== null`. There is no `ecosystem` copy field, so the approved
"Explore Wal Ecosystem" copy cannot render without a sibling detail link.

## 6. Missing lightbox scroll/zoom

`src/features/product-gallery/ui/ImageLightbox.tsx` implements native `<dialog>` fit-to-viewport
only: the image uses `max-h-full max-w-full object-contain`; the image area hides overflow. There is
no focusable scroll container, no 100/200/300% zoom, no return-to-fit, and no `presentation` mode.
`GalleryView` has no `presentation` field.

## 7. Measured PNGs (14)

All seven assets exist per locale under `public/projects/walplay/{en,es}/`. Measured PNG headers:

| File | EN (w×h) | ES (w×h) |
| --- | --- | --- |
| `home.png` | 1425×1892 | 1425×1892 |
| `browse.png` | 1425×5887 | 1425×5935 |
| `search.png` | 1425×2357 | 1425×2357 |
| `saved.png` | 1425×1351 | 1425×1351 |
| `settings.png` | 1440×900 | 1440×900 |
| `details.png` | 1425×5610 | 1425×5582 |
| `details_trailer.png` | 1440×900 | 1440×900 |

`settings.png` and `details_trailer.png` are height-bounded captures; `details_trailer.png` is the
only viewport-sized capture. No file may be cropped, stretched, regenerated, or replaced.

## 8. v1.0 content-document reconciliation

`docs/content/walplay-content-en-v1.md` and `walplay-content-es-v1.md` (v1.0, 2026-12-04) already
record the seven screenshots, `home.png` as the primary image, the short `settings.png` capture, the
single viewport `details_trailer.png` capture, and the approved width-fit/scroll/zoom lightbox. No
document revision or supersession is required; the documents are not edited.

## 9. Walplay stack/architecture verification

**Pending.** No Walplay application source exists in this repository, so the approved stack and
architecture facts (`React 19`, `Vite 7`, `Node.js 22 LTS`, `Express 5`, TMDB provider adapters,
bounded in-memory TTL caching, versioned browser localStorage, and the five-component diagram)
cannot be verified here. They are implemented as approved editorial content and are recorded as
pending verification, never as verified. Walfolio's own dependency versions (Vite 8, `@types/node`
24) are not substituted.

## 10. Implementation outcome (Revision 1.0 — superseded by Section 11)

> The capability counts and public status model below describe Revision 1.0. Revision 1.1 (Section 11) supersedes them: 12 implemented, 2 planned, 1 exploration, and three public statuses. The gallery composition is also superseded by the Masonry layout in Section 11.

Delivered:

- Approved English and Spanish Walplay editorial content across the ten content-document sections in
  the eight existing page regions; no pending or placeholder copy renders.
- `CapabilityState` extended with `disabled` and `exploration`; capabilities render 9/3/2/1 in the
  order implemented → disabled → planned → exploration with localized honest qualifiers.
- `processIntro` and `ecosystem` copy fields; the process introduction renders before the four
  stages, and the ecosystem region renders copy without a sibling detail link.
- Seven locale-matched screenshots per locale with measured dimensions/aspect ratios, localized
  alt/caption, `home` primary/eager, six supporting/lazy, and no cross-locale fallback.
- Opt-in `width-scroll-zoom` lightbox: width-fit, focusable internal vertical scroll, 100/200/300%
  zoom, enlarge disabled at 300%, return-to-fit, per-image reset, keyboard scroll keys, background
  scroll lock/restore, and focus return. Walday keeps the unchanged `fit` mode with no zoom controls.
- Five-node/four-relationship architecture diagram with the existing accessible text alternative and
  no forbidden implication.
- Approved Source link only; Live Demo omitted; publication posture unchanged.

### Gate results (real, run from the repository root)

| Gate | Result |
| --- | --- |
| `npm run lint` | PASS — zero warnings |
| `npm run format:check` | PASS — all matched files formatted |
| `npm run typecheck` | PASS |
| `npm test` (Vitest + coverage) | PASS — 90 files, 680 tests, exit 0 |
| `npm run build` | PASS — 8 published documents prerendered; post-build check passed |

No existing Walday test was weakened. The Walday evidence assertions were scoped to Walday evidence
records after the shared `productEvidence` list gained Walplay records; the coverage is unchanged.

The approved content documents `docs/content/walplay-content-en-v1.md` and
`docs/content/walplay-content-es-v1.md` were not edited. They were added to `.prettierignore` so the
format gate does not rewrite approved authority documents. No catalog, status/summary, metadata,
base URL, canonical, `hreflang`, route, prerender target, or publication-state change was made;
Walplay remains `unpublished` and `noindex`.

### Manual validation status

T036 (browser matrix) and T041 (real browser screenshots/recordings) were **not executed** in this
implementation environment; no browser or capture tooling is available. No width or interaction is
claimed as manually validated. The automated responsive/prerender/axe contracts pass, but the
following remain pending and must be recorded honestly:

- Manual browser validation at 375×667, 768×900, 1024×900, 1280×900, and 1440×900 — **not checked**.
- Gallery order, width-fit, internal scroll, two-axis scroll, zoom cycle, return-to-fit, per-image
  reset, position indicator, keyboard/focus, scroll lock/restore, and short-image fit — **not checked
  in a real browser**.
- Manual accessibility sign-off (reduced motion, 200% text zoom, focus containment/return, keyboard
  scrolling) — **pending**; automated axe checks and keyboard unit tests pass.
- Real browser screenshots/recordings — **not captured**.
- Walplay stack/architecture verification against the Walplay repository — **pending** (no Walplay
  source in this repository).
- Provider/legal review, third-party visual rights, deployment, and publication sign-off — **pending**
  per the approved content document.


---

## 11. Revision 1.1 — Masonry Gallery and Feature-Status Clarification

**Date**: 2026-12-07

### 11.1 Masonry gallery

- `gallerySecondaryLayout(view)` returns `'masonry'` for four or more supporting screenshots and `'grid'` otherwise. Walplay (six supporting) uses Masonry; Walday (three supporting) keeps the existing grid.
- Implementation uses CSS multi-column layout with the existing spacing tokens: `columns-1` on mobile, `sm:columns-2` on tablet, `lg:columns-3` on desktop, with `break-inside-avoid` and `mb-(--layout-grid-gap-md)` per item. No library or dependency was added.
- `home.png` remains the featured primary image. The six supporting screenshots keep their approved DOM order, captions, alt text, locale sources, declared width/height/aspect ratios, and lightbox mode. `details_trailer.png` remains a viewport-sized capture, never extended or normalized.
- Images are not cropped, stretched, distorted, or forced into equal-height frames. Column-major visual flow is the accepted Masonry trade-off; DOM order remains the accessible reading order and each caption stays attached to its screenshot.
- Automated structure tests pass for Masonry classes, item count/order, per-item `break-inside-avoid`, and the Walday grid regression. Real-browser validation was executed with headless Chrome against the production build at all five widths in both locales (Section 11.8). The column-major visual flow is an explicit, justified Masonry trade-off: the DOM order, accessible reading order, captions, and image identities remain the approved order (`browse`, `search`, `saved`, `settings`, `details`, `details_trailer`).

### 11.2 Walday gallery assessment (no change)

Walday has one primary and three supporting screenshots (`1440×900` each). Its existing responsive grid already gives every supporting image the same aspect ratio, so all three grid cells have equal height and there is no material whitespace gap of the kind the Walplay long/short mix creates. A future Masonry adjustment would not provide a meaningful improvement for the current Walday set; a different capture mix could justify reconsideration. Walday's gallery, order, captions, and lightbox were not modified.

### 11.3 Public feature-status model

- `CapabilityState` is exactly `implemented | planned | exploration`. The former `disabled` and `in-progress` public states, labels, structural records, Spanish allowlist entries, and preview placeholders were removed.
- Streaming Availability, Promotional Trailers, and Discovery Recommendations are classified `implemented` and appear in the approved content-document order. The Walplay groups are 12 implemented, 2 planned (`User Accounts and Authentication`, `User Preferences`), and 1 exploration (`Live TV`).
- The public section renders only Implemented, Planned, and Future Exploration. The implemented descriptions retain their regional/provider, promotional-preview, and non-personalized qualifiers.
- Development feature flags were not changed (this repository contains no Walplay application/flag implementation). Every Implemented feature is recorded as part of the intended production release and must be enabled and available once release checks pass.
- No Implemented feature is claimed as currently available or deployed. If a release check blocks availability, that blocker must be reported rather than publishing the feature as available.

### 11.4 Release-readiness checks (not verified here)

The following remain pending and are not marked complete:

- Provider coverage and regional availability for streaming availability, trailers, and recommendations.
- Third-party integration verification (TMDB/YouTube), terms of service, attribution, and legal/third-party content requirements.
- Production feature-flag enablement (no Walplay application source exists in this repository).
- Walplay stack/architecture verification against the Walplay repository.
- Manual accessibility review, browser visual validation, and real screenshot evidence.
- Deployment, publication, metadata, and owner sign-off.

### 11.5 Content-document consistency — proposed change, not applied

Both approved content documents already list Streaming Availability, Promotional Trailers, and Discovery Recommendations under **Implemented**, which matches Revision 1.1. The remaining inconsistency is the “Important product distinctions” paragraph, which describes them as controlled by feature flags disabled by default. Proposed change (requires owner approval; not applied):

- English §6 “Important product distinctions”, first bullet, replace the full current sentence:
  - Current: “Streaming availability, promotional trailers, and recommendations are implemented in the codebase but are currently controlled by feature flags that are disabled by default. They are intended for the first version, subject to the required provider, coverage, attribution, and applicable legal checks.”
  - Proposed: “Streaming availability, promotional trailers, and recommendations are implemented and part of the intended product release. Their feature flags may remain disabled during development until the required provider, coverage, attribution, and applicable legal checks are satisfied.”
- Spanish §6 equivalent, replace the full current sentence:
  - Current: “La disponibilidad en plataformas, los tráilers promocionales y las recomendaciones están implementados en el código, pero actualmente están controlados por feature flags desactivados por defecto. Están previstos para la primera versión, sujetos a las verificaciones requeridas de proveedores, cobertura, atribución y aspectos legales aplicables.”
  - Proposed: “La disponibilidad en plataformas, los tráilers promocionales y las recomendaciones están implementadas y forman parte de la versión prevista del producto. Sus feature flags pueden permanecer desactivados durante el desarrollo hasta que se satisfagan las verificaciones requeridas de proveedores, cobertura, atribución y aspectos legales aplicables.”

No other content-document change is required for Revision 1.1. The documents were not modified.

### 11.6 Visual verification status (Revision 1.1)

Executed against the production build (`vite preview`) with headless Google Chrome at 375×667, 768×900, 1024×900, 1280×900, and 1440×900 in both locales. Metrics were collected from the live DOM; representative captures were inspected and stored.

### 11.7 Headless-browser layout results

| Locale | Width | Columns | Images | Captions | Overflow | Overlaps | Natural sizes/ratios | Gallery height variance |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EN | 375 | 1 | 6 secondary + primary | 7 | none | 0 | yes | 1 column |
| EN | 768 | 2 | 6 secondary + primary | 7 | none | 0 | yes | ≈257 px |
| EN | 1024 | 3 | 6 secondary + primary | 7 | none | 0 | yes | ≈316 px |
| EN | 1280 | 3 | 6 secondary + primary | 7 | none | 0 | yes | ≈438 px |
| EN | 1440 | 3 | 6 secondary + primary | 7 | none | 0 | yes | ≈431 px |
| ES | 375 | 1 | 6 secondary + primary | 7 | none | 0 | yes | 1 column |
| ES | 768 | 2 | 6 secondary + primary | 7 | none | 0 | yes | ≈261 px |
| ES | 1024 | 3 | 6 secondary + primary | 7 | none | 0 | yes | ≈290 px |
| ES | 1280 | 3 | 6 secondary + primary | 7 | none | 0 | yes | ≈389 px |
| ES | 1440 | 3 | 6 secondary + primary | 7 | none | 0 | yes | ≈382 px |

- All five widths and both locales report `document.scrollWidth <= innerWidth` (no horizontal overflow).
- The six supporting images keep DOM order `browse`, `search`, `saved`, `settings`, `details`, `details_trailer`; every image declares width/height/aspect ratio; no pair overlaps.
- Column bottoms differ because the composition is driven by the two very tall full-page captures; the variance is ~6–9% of the column height and is inherent to natural-ratio Masonry with these assets, not an equal-height row gap.
- Features: exactly `Implemented/Implementado`, `Planned/Planificado`, `Future Exploration/Exploración futura`; counts 12/2/1; zero disabled-by-default labels; both locales.
- The approved lightbox was not changed; its automated suite still passes in both modes.

Evidence (real production-build captures):

- [`evidence/walplay-masonry-desktop-en.png`](./evidence/walplay-masonry-desktop-en.png)
- [`evidence/walplay-masonry-tablet-en.png`](./evidence/walplay-masonry-tablet-en.png)
- [`evidence/walplay-masonry-mobile-en.png`](./evidence/walplay-masonry-mobile-en.png)
- [`evidence/walplay-masonry-desktop-es.png`](./evidence/walplay-masonry-desktop-es.png)
- [`evidence/walplay-masonry-tablet-es.png`](./evidence/walplay-masonry-tablet-es.png)
- [`evidence/walplay-masonry-mobile-es.png`](./evidence/walplay-masonry-mobile-es.png)
- [`evidence/walplay-features-desktop-en.png`](./evidence/walplay-features-desktop-en.png)
- [`evidence/walplay-features-desktop-es.png`](./evidence/walplay-features-desktop-es.png)

Remaining manual checks not covered by this automated/browser pass: real-device touch scrolling, 200% text zoom, reduced-motion behavior, and human review of visual balance. Provider/legal, deployment, and publication sign-off remain pending.

### 11.8 Revision 1.1 gate results (final)

| Gate | Result |
| --- | --- |
| `npm run lint` | PASS — zero warnings |
| `npm run format:check` | PASS |
| `npm run typecheck` | PASS |
| `npm test` (Vitest + coverage) | PASS — 90 files, 683 tests, exit 0 |
| `npm run build` | PASS — 8 prerendered documents; post-build check passed |

### 11.9 Post-review fix — zoom controls had no visible effect

**Symptom**: The `+` (enlarge) and return-to-fit controls appeared but the image did not visibly zoom.

**Cause**: Tailwind Preflight applies `img { max-width: 100% }`. The scroll-mode image set `width: 200%/300%` inline, but `max-width: 100%` clamped the used width to the scroll region, so 200% and 300% rendered at 100%.

**Fix**: The `width-scroll-zoom` image now sets `maxWidth: 'none'` and `max-w-none` while retaining `height: auto` and its aspect ratio. `ImageLightbox` was otherwise unchanged; the `fit` mode still uses `max-w-full`.

**Real-browser confirmation** (production build, 1440×900, Walplay lightbox, first screenshot):

| State | Zoom | Rendered image width | Region scrollWidth | Enlarge disabled |
| --- | --- | --- | --- | --- |
| Opened | 100% | 1248 px | 1280 px | no |
| After one click | 200% | 2496 px | 2528 px | no |
| After two clicks | 300% | 3744 px | 3776 px | yes |
| Return to fit | 100% | 1248 px | 1280 px | no |

Automated regression assertion added to `ImageLightbox.test.tsx` (`style.maxWidth === 'none'`, `max-w-none`). All gates re-ran: lint, format, typecheck, 683 tests, and build pass.
