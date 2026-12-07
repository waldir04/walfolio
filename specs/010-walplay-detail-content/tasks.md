---

description: "Task list for Walplay detail content, seven-screenshot gallery, and updated lightbox"
---

# Tasks: Walplay Product Detail — Approved Content, Seven-Screenshot Gallery, and Updated Lightbox

**Input**: Design documents from `/specs/010-walplay-detail-content/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Required. The constitution (Principle VIII, non-negotiable) and FR-075/FR-077 mandate Vitest/RTL coverage with zero warnings and no weakened existing tests. Test tasks are included per story.

**Organization**: Tasks are grouped by user story so each story is independently implementable and testable. All work is a delta over Specs 003, 007, 008, and 009; Walday MUST keep working.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on incomplete tasks)
- **[Story]**: US1–US7 (maps to spec.md user stories)
- Exact file paths are included in every task

## Path Conventions

Single static Vite/React application at the repository root. Source under `src/`, tests colocated plus `src/test/`, assets under `public/`, spec artifacts under `specs/010-walplay-detail-content/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish the grounding audit required before any implementation.

- [X] T001 Create `specs/010-walplay-detail-content/audit.md` documenting the current Walplay page, pending records, absent Spanish `walplay.*` keys, the `CapabilityState` gap, the conditional ecosystem region, the missing lightbox scroll/zoom, the 14 measured PNGs, and the v1.0 content-document reconciliation. Record Walplay stack/architecture verification as **pending** (no Walplay app source in this repo) per FR-001, FR-002, FR-047, FR-059.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Additive model/type plumbing that every user story depends on. **No user story work may begin until this phase completes.**

- [X] T002 Extend `CapabilityState` in `src/pages/product/model/content.ts` to `'implemented' | 'in-progress' | 'disabled' | 'planned' | 'exploration'` (retain `'in-progress'`) and add `export type LightboxPresentation = 'fit' | 'width-scroll-zoom'`. *(State union superseded by T043: exactly `implemented | planned | exploration`.)*
- [X] T003 Add required fields to `ProductDetailContent` in `src/pages/product/model/content.ts`: `processIntro: LocalizedCopy | null`, `ecosystem: LocalizedCopy | null`, `galleryPresentation: LightboxPresentation`. Set both Walday and Walplay records to `processIntro: null`, `ecosystem: null`, `galleryPresentation: 'fit'` so Phase 2 compiles; T012 replaces Walplay's values (depends on T002).
- [X] T004 Update `src/pages/product/model/presenters.ts`: presenter group order MUST be `implemented → disabled → in-progress → planned → exploration` *(superseded by T043: `implemented → planned → exploration`)*; add `toProcessIntro` and `toEcosystemText` copy resolvers, expose `gallery.presentation` from `content.galleryPresentation`, and expose `processIntro`, `ecosystem`, and presentation from the resolved content (depends on T002, T003).
- [X] T005 Update `src/pages/product/model/pageView.ts`: add `ProductPageView.processIntro: string | null` and `ProductPageView.ecosystem: string | null`, plus `GalleryView.presentation: LightboxPresentation`; wire `resolveProductionPageView` from `content.processIntro`, `content.ecosystem`, and `content.galleryPresentation` (depends on T003, T004).
- [X] T006 Update `src/preview/model/previewProductPage.ts` (and its content inputs if typed there) to supply the new required fields with `processIntro: null`, `ecosystem: null`, and `presentation: 'fit'`; preview behaviour otherwise unchanged.
- [X] T007 [P] Add zoom model `src/features/product-gallery/model/zoom.ts` with `type ZoomLevel = 1 | 2 | 3`, `ZOOM_LEVELS = [1,2,3] as const`, and `nextZoom(level: ZoomLevel): ZoomLevel` clamped at `3` (`nextZoom(3) === 3`).
- [X] T008 [P] Update `src/test/fixtures/products.ts` (and `src/test/fixtures/productRefinement.ts` if typed) to include the three new required fields; add `presentation: 'fit'` to gallery test literals in `src/features/product-gallery/model/gallery.test.ts`.
- [X] T009 [P] Confirm `src/features/product-gallery/model/gallery.ts` needs no behaviour change: `presentation` is consumed by `ProductGallery`/`ImageLightbox`, while `galleryShape`, `galleryComposition`, and `galleryImages` keep the seven-image order and asymmetric composition. Add only type imports if required; do not branch on product id.

