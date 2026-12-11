---

description: "Task list for Wal Product Detail Pages"
---

# Tasks: Wal Product Detail Pages

**Input**: Design documents from `/specs/007-wal-product-detail-pages/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Required by spec §4.14 and the constitution (Vitest + React Testing Library). Test tasks
are included per story; no test framework or threshold is added or lowered.

**Organization**: Tasks are grouped by user story. Setup and Foundational phases carry no story
label; Polish carries no story label.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Different files, no dependency on an incomplete task
- **[Story]**: US1–US5, matching `spec.md`
- All paths are repository-root relative; the app lives at the root (no `frontend/`).

## Path Conventions

Single static Vite MPA: `products/`, `es/products/`, `preview/products/`,
`es/preview/products/`, `scripts/`,
`src/{app,entries,pages,features,entities,shared,widgets,preview,test}`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Record the required architecture decision and create the static preview documents and
preview-only assets. No production behaviour changes yet.

- [X] T001 Create `docs/adr/0004-preview-detail-routes-and-bilingual-urls.md` recording the
  development-only static preview detail documents (English and `/es/`), the bilingual production
  URL pairs, and the URL-derived locale strategy (no authoritative storage, no auto-redirect), per
  D-017, the plan Constitution Check, and contract `preview-isolation-locale-metadata.md`.
- [X] T002 [P] Create `preview/products/walday/index.html` and
  `es/preview/products/walday/index.html` static documents that load the English and Spanish
  preview entries, are not added to `vite.config.ts` inputs, and carry preview `noindex` metadata.
- [X] T003 [P] Create `preview/products/walplay/index.html` and
  `es/preview/products/walplay/index.html` static documents that load the English and Spanish
  preview entries, are not added to `vite.config.ts` inputs, and carry preview `noindex` metadata.
- [X] T004 [P] Add aspect-correct representative preview gallery assets under
  `src/preview/assets/` for both products and both language contexts (`source: 'preview'`, distinct
  Walday vs Walplay shapes); no fabricated production evidence and no production import.
- [X] T005 [P] Add the `product.galleryHeading` region heading plus gallery, sequence, lightbox,
  and review-marker label keys to `src/shared/i18n/en.ts` and `src/shared/i18n/es.ts` (structural
  labels only; no invented product claims).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: One resolved `ProductPageView`, the shared gallery/lightbox slice, English/Spanish URL
pairs, the prerender step, and approved fixtures. Every user story depends on this phase.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [X] T006 Extend `src/pages/product/model/content.ts` with `screenshots: readonly ScreenshotItem[]`
  and `gallerySequences: readonly GallerySequence[]` on `ProductDetailContent`; define
  `ScreenshotItem` (`id`, `role`, `src`, `altKey`, `captionKey`, `width`, `height`, `aspectRatio`,
  `loading`, `rights`, `personalDataRedacted`, `approval`) and `GallerySequence` (`id`, `labelKey`,
  `itemIds`, `carouselJustified`, `approval`), typed per `data-model.md` §2–§4.
- [X] T007 [P] Add approved gallery presenters to `src/pages/product/model/presenters.ts`; a
  production item resolves only when approved, `src !== null`, `rights !== null`,
  `personalDataRedacted === true`, and a meaningful alt key resolves.
- [X] T008 [P] Extend `src/pages/product/model/publication.ts` so publication requires at least one
  approved screenshot with accurate alternative text, rights, and redaction confirmation;
  unapproved screenshots never satisfy the gate.
- [X] T009 [P] Add the product-experience/gallery region to the shared region vocabulary in
  `src/pages/product/model/regions.ts` between Overview and Capabilities, using
  `product.galleryHeading`; expand the ordered region set and the `order` union to eleven rows while
  preserving the required shared contact row, and update `regions.test.ts` expectations.
- [X] T010 Define `ProductPageView` (discriminated by `mode: 'production' | 'review'`) and
  `GalleryView` in `src/pages/product/model/pageView.ts`; `null`/empty fields mean the region is
  omitted, and review-only status/link markers are typed separately from production fields. Export
  the view types through `src/pages/product/index.ts` so the preview graph consumes the public API.
- [X] T011 Implement the production resolver in `src/pages/product/model/pageView.ts` that builds a
  `ProductPageView` from approved product records only; back link is `/#ecosystem`, sibling is
  `null` when the sibling is unpublished.
