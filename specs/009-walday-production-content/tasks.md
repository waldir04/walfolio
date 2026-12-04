---

description: "Task list for Walday Product Detail — Production Content Update"
---

# Tasks: Walday Product Detail — Production Content Update

**Input**: Design documents from `/specs/009-walday-production-content/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Required by FR-042 and SC-010. Test tasks are included per story and run against the
existing Vitest, React Testing Library, jsdom, axe, and native-`<dialog>` shim. Do not add a test
framework.

**Organization**: Tasks are grouped by user story. Every task follows `- [ ] TNNN [P?] [Story?]
Description with file path`.

## Path Conventions

Single static frontend at the repository root. Production code lives under `src/`, tests under
`src/test/` and colocated `*.test.ts(x)`, assets under `public/projects/walday/{en,es}/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Record the mandatory pre-change audit. No project initialization, dependency
installation, or scaffolding is required; the application already exists.

- [ ] T001 Create `specs/009-walday-production-content/audit.md` documenting the FR-001/FR-002 audit: current pending Walday records by id, fixed-view production entries, monolingual `ScreenshotItem.src`, gallery/lightbox gaps (no scroll lock, no index clamp), unrendered architecture diagram and cycle-to-flat-layer risk, the eight existing assets and their measured 1425 px width, partial Spanish catalogue, and the unchanged publication posture. Record that no Walday application source exists in this repository and that v1.1 is the owner-validated architecture reference; a discovered discrepancy is reported, not resolved by invention. List the minimal changes that map to Phases 2–8 and introduce no redesign.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Additive types, locale-aware resolution, bidirectional diagram plumbing, and
locale-reactive production entries. These changes block every user story.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T002 In `src/pages/product/model/content.ts`, add optional `srcByLocale?: Readonly<Partial<Record<Locale, string>>>` and `sizeByLocale?: Readonly<Partial<Record<Locale, { width: number; height: number; aspectRatio: string }>>>` to `ScreenshotItem`, add optional `bidirectional?: boolean` to `ArchitectureEdge`, and export `resolveScreenshotSrc(item, locale)` as `item.srcByLocale === undefined ? item.src : (item.srcByLocale[locale] ?? null)` and `resolveScreenshotSize(item, locale)` as `item.sizeByLocale?.[locale] ?? { width, height, aspectRatio }`. Keep existing `src`, `width`, `height`, and `aspectRatio` so preview, Walplay, fixtures, and the publication gate remain valid. A record that defines a locale map must never resolve the other locale's source or `src`. Import `Locale` from `@/shared/i18n/messages`. No `any` and no required-field breakage.
- [ ] T003 [P] In `src/pages/product/model/presenters.ts`, add `readonly bidirectional: boolean` to `ArchitectureEdgeView` and set it from `edge.bidirectional ?? false` in `toArchitectureDiagramView`. Keep `ArchitectureEdgeView.from`/`to` as node ids (as the preview view and `architectureLayout` already expect) and resolve display labels from the node map for the visible connector/text-alternative output; do not replace ids with labels in the stored edge. In the diagram `textAlternative`, describe each bidirectional relationship in both directions using resolved labels (for example "React SPA ↔ Local Storage: Reads and writes local data") while preserving existing non-bidirectional output. Update every hand-built `ArchitectureDiagramView` fixture/mapping for the required field: `src/pages/product/model/presenters.test.ts`, `src/preview/model/previewProductPage.ts` (default `false`, preview behavior unchanged), `src/pages/product/ui/sections/ArchitectureDiagram.test.tsx`.
- [ ] T004 [P] In `src/pages/product/model/architectureLayout.ts`, treat a `bidirectional` edge as one forward edge only: do not add reverse indegree, do not add a reverse edge, and do not create a cycle. Preserve the existing single-flat-layer fallback for genuinely cyclic or unresolved graphs.
- [ ] T005 In `src/pages/product/model/presenters.ts`, change `toGalleryView(content, messages, locale)` to resolve each screenshot's source and dimensions through `resolveScreenshotSrc`/`resolveScreenshotSize`, and make the renderability filter require a non-null locale-resolved source plus the existing approval, rights, redaction, alt, and dimension rules. When `srcByLocale` is present, require the exact active-locale entry and do not fall back to `src` or another locale; use `src` only for legacy records without a locale map. Implement this by mapping items to locale-resolved descriptors and then filtering, rather than widening the type guard with a source that may differ from `item.src`. Update the call site and test call sites in `src/pages/product/model/pageView.ts` and `src/pages/product/model/presenters.test.ts`.
- [ ] T006 [P] Switch production entries `src/entries/product-walday.tsx`, `src/entries/product-walday-es.tsx`, `src/entries/product-walplay.tsx`, and `src/entries/product-walplay-es.tsx` from a module-scope precomputed `view` to `<ProductPage productId="..." />` so the page resolves from `useLocale()`. Keep each entry's `initialLocale`, metadata, and language links unchanged; Walplay output must remain identical. Remove the now-unused `resolveMessages`/`resolveProductionPageView` imports and `messages`/`view` locals; keep `locale` for `initialLocale`.
- [ ] T007 [P] In `src/prerender/renderPage.tsx`, render product pages with `<ProductPage productId={pairId} />` instead of a precomputed `view`, so prerender resolves from the active `LocaleProvider` locale. Remove the now-unused `messages` parameter/local, `resolveMessages` import, and `resolveProductionPageView` import. Do not change prerender targets or metadata selection.