**Checkpoint**: Types compile; Walday still resolves with `'fit'`; foundation ready for story work.

---

## Phase 3: User Story 1 — Read the approved Walplay story in English (Priority: P1) 🎯 MVP

**Goal**: Render the approved English Walplay editorial content across the ten content sections inside the eight existing page regions.

**Independent Test**: Open `/products/walplay` and confirm every approved section is present in the established order with no pending/placeholder copy.

### Tests for User Story 1

- [X] T010 [P] [US1] Create `src/test/walplay-content.contract.test.tsx` asserting: the ten content sections render inside the eight regions in order; the “Meet Walplay” framing and subtitle “Your personal companion for discovering what to watch.” appear; The Challenge and Who It's For render inside the introduction; the process introduction precedes the four stages; the ecosystem copy renders; no “pending owner approval” placeholder appears.

### Implementation for User Story 1

- [X] T011 [US1] Add the approved English editorial leaves to `src/shared/i18n/en.ts` under `walplay.*`: introduction/subtitle, The Challenge, Who It's For, Overview, process introduction, and the four stage titles/descriptions (Discovery & Planning; Design & Architecture; Development; Testing & Refinement), and Explore Wal Ecosystem copy. Copy is verbatim from `docs/content/walplay-content-en-v1.md`; do not rewrite.
- [X] T012 [US1] Populate `walplayContent` in `src/pages/product/model/content.ts`: `editorialDescription`, `problem`, `audience`, `overview`, `processIntro`, `process` (four ordered stages), `ecosystem`, `galleryPresentation: 'width-scroll-zoom'`, and `approval`; add matching `EvidenceRecord` entries to `productEvidence`.
- [X] T013 [US1] Add an optional `intro: string | null` prop to `src/pages/product/ui/sections/ProductProcess.tsx` and render it before the ordered stages; wire `view.processIntro` from `src/pages/product/ui/ProductPage.tsx` (Walday passes `null`, so its output is unchanged).
- [X] T014 [US1] Render the ecosystem copy in `src/pages/product/ui/sections/ProductSiblingNav.tsx`: add an `ecosystem: string` prop, make `link` optional (`LinkView | null`), render the localized copy alongside the optional link, and update `src/pages/product/ui/ProductPage.tsx` so the `sibling` region renders when `view.ecosystem !== null || view.sibling !== null`, passing both `ecosystem` and the optional link; do not add a Walday detail link.

**Checkpoint**: English Walplay page renders the full approved story; Walday unchanged.

---

## Phase 4: User Story 2 — Read the same page in Spanish with full parity (Priority: P1)

**Goal**: Supply faithful Spanish copy for every US1 editorial leaf with no visible English fallback.

**Independent Test**: Open `/es/products/walplay` and compare section by section against English; no missing or extra section, claim, or label.

### Tests for User Story 2

- [X] T015 [P] [US2] Create `src/test/walplay-spanish.contract.test.ts` asserting full parity of every US1 Walplay leaf and that no visible Walplay-page string resolves through English fallback (proper nouns and the repository URL stay untranslated).

### Implementation for User Story 2

- [X] T016 [US2] Add the approved Spanish translations of all US1 editorial leaves to `src/shared/i18n/es.ts` from `docs/content/walplay-content-es-v1.md`; register every new leaf in `approvedSpanishStructuralKeys` in `src/shared/i18n/es.ts`.
- [X] T017 [US2] Update the fallback inventory inline snapshot in `src/shared/i18n/translation-inventory.test.ts` to remove the newly authored Walplay Spanish leaves deliberately.

**Checkpoint**: Spanish Walplay editorial content matches English scope with zero fallback strings.

---

## Phase 5: User Story 3 — Explore the seven locale-matched screenshots (Priority: P1)