- [X] T012 Refactor `src/pages/product/ui/ProductPage.tsx` into a pure renderer of one resolved
  `ProductPageView`; remove production-only data resolution from JSX and keep section order per
  `contracts/product-page-template.md`.
- [X] T013 [P] Implement `src/features/product-gallery/model/gallery.ts` (gallery shape selection,
  current index, first/last boundary handling, and sequence membership helpers).
- [X] T014 [P] Implement `src/features/product-gallery/model/useImageDialog.ts` using the native
  `<dialog>` `showModal()` pattern already used by the mobile menu, with Escape close, focus
  containment, and focus return to the triggering control.
- [X] T015 [P] Implement `src/features/product-gallery/ui/ProductGallery.tsx` (prominent primary
  figure plus independent secondary grid; no empty grid; omitted entirely when no renderable
  screenshots).
- [X] T016 [P] Implement `src/features/product-gallery/ui/GallerySequence.tsx` as a keyboard-operable
  labeled previous/next carousel that exposes current item position programmatically; used only when
  `carouselJustified === true`.
- [X] T017 [P] Implement `src/features/product-gallery/ui/ImageLightbox.tsx` with a visible
  accessible name, visible close control, previous/next controls, a visually hidden live region for
  image/position changes, Escape close, focus containment, focus return, and reduced-motion support.
- [X] T018 Export the gallery public API from `src/features/product-gallery/index.ts`.
- [X] T019 Implement the per-page English/Spanish URL-pair registry and URL-derived locale in
  `src/shared/config/site.ts` and `src/shared/i18n/locale.tsx`: the URL is authoritative, no stored
  preference overrides it, no auto-redirect occurs, and canonical/`hreflang` are computed per pair
  once the base URL is approved. T019 owns the pair definitions and locale behavior, not approved
  metadata copy.
- [X] T020 Add approved screenshot and gallery fixtures (including a primary-only product and a
  primary + grid + sequence product) to `src/test/fixtures/products.ts`.
- [X] T021 Create and wire the English and Spanish production entries (`src/entries/home-es.tsx`,
  `src/entries/product-walday.tsx`, `src/entries/product-walplay.tsx`,
  `src/entries/product-walday-es.tsx`, `src/entries/product-walplay-es.tsx`) to the production
  resolver from T011, pass the resolved view into `ProductPage`, and supply each URL's locale and
  metadata; keep `noindex` behaviour unchanged.

- [X] T063 Create `src/entries/not-found-es.tsx` and the Spanish production documents
  `es/index.html`, `es/products/walday/index.html`, `es/products/walplay/index.html`, and
  `es/404.html` with the `not-found-es` entry; add the published English and Spanish documents to
  `vite.config.ts` inputs, keeping preview documents excluded.
- [X] T064 Implement the language selector as a real link to the paired English or `/es/` URL,
  preserving the in-page fragment; remove reliance on authoritative locale storage and never
  auto-redirect based on storage or browser language.
- [X] T065 Implement `scripts/prerender.ts` and the build integration: render each published English
  and Spanish URL with `react-dom/server` using the same resolved view models and messages, write
  localized HTML/metadata, and hydrate on the client without adding a dependency or SSG framework.
- [X] T066 Add `src/test/prerender.contract.test.ts` verifying each published English/Spanish URL's
  prerendered HTML contains its locale content, `lang`, title, and description, and hydrates without
  a locale mismatch; leave URL-pair/language-link assertions to T045 and canonical/`hreflang`
  assertions to T051/T052.
- [X] T067 Create `src/preview/main-es.tsx` and `es/preview.html` with Spanish preview Home content
  and `noindex` metadata; keep it out of `vite.config.ts` production inputs.

**Task-order note**: T063–T067 are Foundational additions appended after T062; execute them in phase
order, not numeric order.