**Checkpoint**: `npm run typecheck` passes; existing tests pass with the additive fields; production page still renders the same pending state.

---

## Phase 3: User Story 1 — Read the approved Walday story in English (Priority: P1) 🎯 MVP

**Goal**: Render the complete approved English editorial narrative (introduction, challenge, audience, overview, capabilities, technical copy, process) in the existing section order with no pending copy. Gallery, architecture diagram, links, and sibling navigation are delivered by US3–US5.

**Independent Test**: Render the English Walday page and verify every approved section, exactly 8 implemented and 2 planned capabilities, four ordered process stages, and zero pending/placeholder strings.

### Tests for User Story 1

- [ ] T008 [US1] Create `src/test/walday-content.contract.test.tsx` with a production English `resolveProductionPageView({ locale: 'en', messages: resolveMessages('en'), productId: 'walday' })` assertion set: introduction/description, challenge, audience, overview, all capability titles and descriptions, technical section, four process stages in order, `derivePublication` false, and no "Content pending owner approval" or `[data-pending-content]`. Write it first; it must fail before T009–T013.

### Implementation for User Story 1

- [ ] T009 [US1] Add the approved English `walday.intro.*`, `walday.overview.*`, and `walday.capabilities.*` copy to `src/shared/i18n/en.ts`. Transcribe verbatim from `docs/content/walday-content-v1.md` v1.1 §1 "Meet Walday", §2 "The Challenge", §3 "Who It's For", §4 "Overview", and §6 "Features & Capabilities"; do not rewrite, shorten, or invent facts.
- [ ] T010 [US1] Add the approved English `walday.technical.*` and `walday.process.*` copy to `src/shared/i18n/en.ts` from v1.1 §7 "Technical Implementation" and §8 "Design and Development Process". Include frontend and backend technology lists, the architecture narrative (client-rendered React SPA, browser-local persistence, stateless Express API, Open-Meteo, frontend planning logic), and the four stage titles/bodies.
- [ ] T011 [US1] In `src/pages/product/model/content.ts`, replace the pending `editorialDescription`, `problem`, `audience`, and `overview` in `waldayContent` with approved `LocalizedCopy` keys pointing at the T009 copy, and set the content-level `approval` to approved with a v1.1 reference and no pending note.
- [ ] T012 [US1] In `src/pages/product/model/content.ts`, replace the single pending Walday capability with exactly ten approved records: implemented, in order — `walday-cap-task-management`, `walday-cap-commitment-management`, `walday-cap-daily-agenda`, `walday-cap-available-time`, `walday-cap-planning-suggestions`, `walday-cap-weather`, `walday-cap-preferences`, `walday-cap-bilingual`; planned, in order — `walday-cap-authentication` (email and Google sign-in direction) and `walday-cap-cloud-pwa` ("Cloud Synchronization and PWA Support"). Every record has a non-null `titleKey`, `descriptionKey`, `evidenceId`, and approved approval. Do not add `in-progress`. Planning Suggestions must read as deterministic and rule-based, not AI; local-first must not read as cloud sync; authentication must read as planned, not current.
- [ ] T013 [US1] In `src/pages/product/model/content.ts`, replace the pending Walday technical and process records: add `walday-tech-frontend` and `walday-tech-backend` stack records, `walday-tech-architecture` architecture record, and the four process records `walday-process-discovery`, `walday-process-design`, `walday-process-development`, `walday-process-testing` in the approved order (Discovery & Planning; Design & Architecture; Development; Testing & Refinement). Each has non-null keys, an `evidenceId`, and approved approval; no fabricated metrics, ceremonies, or methodology claims.
- [ ] T014 [US1] In `src/pages/product/model/content.ts`, populate `productEvidence` with approved `EvidenceRecord`s for every Walday capability, technical record, architecture record, and process stage. Each record must match its subject `evidenceId`, cite `docs/content/walday-content-v1.md` v1.1, use `verifiedOn: '2026-12-04'`, and carry a v1.1 approval reference. Leave Walplay evidence untouched.
- [ ] T015 [US1] Run `npm test -- walday-content` against `src/test/walday-content.contract.test.tsx` and fix omissions until T008 passes. Confirm the rendered English page in `src/pages/product/ui/ProductPage.tsx` has no `PendingContent` marker and no placeholder string for any approved section.