**Goal**: Render one unified seven-screenshot gallery per locale with correct sources, order, roles, dimensions, captions, and alt text.

**Independent Test**: In each locale, all seven images resolve from the correct directory in order; each opens in the lightbox with matching-locale source, alt, caption, and position.

### Tests for User Story 3

- [X] T018 [P] [US3] Create `src/test/walplay-gallery.contract.test.tsx` and `src/test/walplay-assets.test.ts`: EN renders 7 EN sources and ES renders 7 ES sources in the exact order `home, browse, search, saved, settings, details, details_trailer`; `home` is primary/eager and the other six secondary/lazy; each item has locale-correct src, measured size, aspect ratio, caption, alt; all 14 PNG headers match; a missing file fails naming the exact `public/projects/walplay/<locale>/<file>.png` path with no cross-locale fallback.

### Implementation for User Story 3

- [X] T019 [US3] Add the seven `ScreenshotItem` records to `walplayContent.screenshots` in `src/pages/product/model/content.ts` with `id`, `role`, `src` (English path for the publication gate), `srcByLocale.en`/`srcByLocale.es` (`/projects/walplay/en/`, `/projects/walplay/es/`), `sizeByLocale` with explicit `width`, `height`, and `aspectRatio`, plus required default `width`/`height`/`aspectRatio`, `altKey`, `captionKey`, `loading`, non-empty `rights`, `personalDataRedacted: true`, and approved `approval`. Measured sizes: `home` 1425×1892; `browse` EN 1425×5887 / ES 1425×5935; `search` 1425×2357; `saved` 1425×1351; `settings` 1440×900; `details` EN 1425×5610 / ES 1425×5582; `details_trailer` 1440×900. `home` primary/eager; the rest `secondary`/lazy. Incomplete records are silently dropped by `resolveRenderableScreenshot`, so every field is mandatory.
- [X] T020 [US3] Add localized gallery `walplay.gallery.<name>.caption` and `.alt` leaves (EN and ES) to `src/shared/i18n/en.ts` and `src/shared/i18n/es.ts`, register the Spanish leaves, and update the fallback inventory snapshot; alt text describes the actual interface. Do not generate, crop, or replace images.
- [X] T021 [US3] Verify/align the gallery composition and locale resolution in `src/pages/product/ui/sections/ProductGallerySection.tsx` and `src/features/product-gallery/ui/ProductGallery.tsx` so the seven items use the existing asymmetric composition and resolve only the active locale.

**Checkpoint**: Both locales show seven correct screenshots in order with no fallback or layout distortion.

---

## Phase 6: User Story 4 — Inspect long screenshots in the updated lightbox (Priority: P1)

**Goal**: Add the opt-in `width-scroll-zoom` lightbox for Walplay while preserving Walday's `fit` mode.

**Independent Test**: Open long `browse.png`/`details.png` at 375/768/1024/1280/1440: width-fit, internal vertical scroll, 100→200→300% zoom, two-axis scroll, disabled zoom at 300%, return-to-fit, per-image reset, scroll lock/restore, keyboard operation; `settings.png`/`details_trailer.png` display fully when they fit; Walday unchanged.

### Tests for User Story 4

- [X] T022 [P] [US4] Extend `src/features/product-gallery/ui/ImageLightbox.test.tsx`, `src/features/product-gallery/ui/ProductGallery.test.tsx`, and `src/features/product-gallery/model/zoom.test.ts` (new) with: `width-scroll-zoom` structure; `nextZoom` unit assertions including `nextZoom(3) === 3`; zoom cycle (100/200/300, disabled at 300); return-to-fit; per-image reset; focusable scroll region; keyboard scroll keys; background scroll lock/restore (stub `window.scrollY`/`window.scrollTo`); focus return; `settings.png`/`details_trailer.png` complete display when they fit; an in-memory locale change while the viewer is open (source, alt, caption, controls update; index clamps only when the new set is shorter); and Walday `'fit'` regression with no zoom controls.

### Implementation for User Story 4