**Test-order requirement**: The gallery model/component tests catalogued as T037–T039 (US3) MUST be
written and failing before T015–T017 are marked complete. Pull them into the Foundational checkpoint
even though their task IDs remain grouped under US3, so no gallery implementation task is complete
without its tests (Constitution Principle VIII).

**Checkpoint**: Shared foundation and gallery slice are ready; stories can proceed independently.

---

## Phase 3: User Story 1 - Review the complete intended pages before assets exist (Priority: P1) 🎯 MVP

**Goal**: Development Review Mode renders every planned section for both products, in English and
Spanish, with distinct provisional content and visuals, and survives direct entry and reload.

**Independent Test**: From a clean session open `/preview/products/walday/`, then
`/preview/products/walplay/`; switch to the `/es/preview/...` counterparts, exercise
gallery/lightbox, reload each location directly, and confirm every planned section is present and
provisional in both languages.

### Tests for User Story 1

- [X] T022 [P] [US1] Add `src/preview/PreviewProductPage.test.tsx` asserting both products render
  every planned region in English and Spanish URLs, content is distinct per product, review-only
  markers are present, language links reach the paired `/es/` or English preview URL, and preview
  gallery grids, a labeled sequence, and the lightbox (open, previous/next, Escape, focus return)
  work for both products.
- [X] T023 [P] [US1] Extend `src/test/routing.contract.test.ts` for the English and Spanish preview
  documents and the English/Spanish production documents, mapping to their entries, exclusion of
  preview documents from `build.rollupOptions.input`, direct-entry/reload document mapping, `noindex`
  preview metadata, and preservation of the existing `/preview.html` activation/exit entry.
- [X] T024 [P] [US1] Add preview-page axe checks for both products and both English/`/es/` URLs to
  `src/test/accessibility.test.tsx` using the existing `runAxe` helper.

### Implementation for User Story 1

- [X] T025 [US1] Create `src/preview/model/previewProductContent.ts` under the 2026-12-03
  provisional Spanish authorization, with one distinct record per product covering every planned
  section in EN and ES, no `approval`/`approvalReference` fields, no `source: 'approved'`,
  three-state status vocabulary, and a visible review-only marker.
- [X] T026 [US1] Create `src/preview/model/previewProductPage.ts` resolving the preview
  `ProductPageView` (`mode: 'review'`, locale from the URL, example link rows with no href, review
  status, preview gallery items, back link `/preview.html#ecosystem` or
  `/es/preview.html#ecosystem`, sibling always allowed in the current language).
- [X] T027 [US1] Extend `src/preview/i18n/index.ts` with preview-only section, gallery, and marker
  copy for both locales, never imported by production modules.
- [X] T028 [US1] Create `src/preview/ui/PreviewProductPage.tsx` composing the persistent preview
  banner with the shared `ProductPage` foundation.
- [X] T029 [P] [US1] Create `src/preview/entries/product-walday.tsx` and
  `src/preview/entries/product-walday-es.tsx` bootstrapping `PreviewProductPage` for Walday in
  English and Spanish, each with preview `noindex` metadata.
- [X] T030 [P] [US1] Create `src/preview/entries/product-walplay.tsx` and
  `src/preview/entries/product-walplay-es.tsx` bootstrapping `PreviewProductPage` for Walplay in
  English and Spanish, each with preview `noindex` metadata.
- [X] T031 [US1] Set each preview Home card's `detailAction` to the published variant pointing at
  the current language's preview detail URL (`/preview/products/...` or `/es/preview/products/...`)
  in `src/preview/model/previewContent.ts` (`resolvePreviewHome`) regardless of publication or
  external availability; `PreviewHomePage.tsx` consumes the resolver unchanged.

**Checkpoint**: Development Review Mode is complete and independently reviewable.

---

## Phase 4: User Story 2 - Navigate between Home, Walday, and Walplay (Priority: P1)

**Goal**: Home cards, sibling navigation, and back navigation connect Home and both detail pages in
production and preview without broken states.

**Independent Test**: Starting from Home, open a published Walday (or preview Walday in Development
Review Mode), follow the sibling to Walplay when it is published (always in preview), follow the back
link to the Ecosystem section; repeat from Walplay. Verify browser Back/Forward does not leave a
broken or mismatched page.