**Checkpoint**: The English Walday editorial story is the approved v1.1 content; gallery/diagram/links remain for US3–US5, and the page remains unpublished and `noindex`.

---

## Phase 4: User Story 2 — Read the same page in Spanish with full parity (Priority: P1)

**Goal**: Author faithful Spanish for every Walday-page string delivered by US1 plus shared page chrome, with no visible English fallback except approved proper nouns.

**Independent Test**: Resolve the Spanish Walday page and compare section by section with English; all US1 content, headings, capability states, process stages, and visible chrome are Spanish, with identical scope and counts.

### Tests for User Story 2

- [ ] T016 [US2] Create `src/test/walday-spanish-parity.contract.test.tsx` asserting that every English leaf introduced in T009/T010 (`walday.intro.*`, `walday.overview.*`, `walday.capabilities.*`, `walday.technical.*`, `walday.process.*`) and every shared chrome key authored in T018 resolves from the Spanish catalogue, except an explicit allowlist of proper nouns. Assert the Spanish page keeps the same section order, 8 + 2 capability counts, and four process stages as English. Write it first; it must fail before T017–T019.

### Implementation for User Story 2

- [ ] T017 [US2] Author the faithful Spanish translation of the T009/T010 content in `src/shared/i18n/es.ts` under `walday.intro.*`, `walday.overview.*`, `walday.capabilities.*`, `walday.technical.*`, and `walday.process.*`. Preserve meaning, tone, structure, and level of detail from v1.1; do not add or remove claims; keep Walday, Walfolio, React, Express, Open-Meteo, GitHub, Inter, and the repository URL untranslated.
- [ ] T018 [US2] Author Spanish for every shared key visible on the Walday page in `src/shared/i18n/es.ts`, covering at minimum: `header.brand`, `header.navLabel`, `header.nav.*`, `header.contactCta`, `header.menuLabel/menuOpen/menuClose`; `footer.heading/explore/connect`; `common.skipToContent`, `common.externalNewContext`, `common.languageSwitcher`, `common.activeLanguage`, `common.languages.*`, `common.present`; `product.backToEcosystem`, `product.overviewHeading`, `product.challengeHeading`, `product.audienceHeading`, `product.featuresHeading`, `product.technicalHeading`, `product.architectureNodesLabel`, `product.architectureEdgesLabel`, `product.architectureConnectionLabel`, `product.processHeading`, `product.processStepLabel`, `product.linksHeading`, `product.siblingHeading`, `product.siblingExplorePrefix`, `product.siblingLinkLabel`, `product.capabilityStates.*`, `product.technicalKinds.*`, `product.linkKinds.*`; `ecosystem.products.walday.name` and `meta.title` may equal the proper nouns. Proper nouns stay untranslated.
- [ ] T019 [US2] Add every new Spanish leaf to `approvedSpanishStructuralKeys` in `src/shared/i18n/es.ts` and update the inline fallback snapshot in `src/shared/i18n/translation-inventory.test.ts` deliberately. The whitelist name is historical: include editorial `walday.*` leaves because the inventory test requires every authored Spanish leaf to be listed. Do not remove unrelated fallback entries that remain pending, and do not add Spanish-only leaves absent from English.
- [ ] T020 [US2] Run `npm test -- walday-spanish-parity translation-inventory` against `src/test/walday-spanish-parity.contract.test.tsx` and `src/shared/i18n/translation-inventory.test.ts`, and fix until T016 passes with zero visible English fallback for the US1 scope.