- [X] T023 [US4] Implement the `width-scroll-zoom` mode in `src/features/product-gallery/ui/ImageLightbox.tsx`: initial width-fit (`width:100%`, height auto, aspect preserved), focusable `overflow-auto` image region, vertical scroll for long images, 100/200/300% zoom with two-axis scroll, enlarge disabled at 300%, return-to-fit, zoom reset on image change; keep `'fit'` behaviour byte-for-byte for Walday.
- [X] T024 [US4] Add localized lightbox control labels and the scroll-region accessible name (enlarge, return-to-fit, scroll region) to `src/features/product-gallery/ui/labels.ts` and to `src/shared/i18n/en.ts` + `src/shared/i18n/es.ts`; register Spanish leaves and update the fallback inventory snapshot.
- [X] T025 [US4] Pass `presentation` from `src/features/product-gallery/ui/ProductGallery.tsx` to `ImageLightbox` (data-driven, never branching on product id) and ensure Left/Right navigate images while Up/Down, Page Up/Page Down, Home, End scroll the focused region; preserve scroll lock/focus return in `src/features/product-gallery/model/useImageDialog.ts`.

**Checkpoint**: Walplay long screenshots are legible and zoomable; Walday lightbox unchanged.

---

## Phase 7: User Story 5 — Understand feature status honestly (Priority: P2)

**Goal**: Render the four ordered capability groups with exact counts and honest qualifiers.

**Independent Test**: Features & Capabilities shows exactly 9 implemented, 3 disabled-by-default, 2 planned, 1 future-exploration in order; no in-progress; disabled/planned/exploration items never read as available. *(Superseded by Revision 1.1 / T043: 12 implemented, 2 planned, 1 exploration and three public statuses.)*

### Tests for User Story 5

- [X] T026 [P] [US5] Extend `src/pages/product/ui/sections/ProductFeatures.test.tsx` (and the content contract) asserting the four ordered groups, exact 9/3/2/1 membership, zero `'in-progress'` records, the disabled qualifiers (region/provider dependence; promotional previews not in-app playback; provider-popularity not personalized), and that non-implemented items are not presented as available. *(Superseded by T046: three groups, 12/2/1.)*

### Implementation for User Story 5

- [X] T027 [US5] Add exactly 15 capability records to `walplayContent.capabilities` in `src/pages/product/model/content.ts`: 9 `implemented` (Movie and TV Show Discovery; Category Browsing; Unified Search; Detailed Title Information; Guest Personal Collections; Responsive Experience; Bilingual Experience; Accessibility Foundations; Provider Attribution), 3 `disabled` (Streaming Availability; Promotional Trailers; Discovery Recommendations), 2 `planned` (User Accounts and Authentication; User Preferences), 1 `exploration` (Live TV); each with verbatim approved title/description keys, approved `approval`, resolvable `evidenceId`, and evidence records. *(State grouping superseded by T043.)*
- [X] T028 [US5] Add the capability titles/descriptions and the two new state labels (`Implemented in code but disabled by default`, `Future Exploration`) to `src/shared/i18n/en.ts` + `src/shared/i18n/es.ts`; add the new state keys to `structuralLabelRecords` in `src/pages/product/model/content.ts`; register Spanish leaves and update the fallback inventory snapshot. *(Superseded by T043: disabled label removed.)*

**Checkpoint**: Feature status is honest and unambiguous in both locales.

---

## Phase 8: User Story 6 — Trust the technical description and architecture (Priority: P2)

**Goal**: Render the approved technical narrative and the five-component/four-relationship diagram with an equivalent text alternative.

**Independent Test**: Technical Implementation shows the approved frontend/backend stack, persistence, and boundaries; the diagram shows exactly five components and four approved flows with no forbidden implication.

### Tests for User Story 6

- [X] T029 [P] [US6] Create `src/test/walplay-architecture.contract.test.tsx` asserting: exactly 5 nodes (`frontend`, `storage`, `express`, `tmdb`, `youtube`); exactly 4 relationships; `frontend ↔ storage`, `frontend ↔ express`, `express ↔ tmdb` reciprocal and `frontend → youtube` forward; text alternative lists all nodes and both directions where reciprocal; structural absence of database/auth/sessions/server-side collections/cloud sync/credentialed frontend TMDB access/in-app playback/Live TV; the technical stack narrative matches FR-045–FR-052.