### Tests for User Story 2

- [X] T032 [P] [US2] Extend `src/test/ecosystem.contract.test.tsx` to assert production cards stay
  non-link/`aria-disabled` while unpublished, a published fixture links to `/products/{id}` (or
  `/es/products/{id}` in Spanish) through the project action, the project action never points to an
  external application, and preview cards link to the current language's preview detail locations.
- [X] T033 [P] [US2] Extend `src/test/navigation-links.contract.test.tsx` for production back links
  `/#ecosystem` and `/es/#ecosystem`, published-only sibling links in the current language, preview
  back/sibling destinations in the current language, unknown-product-route mapping to `404.html` or
  `es/404.html`, and redirect/fallback language preservation (a Spanish URL never resolves to an
  English URL and vice versa).

### Implementation for User Story 2

- [X] T034 [US2] Preserve the existing production Home gating: `src/pages/home/model/content.ts`
  derives `detailHref` from `getDetailHref(product)`, and `src/shared/ui/ProductCard.tsx` already
  renders non-link `aria-disabled` for `status: 'pending'` and an internal link for
  `status: 'published'`. Change `EcosystemSection.tsx` or `ProductCard.tsx` only if the resolver
  output requires it; the project action MUST never point to an external application.
- [X] T035 [US2] Render the resolved back link in
  `src/pages/product/ui/sections/ProductHero.tsx` and the sibling link in
  `src/pages/product/ui/sections/ProductSiblingNav.tsx`, hiding the sibling region entirely when the
  resolver returns `null`.
- [X] T036 [US2] Ensure `src/pages/product/ui/ProductPage.tsx` renders the shared chrome with exactly
  one H1 containing the product name and the section heading order from the template contract.

**Checkpoint**: Both Home-to-detail journeys work in production and preview.

---

## Phase 5: User Story 3 - Explore product screenshots accessibly (Priority: P2)

**Goal**: The gallery adapts to available content, independent screens use a grid, related screens
use a labeled keyboard carousel, and the lightbox is fully accessible.

**Independent Test**: On each product page open the primary and several secondary images, navigate
previous/next by pointer and keyboard, press Escape at each boundary, and verify focus returns to the
triggering control at 375/768/1024/1280/1440 px.

### Tests for User Story 3

- [X] T037 [P] [US3] Add `src/features/product-gallery/ui/ProductGallery.test.tsx` covering
  primary-only (no empty grid), primary + grid, primary + sequence, omitted-when-empty, and
  dimension/aspect-ratio/lazy-loading/responsive-source attributes for English and Spanish
  catalogues.
- [X] T038 [P] [US3] Add `src/features/product-gallery/ui/ImageLightbox.test.tsx` covering open,
  accessible name, previous/next, position announcement, first/last boundaries, Escape, focus
  containment, and focus return.
- [X] T039 [P] [US3] Add failed-image frame-preservation, first/last boundary, and reduced-motion
  source/behaviour tests in `src/features/product-gallery/model/gallery.test.ts`.
- [X] T040 [P] [US3] Add gallery/lightbox axe coverage for the English and Spanish production
  pages, the English and `/es/` preview pages, and the open viewer to
  `src/test/accessibility.test.tsx`.
- [X] T041 [P] [US3] Add `src/test/responsive.contract.test.tsx` structural contracts at 375, 768,
  1024, 1280, and 1440 px (aspect-ratio frames, width/height or aspect-ratio attributes,
  `loading="lazy"` for below-the-fold secondary images and `eager` for the primary, responsive
  `srcSet`/`sizes` or sized derivatives for raster sources, no fixed heights that clip, 44 px
  controls); record that jsdom cannot measure overflow.

### Implementation for User Story 3

- [X] T042 [US3] Create `src/pages/product/ui/sections/ProductGallerySection.tsx` composing the
  resolved `GalleryView` through `features/product-gallery` with an H2, and omit the section
  entirely when the view is `null`.