**Checkpoint**: US1 content and shared chrome render in Spanish; later stories must add their own English/Spanish pairs.

---

## Phase 5: User Story 3 — Explore real, locale-matched product screenshots (Priority: P1)

**Goal**: One unified gallery resolves the active locale's four approved screenshots, with localized captions and alt text, a complete-image lightbox, scroll lock/restore, focus return, index clamping, and deterministic missing-asset failure.

**Independent Test**: In each locale, verify the four locale sources and order, captions/alt, open/navigate/close each screenshot, locale switch while open, scroll restoration, and that a missing locale file fails with its exact `public/...` path.

### Tests for User Story 3

- [ ] T021 [US3] Create `src/test/walday-assets.contract.test.ts` (add a file-level node test environment) using `node:fs` to iterate the four approved Walday screenshot records for both locales. Assert that every item defines an explicit non-null `srcByLocale.en`/`srcByLocale.es` and `sizeByLocale.en`/`sizeByLocale.es`; that removing a locale entry makes `resolveScreenshotSrc` return `null` rather than `src` or the other locale (use a shallow test copy); and that each resolved URL maps to `public/<src>` via `path.resolve(process.cwd(), 'public', ...)`. Fail with the exact missing path (for example `public/projects/walday/es/tasks.png`). Assert the approved order `home`, `tasks`, `commitments`, `settings` and that no fallback or placeholder is used. Do not assert image pixels.
- [ ] T022 [US3] Create `src/test/walday-gallery.contract.test.tsx` covering: English renders four `/projects/walday/en/*.png` sources and Spanish four `/projects/walday/es/*.png` in the same order; each image has locale-correct src, width, height, aspect ratio, alt, and visible caption; four images use the asymmetric composition and Home is primary/eager; opening the lightbox shows the full contained image; an in-memory locale change while open (test harness button calling `setLocale`; do not use the production language link, which navigates) keeps it open at the same valid index and updates image, alt, caption, labels, and position; a shorter set clamps to the last image; background scroll is locked and restored. Stub `window.scrollY` and `window.scrollTo` deterministically so jsdom does not emit "Not implemented" console errors, and keep the existing zero-warning guard intact. Write it first; it must fail before T024–T029.
- [ ] T023 [US3] Extend `src/features/product-gallery/ui/ImageLightbox.test.tsx` and `src/features/product-gallery/ui/ProductGallery.test.tsx` with focused assertions for a clamped out-of-range index, full-fit classes (`max-h-full`, `max-w-full`, `object-contain`), no internal scroll container, preserved opener focus return, and scroll lock/restore using deterministic `window.scrollY`/`window.scrollTo` stubs (no jsdom "Not implemented" warnings).

### Implementation for User Story 3