### Implementation for User Story 6

- [X] T030 [US6] Add the three technical records (Frontend, Backend, Architecture) and the five-node/four-edge `architectureDiagram` to `walplayContent` in `src/pages/product/model/content.ts` using the existing `bidirectional` edge flag, approved `approval`, and resolvable evidence records; do not substitute Walfolio's Vite 8 / `@types/node` 24 for Walplay's approved editorial versions.
- [X] T031 [US6] Add the technical narrative and architecture node/edge labels + descriptions (EN and ES) to `src/shared/i18n/en.ts` + `src/shared/i18n/es.ts`; register Spanish leaves and update the fallback inventory snapshot; verify `src/pages/product/ui/sections/ArchitectureDiagram.tsx` emits the text alternative for the new nodes/edges (no new renderer or dependency).

**Checkpoint**: Technical content and diagram are accurate, accessible, and free of forbidden implications.

---

## Phase 9: User Story 7 — Navigate project links and the ecosystem honestly (Priority: P2)

**Goal**: Render the approved Source link only, omit Live Demo, keep the ecosystem copy without a Walday link, and preserve the unpublished/`noindex` posture.

**Independent Test**: Project Links shows only the safe `https://github.com/waldir04/walplay` Source link; no demo placeholder; ecosystem copy renders without a Walday detail link; page stays unpublished and `noindex`.

### Tests for User Story 7

- [X] T032 [P] [US7] Create `src/test/walplay-links-publication.contract.test.ts` asserting: one Source link with the approved URL and safe external/new-context behaviour; no Live Demo link or placeholder; no Walday detail link while Walday is unpublished; ecosystem copy present without a sibling link; Walplay remains unpublished/`noindex` with no canonical or `hreflang`; no catalog/status/metadata change.

### Implementation for User Story 7

- [X] T033 [US7] Add `walplay-link-source` (`source`, `https://github.com/waldir04/walplay`, `lastVerified: 2026-12-07`, approved) and the pending/null `walplay-link-demo` (`demo`, `null`, pending) to `walplayContent.links` in `src/pages/product/model/content.ts`; ensure `src/pages/product/ui/sections/ProductLinks.tsx` renders only the approved Source row and no demo.
- [X] T034 [US7] Verify and document in `src/pages/product/model/publication.ts` usage that no publication change is made: `derivePublication` stays `false`, catalog/status/summary/metadata unchanged, Live Demo row omitted; do not edit `src/entities/product/model/catalog.ts` publication state.

**Checkpoint**: Links and ecosystem are honest; publication posture unchanged.

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Full validation, evidence, and final honesty audit.

- [X] T035 Run the canonical `package.json` gates from the repository root and fix all failures: `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build` — zero warnings, no unexpected console output, no unhandled rejections.
- [ ] T036 Manually validate both locales per the matrix in `specs/010-walplay-detail-content/quickstart.md` at 375×667, 768×900, 1024×900, 1280×900, and 1440×900: gallery order, lightbox width-fit/scroll/zoom, two-axis scroll, return-to-fit, per-image reset, position indicator, keyboard/focus, scroll lock/restore, and short-image full display; record unchecked widths as not checked in `specs/010-walplay-detail-content/audit.md`.
- [X] T037 [P] Extend `src/test/accessibility.test.tsx` with production Walplay `runAxe` checks for both locales, including the open lightbox, using `src/test/axe.ts`; then manually verify reduced motion, 200% text zoom, focus containment/return, and keyboard scrolling of the focused image region. Automated checks do not replace the manual pass.
- [X] T038 Update `specs/010-walplay-detail-content/audit.md` with implementation outcome, real gate/test results, and remaining pending items (Walplay stack verification, provider/legal review, manual accessibility sign-off, deployment); confirm `docs/content/walplay-content-{en,es}-v1.md` are unmodified and no publication/metadata change occurred.
- [X] T039 Extend `src/test/responsive.contract.test.tsx` with the production Walplay view (production content and evidence, not fixtures) at 375, 768, 1024, 1280, and 1440 px: seven images render, declared width/height/aspect ratio on every image, `home` eager and the other six lazy, gallery composition remains the existing asymmetric one, and the lightbox opens in `width-scroll-zoom` mode. Do not assert `srcset`/`sizes` unless the records define them.
- [X] T040 Extend `src/test/prerender.contract.test.ts` with locale-correct Walplay output: English renders English editorial copy and `/projects/walplay/en/` sources, Spanish renders Spanish copy and `/projects/walplay/es/` sources, seven gallery images per locale, no pending placeholder, no canonical or `hreflang`, and no Walday detail link.
- [ ] T041 Capture real browser screenshots/recordings per `quickstart.md` §6 (both locales, seven-image gallery, width-fit/scroll/200%/300%/return-to-fit states, short images, keyboard focus/scroll restoration, five-component diagram) and reference their location in `specs/010-walplay-detail-content/audit.md`; record any unvalidated width or interaction explicitly.