- [X] T043 [US3] Express per-product gallery composition differences (Walday grid-first vs Walplay
  sequence-first) through the resolved `GalleryView` data in the preview and production content
  records, not through product-id branches in the shared section; add no new tokens or second
  layout language.
- [X] T044 [US3] Ensure `src/features/product-gallery/ui/ProductGallery.tsx` preserves the
  aspect-ratio frame on image error, renders no substitute/stock image/fabricated UI, and passes
  dimensions, aspect ratio, `loading`, and responsive sources (`srcSet`/`sizes` or sized
  derivatives) through the gallery image view so small viewports are not served an oversized
  original; extend `src/shared/ui/AssetSlot.tsx` only if the existing primitive cannot carry those
  fields.

**Checkpoint**: Gallery and lightbox are independently verifiable and accessible.

---

## Phase 6: User Story 4 - Understand each product honestly in either language (Priority: P2)

**Goal**: Production omits unsupported claims and unavailable links, status matches Home wording,
and each English or Spanish URL renders its own locale without a stored preference overriding it.

**Independent Test**: Review both pages in both languages against approved evidence, confirm
unapproved sections and disabled/placeholder links do not appear at all, and confirm `/` renders
English, `/es/` renders Spanish, and language links reach the paired URL.

### Tests for User Story 4

- [X] T045 [P] [US4] Extend `src/shared/i18n/locale.test.tsx` and add
  `src/test/bilingual-routing.test.tsx` for URL-derived locale: `/` is English, `/es/` is Spanish,
  language links reach the paired URL and preserve the fragment, no stored preference overrides the
  URL, no auto-redirect occurs, and metadata matches the URL locale.
- [X] T046 [P] [US4] Extend `src/test/production-gating.contract.test.tsx` so pending sections,
  unapproved screenshots, unapproved links, and preview markers/assets never render in production;
  assert the production status label wording matches the Home card for the same product and locale;
  and assert status, capability state, and link kind are conveyed by text, not color alone.
- [X] T047 [P] [US4] Add `src/pages/product/ui/sections/ProductLinks.test.tsx` cases for independent
  source/demo enablement and omission when `href === null`, unapproved, unverified, or unpublished.

### Implementation for User Story 4

- [X] T048 [US4] Implement production link-gate rows in
  `src/pages/product/ui/sections/ProductLinks.tsx`; render only `status: 'link'` rows and omit the
  region when no row qualifies, with no disabled control or placeholder destination.
- [X] T049 [US4] Ensure every English and Spanish entry passes its URL-derived locale and metadata
  into `App`/`LocaleProvider`; the language selector is the paired URL link; no entry or stored
  preference resets or overrides the URL locale.
- [X] T050 [US4] Make the production page status label resolve from the same owner-approved record
  and wording used by the Home card for that product and locale; render no status when unapproved.

**Checkpoint**: Both languages behave honestly and consistently across navigation.

---

## Phase 7: User Story 5 - Discover and share each page accurately (Priority: P3)

**Goal**: Each English and Spanish URL has unique per-URL metadata, stays `noindex` while
unpublished, and emits self-canonical plus reciprocal `hreflang` only once the base URL is approved.

**Independent Test**: Inspect title, description, robots, language attribute, canonical, and
`hreflang` for both product URL pairs before and after following the language link.

### Tests for User Story 5

- [X] T051 [P] [US5] Extend `src/test/document.test.ts` for approved-fixture unique per-URL
  title/description for English and Spanish product URLs, `noindex` while pending/unpublished with
  no fabricated description, title/description/lang matching the URL, and `og:*`/share metadata per
  URL without stale or duplicate tags.
- [X] T052 [P] [US5] Add assertions that no canonical or `hreflang` is emitted without an approved
  base URL, and that with an approved base URL each English/Spanish URL emits one self-canonical and
  reciprocal `hreflang` links for `en`, `es`, and `x-default` (English) with no duplicate or stale
  head tags.

### Implementation for User Story 5