- [ ] T024 [US3] Add the approved English screenshot alt and caption keys for `home`, `tasks`, `commitments`, and `settings` to `src/shared/i18n/en.ts` as `walday.gallery.home.alt|caption`, `walday.gallery.tasks.alt|caption`, `walday.gallery.commitments.alt|caption`, and `walday.gallery.settings.alt|caption`, using v1.1 §5. Alt text must describe the actual interface shown; captions are the approved per-screenshot descriptions. Do not use generic duplicate descriptions.
- [ ] T025 [US3] Add faithful Spanish equivalents for the T024 keys to `src/shared/i18n/es.ts`, add them to `approvedSpanishStructuralKeys`, and update the `translation-inventory.test.ts` snapshot. Do not fall back to English captions or alt text.
- [ ] T026 [US3] In `src/pages/product/model/content.ts`, replace the empty Walday `screenshots` array with four approved records in order: `walday-shot-home` (primary, `loading: 'eager'`), `walday-shot-tasks`, `walday-shot-commitments`, `walday-shot-settings` (secondary, `loading: 'lazy'`). Each record keeps `src` set to the English path (for the publication gate and monolingual fallback), defines explicit `srcByLocale` entries for `/projects/walday/en/<name>.png` and `/projects/walday/es/<name>.png`, matching `sizeByLocale`, matching `altKey`/`captionKey`, `rights` approved, `personalDataRedacted: true`, and approved approval. Because `srcByLocale` is present, the resolver never uses `src` for the other locale. Use the measured dimensions exactly: home 1425×1495 EN / 1425×1527 ES; tasks 1425×1265 both; commitments 1425×1157 EN / 1425×1177 ES; settings 1425×1441 EN / 1425×1521 ES. Keep `gallerySequences: []` and one primary image.
- [ ] T027 [US3] In `src/features/product-gallery/model/useImageDialog.ts`, add browser-guarded background scroll lock/restore: record `window.scrollY` when opening, save and set `document.body.style.overflow = 'hidden'`, restore the prior overflow on close/unmount, and restore the scroll position with `window.scrollTo` only when the position actually moved. Return a safe active index (`Math.min(index, Math.max(0, total - 1))`) and clamp the stored index when `total` shrinks, without resetting to the first image. Guard `typeof window`/`typeof document` for prerender and SSR.
- [ ] T028 [US3] In `src/features/product-gallery/ui/ImageLightbox.tsx`, use the safe index from the hook, keep the image centered and fully visible with `object-contain`, bounded `max-height`/`max-width`, and no internal scroll container. Adjust `src/app/styles/global.css` (`.lightbox-layout`, `.lightbox-dialog`, `.lightbox-image-area`) only if a real fit defect is found, using existing tokens and no arbitrary values. Preserve native `<dialog>` semantics, keyboard boundaries, position announcement, reduced motion, and focus return.
- [ ] T029 [US3] Update `src/test/responsive.contract.test.tsx` to add a production Walday case at 375, 768, 1024, 1280, and 1440 px: four gallery images, eager primary, lazy secondaries, declared dimensions/aspect ratio, and no duplicated images. Keep it structural; jsdom cannot measure pixel fit, so browser validation stays mandatory.
- [ ] T030 [US3] Run `npm test -- walday-assets walday-gallery ImageLightbox ProductGallery responsive` against `src/test/walday-assets.contract.test.ts`, `src/test/walday-gallery.contract.test.tsx`, `src/features/product-gallery/ui/ImageLightbox.test.tsx`, `src/features/product-gallery/ui/ProductGallery.test.tsx`, and `src/test/responsive.contract.test.tsx`, and fix until green.

**Checkpoint**: The gallery and lightbox are locale-correct and accessible; missing localized assets fail the suite with their exact path.

---

## Phase 6: User Story 4 — Trust the technical description and architecture (Priority: P2)

**Goal**: Render the approved four-component architecture as editable HTML/CSS with three bidirectional relationships, correct direction labels, a full text alternative, and no forbidden implications.

**Independent Test**: Render the Technical Implementation section and verify exactly four nodes, three bidirectional edges, layered (not flat) output, accessible text, and zero database/auth/cloud-sync/server-planning/direct-provider implications.

### Tests for User Story 4

- [ ] T031 [US4] Create `src/test/walday-architecture.contract.test.tsx` asserting exactly four nodes (`frontend`, `storage`, `express`, `open-meteo`) with approved labels; exactly three bidirectional edges (`frontend↔storage`, `frontend↔express`, `express↔open-meteo`); a multi-layer layout; the text alternative names both directions. Scope structural checks to the diagram container: no `<img>`, static diagram, Mermaid, or diagram library within it. Assert forbidden capabilities are absent as nodes/edges and that an approved node description may explicitly negate a capability (for example "not a remote database") without failing a naive substring ban. Add a five-width structural readability check. Write it first; it must fail before T033–T036.

### Implementation for User Story 4