---

## Phase 11: Refinement — Masonry Gallery and Public Feature-Status Clarification (Revision 1.1)

**Purpose**: Apply the approved gallery refinement and correct the public feature-status model without changing the lightbox, Walday's gallery, or the content documents.

**Independent Test**: Walplay's six supporting screenshots render in responsive Masonry with natural ratios and preserved order; exactly Implemented, Planned, and Future Exploration appear; Streaming Availability, Promotional Trailers, and Recommendations are Implemented; Walday's grid is unchanged.

- [X] T042 [US5] Update `spec.md`, `plan.md`, `research.md`, `data-model.md`, `contracts/walplay-content.md`, `contracts/gallery-lightbox.md`, `contracts/publication-links-ecosystem.md`, and `quickstart.md` for Revision 1.1: AM-25 Masonry, AM-26 three public statuses, FR-082–FR-085, revised counts/criteria, Walday scope restriction, release-readiness rule, and preserved requirement IDs/history.
- [X] T043 [US5] Simplify `CapabilityState` to `implemented | planned | exploration` in `src/pages/product/model/content.ts`; remove the `disabled` and `in-progress` labels/allowlist/structural records and preview placeholders; reclassify streaming availability, promotional trailers, and recommendations as `implemented`; order the 12 implemented capabilities by the approved content document.
- [X] T044 [US3] Add `GallerySecondaryLayout` and `gallerySecondaryLayout(view)` (four or more supporting images → `masonry`, otherwise `grid`) to `src/features/product-gallery/model/gallery.ts`; export them from the feature slice.
- [X] T045 [US3] Update `src/features/product-gallery/ui/ProductGallery.tsx` to render the six Walplay supporting screenshots with CSS-column Masonry (`columns-1 sm:columns-2 lg:columns-3`, `break-inside-avoid`, existing spacing tokens, declared dimensions) while Walday's three keep the existing grid; do not change the lightbox.
- [X] T046 [US3] [US5] Update `gallery.test.ts`, `ProductGallery.test.tsx`, `ProductFeatures.test.tsx`, `walplay-gallery.contract.test.tsx`, and `responsive.contract.test.tsx` for Masonry structure and the three-status/12-2-1 model; assert the three flag-controlled features are Implemented and no disabled public label appears.
- [X] T047 Run the canonical gates from the repository root and fix all failures: `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build`.
- [X] T048 Update `specs/010-walplay-detail-content/audit.md` with the Revision 1.1 outcome, Walday whitespace assessment, release-readiness tracking, real gate results, unchanged content documents, and the exact proposed content-document wording change.
- [X] T049 Validate the Masonry composition and statuses in a real browser at 375×667, 768×900, 1024×900, 1280×900, and 1440×900 in both locales (whitespace, overflow, overlap, order, captions, column adaptation), and record unchecked widths as not checked in `audit.md`.
- [X] T050 Capture real browser screenshots/recordings of the Masonry gallery (desktop/tablet/mobile, both locales) and the three public status groups; reference their location in `audit.md` and record any unvalidated width or interaction explicitly.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: T001 first; no code dependency.
- **Foundational (Phase 2)**: Depends on T001 — **BLOCKS all user stories**. T002 → T003 → T004 → T005; T006 follows T005; T007/T008/T009 are parallel to each other but after the type shape (T002/T003) settles.
- **User Stories (Phases 3–9)**: All depend on Phase 2. Within `src/pages/product/model/content.ts`, `src/shared/i18n/en.ts`, and `src/shared/i18n/es.ts`, edits are sequential across stories (same files); tests in each story are independent files and can be written first.
- **Polish (Phase 10)**: Depends on all delivered stories. T039 and T040 may start once their data exists; T041 requires the final implementation.
- **Refinement (Phase 11)**: Depends on the delivered feature. T042 first; T043/T044 can run in parallel; T045 follows T044; T046 follows T043/T045; T047–T050 follow the implementation.