- [X] T053 [US5] Populate approved per-URL metadata records in `src/shared/config/site.ts` for the
  pairs created by T019, so each approved URL uniquely identifies the product and Walfolio while
  shipped records remain pending/`noindex` until owner copy is approved. Do not duplicate the
  URL-pair registry or canonical/`hreflang` logic owned by T019. Add approved metadata keys to
  `en.ts`/`es.ts` only with owner-approved copy; tests use approved fixtures.
- [X] T054 [US5] Ensure `src/app/App.tsx` applies metadata per resolved product URL without leaving
  stale title, description, `og:*`, canonical, `hreflang`, robots, or language attributes from the
  other locale.

**Checkpoint**: Metadata is accurate and indexability fails closed.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Documentation, isolation guarantees, and real validation evidence across stories.

- [X] T055 [P] Add a post-build check that runs after `npm run build` (for example
  `npm run build && node scripts/check-dist.mjs`, or a dedicated verification command documented
  without changing the canonical gate contract) asserting `dist/` contains the published English and
  Spanish documents with prerendered locale content and contains no preview documents or
  preview-named assets; fail clearly if `dist/` is absent rather than silently skipping.
- [X] T056 [P] Extend `src/preview/preview-isolation.contract.test.ts` for production imports of
  `@/preview`, preview assets, review overrides, test fixtures, and both English and `/es/` preview
  documents, plus preview models carrying no approval state and preview assets guarded by
  `import.meta.env.DEV`.
- [X] T057 [P] Update `src/shared/i18n/messages.test.ts` and
  `src/shared/i18n/translation-inventory.test.ts` so every new key exists in both locales with no
  orphaned entries, and assert no public WCAG conformance claim string is shipped.
- [X] T058 [P] Confirm `docs/design/implementation-decisions.md` records OI-16 as resolved
  (owner-approved composition, 2026-12-03) and the `Proposed` gallery/composition note; record the
  jsdom overflow limitation; do not mark the composition as a Verified reference and do not change
  tokens.
- [X] T059 Run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, and
  `npm run build`; then run the T055 post-build output check; report real pass/fail and treat an
  unavailable script as unavailable.
- [ ] T060 Capture manual browser evidence per `quickstart.md`: English and `/es/` preview journeys,
  browser Back/Forward across all four preview detail URLs, production English/Spanish routes,
  unknown routes, language links preserving fragments, gallery/lightbox keyboard and boundaries,
  canonical/`hreflang` once a test base URL is supplied, and widths 375/768/1024/1280/1440 plus 200%
  zoom; record any width or artifact that could not be checked.
- [X] T061 Verify the production build contains prerendered English and Spanish HTML with the correct
  `lang`, title, description, canonical/`hreflang` (when approved), and visible locale content; no
  preview banner, preview asset, placeholder, or provisional copy appears; unpublished products
  remain `noindex` and unlinked from the production Home Page.
- [x] T062 Governance gate (completed 2026-12-03): Constitution Principle X, DEF-01, DEF-04, and
  DEF-16 amended for bilingual `/es/` URLs and build-time prerendering; D-017 records the decision
  and supersedes D-016. C-08/OQ-007 is closed; no further action remains.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; T001 must precede implementation review of T019/T029/T030.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user stories.
- **US1 (Phase 3)**: Depends on Foundational (shared renderer, gallery slice, T019 locale adapter).
- **US2 (Phase 4)**: Depends on Foundational (resolver, T012 renderer).
- **US3 (Phase 5)**: Depends on Foundational gallery components; independent of US1/US2 content.
- **US4 (Phase 6)**: Depends on Foundational (`pageView`, T019); T049 may integrate US1 previews.
- **US5 (Phase 7)**: Depends on Foundational resolver, URL-pair metadata, and prerendering. T062 is
  complete (D-017 and the Principle X amendment); metadata emits self-canonical and reciprocal
  `hreflang` once the base URL exists.
- **Polish (Phase 8)**: Depends on all selected stories.

### User Story Dependencies

- **US1 (P1)**: No dependency on US2–US5. Uses the shared gallery slice from Foundational.
- **US2 (P1)**: No dependency on US1; preview navigation assertions run against US1 documents once
  available.
- **US3 (P2)**: No dependency on US1/US2 content; gallery section is shared by both resolvers.
- **US4 (P2)**: Link/status gating is independent; URL-derived locale integration touches the
  entries and `App`, and therefore follows T019/T049.