- [ ] T032 [US4] Add the approved English architecture copy to `src/shared/i18n/en.ts`: `walday.architecture.title`, `.description`, `.nodes.<id>.label`, `.nodes.<id>.description` for `frontend`, `storage`, `express`, `open-meteo`, and `.edges.<id>.label` for `frontendStorage`, `frontendExpress`, `expressOpenMeteo`. Source node responsibilities from v1.1 §7.1–§7.4 and flow labels from §7.5; do not invent components or capabilities.
- [ ] T033 [US4] Add faithful Spanish equivalents for the T032 keys to `src/shared/i18n/es.ts`, add them to `approvedSpanishStructuralKeys`, and update the `translation-inventory.test.ts` snapshot. Keep product and technology names untranslated.
- [ ] T034 [US4] In `src/pages/product/model/content.ts`, add the approved `architectureDiagram` record to `waldayContent`: four nodes in the data-model order with non-null label/description keys, and three edges, all with `bidirectional: true` and approved labels — `frontend`↔`storage` ("Reads and writes local data"), `frontend`↔`express` ("API requests and responses"), `express`↔`open-meteo` ("Weather and geocoding requests and responses"). Add a matching `productEvidence` record for the diagram, set its `evidenceId`, set approved approval, and do not add a database, auth, cloud-sync, or server-planning node.
- [ ] T035 [US4] In `src/pages/product/ui/sections/ArchitectureDiagram.tsx`, render a clear double-headed connector for `bidirectional` edges using the existing inline icons/CSS (for example a second upward chevron) and preserve the relationship label. Resolve visible from/to text from `diagram.nodes` by id rather than printing raw ids, and update `CrossConnections` to show the same bidirectional meaning. Do not rely on color alone, do not add a dependency, and do not redesign the node cards.
- [ ] T036 [US4] Extend `src/pages/product/ui/sections/ArchitectureDiagram.test.tsx` for the bidirectional marker, layering, label preservation, and text alternative; update every hand-built `ArchitectureDiagramView` fixture to include the required `bidirectional` field. Run `npm test -- walday-architecture ArchitectureDiagram` and fix until green.

**Checkpoint**: The public diagram matches v1.1 and does not overstate the architecture.

---

## Phase 7: User Story 5 — Navigate ecosystem and project links honestly (Priority: P2)

**Goal**: The approved repository link is active and safe; the Live Demo and unpublished Walplay are absent; publication and metadata remain pending.

**Independent Test**: Render both locales and verify the source URL, safe new-context behavior, no demo row, no Walplay-available link, `derivePublication === false`, and `noindex` metadata with no canonical/hreflang.

### Tests for User Story 5

- [ ] T037 [US5] Create `src/test/walday-links-publication.contract.test.tsx` asserting: the source link renders `https://github.com/waldir04/walday` with `target="_blank"` and `rel` containing `noopener`/`noreferrer`; no Live Demo row or placeholder exists; no Walplay detail link or availability claim renders; approved visible Walday sections and gallery render in both locales while `derivePublication` is false and `publicationAgreesWithCatalog` is true; `pageMetadata.walday`/`waldayEs` stay pending/`noindex`; no canonical or `hreflang` is emitted. Write it first; it must fail before T038–T039.
- [ ] T038 [US5] Extend `src/test/production-gating.contract.test.tsx` with production Walday assertions: approved visible content renders while the catalog approval, status, summary, and publication stay pending/unpublished; the demo link stays omitted; unrelated products and chrome are unaffected.

### Implementation for User Story 5

- [ ] T039 [US5] In `src/pages/product/model/content.ts`, set `walday-link-source` to `href: 'https://github.com/waldir04/walday'`, `external: true`, `newContext: true`, `lastVerified: '2026-12-04'`, and approved approval. Keep `walday-link-demo` pending with `href: null` and `lastVerified: null`; do not invent a deployment URL.
- [ ] T040 [US5] Run `npm test -- walday-links-publication production-gating` against `src/test/walday-links-publication.contract.test.tsx` and `src/test/production-gating.contract.test.tsx`, and fix until green. Verify `src/entities/product/model/catalog.ts`, `src/shared/config/site.ts`, and `src/pages/product/model/publication.ts` are unchanged.

**Checkpoint**: Links and availability are honest; the page remains unpublished and `noindex`.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Full-page parity, accessibility and prerender coverage, canonical gates, real-browser validation, and scope discipline.