### User Story Dependencies

- **US1 (P1)**: After Phase 2; no story dependency.
- **US2 (P1)**: Depends on US1 editorial keys (translates them).
- **US3 (P1)**: After Phase 2; gallery model helpers from T009. Independent of US1/US2 content (uses its own caption/alt keys).
- **US4 (P1)**: After Phase 2 and T007; relies on US3's gallery records to exercise long images but the lightbox mode is independently testable with fixtures.
- **US5 (P2)**: After Phase 2; uses the three public statuses from T002/T004 and the Revision 1.1 clarification in T043.
- **US6 (P2)**: After Phase 2; uses the existing diagram renderer.
- **US7 (P2)**: After Phase 2; ecosystem rendering delivered in T014 (US1); adds links + publication verification.

### Within Each User Story

- Tests first (they MUST fail before implementation), then models/content, then UI wiring.
- `content.ts` edits are sequential per story because multiple stories share the file.

### Parallel Opportunities

- Foundational: T007, T008, T009 in parallel (distinct files).
- Per-story test task (`T010`, `T015`, `T018`, `T022`, `T026`, `T029`, `T032`) can start in parallel with that story's content edits (different files).
- Test files across stories (`walplay-content`, `walplay-spanish`, `walplay-gallery`, `walplay-assets`, `walplay-architecture`, `walplay-links-publication`) are distinct and parallelizable once their referenced data exists.
- Polish: `T039` and `T040` are distinct files and parallelizable after all content/UI changes; `T041` runs after both.

---

## Parallel Example: Foundational

```bash
# After T002–T005 settle the type shape, run in parallel:
Task: "Add zoom model in src/features/product-gallery/model/zoom.ts"
Task: "Update fixtures and gallery test literals in src/test/fixtures/products.ts"
Task: "Carry presentation through src/features/product-gallery/model/gallery.ts"
```

## Parallel Example: User Story 3

```bash
# Write the gallery tests while authoring the screenshot records:
Task: "Create src/test/walplay-gallery.contract.test.tsx and src/test/walplay-assets.test.ts"
Task: "Add seven ScreenshotItem records in src/pages/product/model/content.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (audit) and Phase 2 (foundational types).
2. Complete Phase 3 (US1 English story).
3. **STOP and VALIDATE**: `/products/walplay` shows the approved English story with no placeholders; Walday unchanged.

### Incremental Delivery

1. Setup + Foundational → foundation ready.
2. US1 English → validate (MVP).
3. US2 Spanish parity → validate.
4. US3 gallery → US4 lightbox → validate visual evidence.
5. US5 status → US6 architecture → US7 links/ecosystem → validate each.
6. Polish → run all gates and capture real browser/accessibility evidence.

### Notes

- Do not modify `docs/content/walplay-content-{en,es}-v1.md`, the catalog publication state, metadata, routes, prerender targets, or `noindex`.
- Do not add dependencies, tokens, a second gallery, or a diagram/zoom library.
- `[P]` tasks touch different files; do not parallelize edits to the same catalogue or `content.ts`.