- **US5 (P3)**: Metadata independent of gallery; must add self-canonical and reciprocal `hreflang`
  per URL pair once the base URL exists, and must not add placeholder domains or query-based locale.

### Within Each User Story

- Tests before implementation; confirm they fail first. The foundational gallery tests are pulled
  forward per the test-order requirement above.
- Model/presenter changes before UI composition.
- Section composition before page integration.
- Story checkpoint validated before moving to the next priority.

### Parallel Opportunities

- Setup: T002, T003, T004, T005 in parallel after T001 starts.
- Foundational: T007–T009 and T013–T017 are parallel file-level tasks; T010–T012 and T018–T021
  follow their dependencies.
- US1: T022–T024 tests parallel; T029/T030 entries parallel; T025 → T026 → T028.
- US3: T037–T041 tests parallel.
- US4: T045–T047 tests parallel.
- US5: T051/T052 tests parallel.

---

## Parallel Example: User Story 1

```bash
# Tests (different files)
Task: "Add preview completeness tests in src/preview/PreviewProductPage.test.tsx"
Task: "Extend preview routing contract in src/test/routing.contract.test.ts"
Task: "Add preview axe checks in src/test/accessibility.test.tsx"

# Entries (different files)
Task: "Create src/preview/entries/product-walday.tsx"
Task: "Create src/preview/entries/product-walplay.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "Add ProductGallery presence tests in src/features/product-gallery/ui/ProductGallery.test.tsx"
Task: "Add ImageLightbox behaviour tests in src/features/product-gallery/ui/ImageLightbox.test.tsx"
Task: "Add failed-image/reduced-motion tests in src/features/product-gallery/model/gallery.test.ts"
Task: "Add responsive structural contracts in src/test/responsive.contract.test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001–T005).
2. Complete Phase 2: Foundational (T006–T021) — blocks all stories.
3. Complete Phase 3: User Story 1 (T022–T031).
4. **STOP and VALIDATE**: complete Development Review Mode review at desktop/tablet/mobile.
5. The page composition can be approved before owner content and assets exist.

### Incremental Delivery

1. Setup + Foundational → shared foundation ready.
2. US1 → review surface → approve composition (MVP).
3. US2 → connected navigation in production and preview.
4. US3 → gallery/lightbox accessibility hardening.
5. US4 → honest content, links, and URL-derived locale.
6. US5 → per-URL metadata, canonical/`hreflang`, and fail-closed indexability.
7. Polish → isolation checks, docs, real evidence, full quality gates.

### Parallel Team Strategy

1. Team completes Setup + Foundational together.
2. Then: Developer A = US1, Developer B = US2, Developer C = US3; US4/US5 after their Foundational
   dependencies, or split US4 (links) and US5 (metadata) by file.

---

## Notes

- [P] tasks touch different files and have no incomplete dependency.
- [Story] labels map tasks to `spec.md` user stories for traceability.
- Tests are required by spec §4.14; keep the existing console/unhandled-rejection guard and 80%
  global threshold unchanged.
- No new dependency, token, router, i18n library, SSG framework, backend, CMS, analytics, or
  deployment workflow is introduced. Prerendering uses `react-dom/server` from the existing stack.
- Publication/content gates (owner copy, screenshots, links, status, base URL, share metadata) block
  release, not construction; production fails closed in the meantime. OI-16 is resolved (approved
  Proposed composition), and ADR 0004 is the remaining architecture review step.
- Static MPA direct entry and reload are verified structurally through document/entry mapping (T023)
  and manually in a real browser (T060); jsdom cannot perform a true browser reload or Back/Forward
  navigations.
- The owner decided on 2026-12-03 (D-017, superseding D-016) that English uses root paths and
  Spanish uses `/es/`, with self-canonical, reciprocal `hreflang`, and no auto-redirect. T062 is
  complete; no conformance claim is made.
- Provisional Spanish preview copy and new structural Spanish labels are authorized as clearly
  marked review-only content; they do not approve final Spanish copy or release parity.