- [ ] T041 [P] Extend `src/test/walday-spanish-parity.contract.test.tsx` from T016 to every visible Walday-page string, including gallery captions/alt, architecture node/edge labels, link labels, sibling labels, and lightbox controls, now that US3–US5 have authored their Spanish leaves. Allow only the documented proper nouns and assert no other English fallback.
- [ ] T042 Perform the quickstart §5 missing-asset check: temporarily move `public/projects/walday/es/tasks.png`, run the asset contract test, confirm the failure names `public/projects/walday/es/tasks.png` and that no English/other-locale source is substituted, restore the file, and confirm green. Record the result in `specs/009-walday-production-content/audit.md`. Serialize with T046 because both edit `audit.md`.
- [ ] T043 After T041–T042 and T047–T048 are complete, run the canonical gates from `specs/009-walday-production-content/quickstart.md` §2, using the scripts in `package.json` — `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build` — and fix real failures without weakening, skipping, or deleting existing tests. Report actual results; do not claim an unrun or unavailable check.
- [ ] T044 Execute the `specs/009-walday-production-content/quickstart.md` §4 manual matrix in a real browser via `npm run dev` for both locales at 375×667, 768×900, 1024×900, 1280×900, and 1440×900: section presence, gallery sources/order/captions, that the four captures are real, non-duplicated, visually consistent, and legible, full-image lightbox with no internal scroll/crop/distortion, scroll lock/restore, keyboard/focus return, locale change while open through an in-memory/programmatic test harness (the production language link navigates and is not expected to preserve the open lightbox), architecture readability, source link, and absence of demo/Walplay links. Capture real implementation evidence and record any width or interaction that could not be checked.
- [ ] T045 Review the full branch diff against the Implementation Boundaries in `specs/009-walday-production-content/plan.md` and the guard files `src/entities/product/model/catalog.ts`, `src/shared/config/site.ts`, and `src/pages/product/model/publication.ts`: confirm no change to catalog approval/status/summary, page SEO/share metadata, base URL, publication/indexing, Home page, Wal ecosystem cards, Walfolio case study, routes, URL pairs, prerender targets, dependencies, or tokens. Confirm the page stays unpublished and `noindex`.
- [ ] T046 Append an implementation-outcome section to `specs/009-walday-production-content/audit.md` recording the 1425 px capture/export deviation (versus the specified 1440 CSS px), the real validation evidence, and any unverified width or interaction. Also record that the Spanish copy authored by this feature remains subject to owner review before any publication decision. Do not present preview assets or design references as production evidence. Serialize with T042 because both edit `audit.md`.
- [ ] T047 [P] Extend `src/test/accessibility.test.tsx` with `runAxe` checks on the resolved production Walday page in English and Spanish once US1–US4 have authored content, gallery, captions, and the architecture diagram; include the open production lightbox and assert one H1, one main landmark, and no axe violations. This satisfies constitution Principles VI and VIII for the newly visible production content, beyond the existing fixture-based checks.
- [ ] T048 [P] Extend `src/test/prerender.contract.test.ts` to assert that the prerendered Walday English and Spanish documents contain approved locale-correct content (for example one English and one Spanish capability/process string), contain no pending-content marker, and still emit `noindex` with no canonical/`hreflang`. This verifies the T007 locale-reactive prerender path beyond the existing link/metadata assertions.

**Checkpoint**: All stories are complete, the canonical gates pass, accessibility/prerender coverage is in place, and the publication posture is unchanged.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Starts immediately; T001 is documentation only.
- **Foundational (Phase 2)**: Depends on T001 and blocks every user story.
- **User Stories (Phases 3–7)**: All depend on Phase 2.
- **Polish (Phase 8)**: Depends on all desired user stories. T043 (canonical gates) runs after T041–T042 and T047–T048; T042 and T046 serialize on `audit.md`.

### User Story Dependencies

- **US1 (P1)**: Depends on Phase 2. No dependency on other stories. This is the MVP.
- **US2 (P1)**: Depends on US1 because the Spanish keys are typed against the English key namespace authored in T009/T010.
- **US3 (P1)**: Depends on Phase 2 and US1 for the shared `waldayContent` object and English catalogue file. Logically independent once those exist.
- **US4 (P2)**: Depends on Phase 2 and US1 for the shared `waldayContent` object and English catalogue file.
- **US5 (P2)**: Depends on US1 for the shared `waldayContent` object.
- **Shared-file constraint**: US1–US5 all edit `src/pages/product/model/content.ts`, `src/shared/i18n/en.ts`, or `src/shared/i18n/es.ts`. Although the stories are independently testable, those edits must be serialized or coordinated; do not mark same-file tasks `[P]` and do not merge conflicting edits.

### Within Each User Story

- Write the story test first, confirm it fails, then implement.
- Extend models and resolvers before page records and UI.
- Complete the story and run its named tests before moving to the next priority.
- Do not weaken existing tests to make a story pass.

### Parallel Opportunities

- T003 and T004 touch different files and can run together after T002.
- T006 and T007 touch different files and can run together after the foundational types exist.
- T021 (asset test) can be written alongside T024–T028 because it is a new file and depends only on T002/T026.
- T041, T047, and T048 are independent test-file activities; T042 and T046 both edit `audit.md` and must be serialized.
- Within a story, separate new test files and separate implementation files can be edited in parallel when they do not share a file.

---

## Parallel Example: Foundational

```bash
# After T002 lands, these touch different files:
Task: "Add bidirectional to ArchitectureEdgeView and the text alternative in src/pages/product/model/presenters.ts"
Task: "Treat bidirectional edges as one forward edge in src/pages/product/model/architectureLayout.ts"

# After T005 lands, these touch different entries/prerender files:
Task: "Switch product entries to productId resolution"
Task: "Switch src/prerender/renderPage.tsx to productId resolution"
```

## Parallel Example: User Story 3

```bash
# New asset test depends on the screenshot records, not on lightbox behavior:
Task: "Create src/test/walday-assets.contract.test.ts"
# In parallel, different implementation files:
Task: "Harden src/features/product-gallery/model/useImageDialog.ts"
Task: "Use the safe index and full-fit sizing in src/features/product-gallery/ui/ImageLightbox.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete T001.
2. Complete Phase 2 (T002–T007).
3. Complete Phase 3 (T008–T015).
4. **STOP and VALIDATE**: run `npm test -- walday-content`, confirm the approved English story and the unchanged unpublished/`noindex` posture.
5. Demo if ready. US1 delivers the core editorial outcome without gallery, diagram, or link approval.

### Incremental Delivery

1. Setup + Foundational → additive model and locale reactivity ready.
2. US1 → approved English story → validate independently.
3. US2 → Spanish parity for US1 + chrome → validate independently.
4. US3 → locale-matched gallery and hardened lightbox → validate independently.
5. US4 → approved architecture diagram → validate independently.
6. US5 → honest links and publication posture → validate independently.
7. Polish → full parity, accessibility/prerender coverage, gates, real-browser evidence, scope review.

### Parallel Team Strategy

With multiple developers after Phase 2: one developer takes US1, then US2; another can prepare the US3 asset test (T021) and US3 implementation files that do not touch `content.ts` until US1 lands. US4 and US5 follow US1 because of `content.ts`. Serialize all edits to `en.ts`, `es.ts`, and `content.ts`.

---

## Notes

- `[P]` means different files and no dependency on an incomplete same-phase task; shared `content.ts`/`en.ts`/`es.ts` edits are never parallel.
- `[USn]` maps every story-phase task to its spec user story for traceability.
- Tests are required by FR-042/SC-010; none may be removed, skipped, or weakened.
- No new dependency, token, route, URL pair, prerender target, backend, CMS, auth, analytics, or visual redesign.
- Do not approve catalog-level Walday records, status/summary, page SEO/share metadata, base URL, or publication state; the page stays unpublished and `noindex`.
- Do not fall back to the other locale or a placeholder for a missing screenshot; Walday items keep an English `src` for the publication gate but define explicit `srcByLocale` entries, and a missing locale source resolves to null and is omitted.
- The locale-change-while-open behavior is validated with an in-memory/programmatic locale change. The production language switcher is paired-URL link navigation (a full page load); do not add UI or change the switcher to force this scenario.
- Spanish copy is authored by this feature under the approved parity requirement; it remains subject to owner review before any publication decision. The page stays unpublished and `noindex`, so this feature does not claim release parity or WCAG 2.2 AA conformance.
- Creating commits is manual and requires explicit user authorization; do not commit or push from these tasks.
