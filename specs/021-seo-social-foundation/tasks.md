---
description: 'Task list for SEO and Social-Sharing Foundation implementation'
---

# Tasks: SEO and Social-Sharing Foundation

**Input**: Design documents from `specs/021-seo-social-foundation/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Included. The specification makes automated checks mandatory (FR-062, FR-065, SC-011) and
`quickstart.md` names the required contract suites, so test tasks are part of the deliverable, not
optional.

**Organization**: Tasks are grouped by user story so each story can be implemented and verified
independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (`US1`–`US5`); omitted for Setup, Foundational and Polish
- Every task names the exact file path it changes

## Path Conventions

Single root-level Vite project. Application code is under `src/`, build scripts under `scripts/`,
static assets under `public/`, generated output under `dist/`, tests under `src/test/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Create the new slice and verifier entry point. No behavior change yet.

- [x] T001 Create the `src/shared/seo` slice with `index.ts` (client-safe barrel), `model/` and `ui/` directories per plan.md, and export nothing beyond a placeholder comment until T008.
- [x] T002 Create `scripts/verify-seo.ts` with a Vite SSR loader (`createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })`), a `readFile`/`readFileSync` dist helper, and an aggregated `failures: string[]` reporter that exits non-zero; register no checks yet. It must be runnable as `node scripts/verify-seo.ts` from the repository root.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The authoritative record model, pure resolvers, and DOM applier shared by every story.
**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T003 Extend `src/shared/config/site.ts` in one change: add `pairId: UrlPairId` to `PageMetadataBase`; delete the stored `robots` field from `PendingPageMetadata`/`ApprovedPageMetadata` and from `PageMetadataBase`; replace `PageMetadataShare.image: string | null` with the `ShareImageRecord` shape from `contracts/seo-records.md` (`src`, `width: 1200`, `height: 630`, `source`, `rights`, `imageApprovalReference`, `altKey: TranslationKey | null`, `altApprovalReference: string | null`); set `siteConfig.baseUrl` to `'https://walfolio.waldir04.workers.dev'` (no trailing slash) and add `siteOrigin = { baseUrl, approvalReference: 'SEO-OD-02' }`; add `indexabilityApprovals` for `home`, `walday`, `walplay` with `approved: true` and `approvalReference: 'SEO-OD-03'` (no entry for `notFound` or preview pairs). Keep `buildCanonicalLink`, `getUrlPair`, `pathForLocale`, `localeFromPath`, and `languageLinksFor`.
- [x] T004 [P] Implement `src/shared/seo/model/structuredData.ts` with `WebSite`, `Person` and `SoftwareApplication` builders limited to the properties in `contracts/structured-data.md` §2–§4; derive `Person.sameAs` from `contactDestinations` entries with `kind === 'profile'` in array order; omit email, offers, rating, review, availability, category, and OS; return `[]` when required facts or (for URL-bearing nodes) the origin are absent.
- [x] T005 [P] Implement `resolveRobots` in `src/shared/seo/model/indexability.ts` exactly per `data-model.md` §2: `noindex` when `pair.preview`, when `pairId === 'notFound'`, when a product's `publication !== 'published'`, when `indexabilityApprovals[pairId].approved !== true`, when either locale record `status !== 'approved'`, or when either locale resolves an empty title/description; otherwise `index`. Return the same directive for both locales.
- [x] T006 Implement `resolvePageSeo` in `src/shared/seo/model/resolvePageSeo.ts` returning `ResolvedPageSeo` per `contracts/seo-records.md` §4: atomic guards so no origin yields `canonical: null` and `alternates: []`; no approved share image **including `altApprovalReference`** yields `openGraph: null`; `noindex` yields no canonical, alternates, Open Graph, or URL-bearing JSON-LD; canonical is `<origin><path>` with `/` preserved for the homepage and no trailing slash on product paths; alternates are exactly `en`, `es`, `x-default` with `x-default` equal to the English URL; throw a descriptive error on `pairId`/`path` disagreement or an unresolvable key.
- [x] T007 [P] Implement `src/shared/seo/ui/documentHead.ts` by moving the DOM logic out of `site.ts`: remove every managed tag from `contracts/prerendered-head.md` §1 (description, robots, canonical, `link[rel="alternate"][hreflang]`, `meta[property^="og:"]`, `script[type="application/ld+json"]`) before re-adding; emit `index, follow` for indexable pages and `noindex` otherwise; serialize JSON-LD with `JSON.stringify` and replace `<` with `\u003c`; leave unmanaged tags untouched; stay idempotent under repeated calls and React Strict Mode double effects.
- [x] T008 Finish `src/shared/seo/index.ts` exporting only `resolvePageSeo`, the head applier, and their public types; remove the superseded `resolvePageMetadata`, `applyDocumentMetadata`, `DocumentMetadata`, `DocumentMetadataOptions`, `SpanishUrlStrategy`, and the private head helpers from `src/shared/config/site.ts` (depends on T006, T007).
- [x] T009 Update `src/shared/i18n/locale.tsx` to import the head applier from `@/shared/seo`, pass the active `PageMetadata` record, resolved `Messages`, `locale`, `siteOrigin`, and derive alternates through the shared SEO API; keep the provider's `metadata`/`baseUrl` props working for tests (depends on T008).

**Checkpoint**: The record model and pure resolver exist; a pending record still resolves to title + `noindex` with no absolute URLs.

---

## Phase 3: User Story 1 — Find the right page in search results (Priority: P1) 🎯 MVP

**Goal**: Six published page/locale records carry approved, unique, page-specific titles and
descriptions with `SEO-OD-01` approval references, and the gate rejects pending/duplicate copy.

**Independent Test**: Run `npx vitest run src/test/seo-records.contract.test.ts` and
`node scripts/verify-seo.ts`; inspect each built title/description for uniqueness and accuracy.

### Tests for User Story 1 (write first, expect failure)

- [x] T010 [P] [US1] Create `src/test/seo-records.contract.test.ts` asserting: the six published records are `approved` with a non-empty `approvalReference`; `pairId`/`path` agree; every title and description resolves to non-empty text; all six titles are distinct and all six descriptions are distinct; EN and ES are independently complete (an English-only fixture fails); `notFound`/`notFoundEs` stay `pending` with `descriptionKey: null`.

### Implementation for User Story 1

- [x] T011 [US1] Add `meta.home.title`/`meta.home.description`, `meta.walday.title`/`meta.walday.description`, `meta.walplay.title`/`meta.walplay.description`, and `meta.notFound.title` to `src/shared/i18n/en.ts`, condensing only approved visible copy (hero headline/body, product names and approved summaries); make each title page-specific per FR-002 and each description accurate per FR-003; no metric, availability, rating or keyword stuffing.
- [x] T012 [US1] Add the six Spanish counterparts to `src/shared/i18n/es.ts` from the existing approved Spanish catalogue (no machine translation), add the new keys to `approvedSpanishStructuralKeys`, and update the inline fallback snapshot in `src/shared/i18n/translation-inventory.test.ts` so no new key is reported as an English fallback (depends on T011).
- [x] T013 [US1] Convert `pageMetadata` in `src/shared/config/site.ts` so `home`, `homeEs`, `walday`, `waldayEs`, `walplay`, `walplayEs` are `approved` with `pairId`, approved `titleKey`/`descriptionKey`, `approvalReference: 'SEO-OD-01'`, and `share: null` (share arrives in US2); keep `notFound`/`notFoundEs` `pending` with `meta.notFound.title`, `descriptionKey: null` and no approval reference.
- [x] T014 [US1] Extend `scripts/verify-seo.ts` with record checks: approved status and reference on every published record, non-empty resolved title/description, title/description uniqueness (reject exact duplicates), pair path agreement, and explicit failure messages naming the record; report pending records as release blockers rather than skipping them.

**Checkpoint**: All six titles/descriptions are approved and unique; the gate fails if any record is pending or duplicated.

---

## Phase 4: User Story 2 — Share a link that represents the page honestly (Priority: P1)

**Goal**: Each released page/locale can emit one complete, atomic Open Graph record backed by an
approved 1200×630 asset; a missing alt approval suppresses the whole record.

**Independent Test**: `npx vitest run src/test/seo-head.contract.test.ts` proves atomic OG behavior;
`ls -l public/og` plus the verifier proves the five assets exist at 1200×630.

### Tests for User Story 2 (write first, expect failure)

- [x] T015 [P] [US2] Create `src/test/seo-head.contract.test.ts` with Open Graph tests: complete field set when every input is approved; `og:url` equals canonical; `og:image`/`og:image:alt` absolute and present; reciprocal `en_US`/`es_ES` locale mapping; **zero OG tags** when `altApprovalReference` is null, when the share record is null, or when the origin is null; no partial record.

### Implementation for User Story 2

- [x] T016 [P] [US2] Commit five 1200×630 derivatives under `public/og/`: `home.jpg` (locale-neutral crop of `public/images/home/hero-portrait.jpeg`), `walday-en.jpg`/`walday-es.jpg` (from `public/projects/walday/{en,es}/home.png`), `walplay-en.jpg`/`walplay-es.jpg` (from `public/projects/walplay/{en,es}/home.png`); record the source asset per file.
- [x] T017 [US2] Add `meta.shareAlt.*` alt keys for each page/locale to `src/shared/i18n/en.ts` and `src/shared/i18n/es.ts` (approved Spanish location), and add them to `approvedSpanishStructuralKeys`; these are proposed keys only — do not set an approval reference.
- [x] T018 [US2] Add the six `share` records to `pageMetadata` in `src/shared/config/site.ts` using the `ShareImageRecord` shape: `src` = `/og/<file>`, `width: 1200`, `height: 630`, `source` = the approved asset path, `rights` = non-empty statement derived from `SEO-OD-04`, `imageApprovalReference: 'SEO-OD-04'`, `altKey` = the new key, `altApprovalReference: null` (depends on T013, T017).
  > **Follow-up (2026-12-11):** T018 initially recorded `altApprovalReference: null`. The owner
  > subsequently approved the final per-page/locale alt text as SEO-OD-05; all six share records now
  > cite that reference and Open Graph is emitted.
- [x] T019 [P] [US2] Implement a dependency-free JPEG/PNG dimension reader in `src/shared/seo/model/imageDimensions.ts` (read SOF0/SOF2 markers for JPEG, IHDR for PNG) returning `{ width, height } | null`; it is imported only by `scripts/verify-seo.ts`, never by the client barrel.
- [x] T020 [US2] Extend `scripts/verify-seo.ts` to read each `share.image.src` from `public/og/`, assert it exists, parses as JPEG/PNG, and reports exactly `1200×630`; assert any missing `altApprovalReference` is reported as a named release blocker (not a crash).
- [x] T021 [US2] Make the resolver suppress Open Graph atomically in `src/shared/seo/model/resolvePageSeo.ts` and the applier remove stale `og:*` tags in `src/shared/seo/ui/documentHead.ts` when the record is not emittable.

**Checkpoint**: OG is complete when approved and entirely absent otherwise; the alt-approval blocker is explicit.

---

## Phase 5: User Story 3 — Crawl the site without running scripts (Priority: P1)

**Goal**: The initial prerendered HTML carries `lang`, title, description, robots, canonical,
`hreflang`, Open Graph and allowed JSON-LD, identical to the hydrated head.

**Independent Test**: `npx vitest run src/test/seo-head.contract.test.ts src/test/seo-structured-data.contract.test.ts`
then fetch built documents with JavaScript disabled and confirm the head is complete.

### Tests for User Story 3 (write first, expect failure)

- [x] T022 [P] [US3] Extend `src/test/seo-head.contract.test.ts` with: one self-canonical and three reciprocal alternates per indexable pair (`x-default` = English); 404 pages emit zero canonical/alternates/OG; origin `null` yields zero canonical and zero alternates; prerendered-vs-hydrated managed metadata equality; repeated application produces no duplicate tags.
- [x] T023 [P] [US3] Create `src/test/seo-structured-data.contract.test.ts`: Home emits `WebSite` + `Person`, product pages emit `SoftwareApplication`, 404/none, no JSON-LD on `noindex`; every script parses with `JSON.parse`; `@context` is `https://schema.org`; forbidden properties are absent at any depth; every URL is absolute and origin-prefixed; `inLanguage` matches locale.

### Implementation for User Story 3

- [x] T024 [US3] Widen `PrerenderMetadata` and `injectPrerenderedHtml` in `scripts/prerender.ts` to accept the full `ResolvedPageSeo` payload; after stripping existing managed tags, inject robots, description, canonical, the three alternates, the complete OG set, and each JSON-LD script with `&`, `<`, `>`, `"` escaped and `<` escaped as `\u003c` inside JSON.
- [x] T025 [US3] Update `scripts/prerender.ts` `run()` to load the SEO module through Vite SSR and produce metadata with `resolvePageSeo({ record, locale, messages, origin: siteOrigin.baseUrl, ... })`, so prerender and client share one resolver (depends on T024).
- [x] T026 [US3] Update expectations, not assertions: `src/test/document.test.ts` (origin now approved, approved records), `src/test/bilingual-routing.test.tsx`, `src/test/prerender.contract.test.ts` and `src/shared/i18n/locale.test.tsx` so they assert the approved origin and record state instead of "no canonical while base URL is null".
- [x] T027 [US3] Extend `scripts/verify-seo.ts` to parse every built published HTML document with jsdom and assert the initial head matches the resolved payload: exactly one title/description/robots/canonical, three alternates, complete OG or none, allowed JSON-LD, `lang` matching the URL, and no managed-tag duplication.

**Checkpoint**: A crawler sees complete approved metadata without JavaScript, and 404 documents remain `noindex` with no absolute URLs.

---

## Phase 6: User Story 4 — Discover only public pages (Priority: P2)

**Goal**: `robots.txt` and `sitemap.xml` are generated from the same records: exactly six indexable
absolute URLs with matched alternates, no preview/404/noindex route.

**Independent Test**: `npx vitest run src/test/seo-site-files.contract.test.ts`; then `cat dist/robots.txt dist/sitemap.xml` and compare against the resolved records.

### Tests for User Story 4 (write first, expect failure)

- [x] T028 [P] [US4] Create `src/test/seo-site-files.contract.test.ts`: sitemap has exactly `/`, `/es/`, `/products/walday`, `/es/products/walday`, `/products/walplay`, `/es/products/walplay` in that deterministic order; every `loc` is absolute and equals the page canonical; alternates match page `hreflang`; no `lastmod`/`changefreq`/`priority`; `robots.txt` has `User-agent: *`, `Allow: /`, `Disallow: /preview`, `Disallow: /es/preview`, and one absolute `Sitemap:` line; generation throws when origin is null; preview/notFound/noindex paths never appear.

### Implementation for User Story 4

- [x] T029 [US4] Implement `src/shared/seo/model/siteFiles.ts` (build-only, not exported from the client barrel) with `buildSitemap(records, origin)` and `buildRobots(origin)`: XML/attribute escaping, deterministic pair order, reciprocal `xhtml:link` alternates, trailing newline on `robots.txt`, and a loud throw when origin is absent; include no fabricated metadata.
- [x] T030 [US4] Extend `scripts/prerender.ts` to import `siteFiles.ts` through Vite SSR after page injection and write `dist/robots.txt` and `dist/sitemap.xml`; preview and not-found documents remain excluded (depends on T029).
- [x] T031 [US4] Extend `scripts/verify-seo.ts` and `scripts/check-dist.mjs`: verify both site files exist, the sitemap entry set and alternates match resolved indexable records, robots disallows both preview prefixes, the sitemap reference appears only with an approved origin, and no preview/notFound/noindex route is listed; `check-dist.mjs` adds only structural presence checks (depends on T030).

**Checkpoint**: The discoverable URL set is exactly the six published indexable URLs.

---

## Phase 7: User Story 5 — Understand the page structure with assistive technology (Priority: P2)

**Goal**: Every published page/locale passes the semantic audit; only genuine defects are fixed.

**Independent Test**: `npx vitest run src/test/seo-semantics.contract.test.ts` passes for all six renders.

### Tests for User Story 5

- [x] T032 [P] [US5] Create `src/test/seo-semantics.contract.test.ts` rendering all six page/locale combinations through `renderPageForPath` into jsdom and asserting: exactly one visible `h1`; no skipped heading levels; exactly one `main` landmark; labelled navigation and footer landmarks; link names describe their destination (no "click here"/"read more"); `lang` matches the URL locale.
- [x] T033 [US5] Fix only the semantic defects the audit reports, confined to the owning component under `src/pages/`, `src/widgets/` or `src/app/`; make no visual, token, or content change. If the audit passes, record that no change was required.

**Checkpoint**: Semantic structure is validated for every published page and locale.

---

## Phase 8: Polish & Cross-Cutting Concerns

- [x] T034 [P] Add `docs/decisions/D-024-seo-metadata-implementation.md` recording record topology, pair-level indexability, head emission, site-file generation and validation as the implementation of D-017 and this specification; cite D-010, D-017, D-018, SEO-OD-01–SEO-OD-04. Create no new owner decision.
- [x] T035 Wire verification into the canonical build in `package.json`: `build` becomes `vite build && node scripts/prerender.ts && node scripts/verify-seo.ts && node scripts/check-dist.mjs`; change no other script (depends on T002, T027, T031).
- [x] T036 Run the full gate and record real results: `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, `npm run build`; with zero warnings, plus the `specs/021-seo-social-foundation/quickstart.md` §9 negative checks performed in isolated fixtures and restored (never committed).
- [x] T037 [P] Update `README.md` only if the build/verification flow or durable architecture summary requires it; do not edit `docs/product-overview.md`, `docs/design/*`, or `.specify/memory/constitution.md`.
- [ ] T038 After implementation is verified and the owner authorizes the commit/PR, remove `specs/021-seo-social-foundation/` per the project Definition of Done; keep the durable record in `docs/decisions/D-024-seo-metadata-implementation.md`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Setup; **blocks all stories**.
- **US1 (Phase 3)**: Depends on Foundational. Supplies the approved records every later story consumes.
- **US2 (Phase 4)**: Depends on US1 (records exist) for end-to-end OG; resolver guards already exist.
- **US3 (Phase 5)**: Depends on US1 + US2 (approved records and share input) for complete output.
- **US4 (Phase 6)**: Depends on US1; uses the same resolved indexability. Can start after T014.
- **US5 (Phase 7)**: Independent of records; can start after Foundational.
- **Polish (Phase 8)**: Depends on all desired stories.

### Same-File / Serial Constraints

- `src/shared/config/site.ts` is edited by T003, T013, T018 — serial.
- `src/shared/i18n/en.ts` is edited by T011, T017; `es.ts` by T012, T017 — serial per file.
- `scripts/verify-seo.ts` is edited by T002, T014, T020, T027, T031 — serial.
- `scripts/prerender.ts` is edited by T024, T025, T030 — serial.
- `src/test/seo-head.contract.test.ts` is created by T015 and extended by T022 — serial.

### Within Each Story

- Tests first; confirm they fail for the right reason.
- Records/copy before emission checks; model before DOM; generation before verification.
- Stop at each checkpoint and validate the story independently.

---

## Parallel Opportunities

```bash
# Foundational (different files, after T003):
Task: "Implement structuredData.ts"                     # T004
Task: "Implement indexability.ts"                       # T005
Task: "Implement documentHead.ts"                       # T007 (after T006 types)

# US1:
Task: "Create seo-records.contract.test.ts"             # T010 (parallel with T011 copy authoring)

# US2:
Task: "Commit five og assets"                           # T016
Task: "Implement imageDimensions.ts"                    # T019

# US3:
Task: "Extend seo-head.contract.test.ts"                # T022
Task: "Create seo-structured-data.contract.test.ts"     # T023

# Polish:
Task: "Write D-024 ADR"                                 # T034
```

---

## Parallel Example: User Story 2

```bash
# Assets and the dimension reader are independent files:
Task: "Commit public/og/home.jpg and four localized product crops at 1200x630"
Task: "Implement src/shared/seo/model/imageDimensions.ts JPEG/PNG header parser"
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Complete Phase 1 (T001–T002).
2. Complete Phase 2 (T003–T009) — required for any metadata resolution.
3. Complete Phase 3 (T010–T014).
4. **STOP and VALIDATE**: `npx vitest run src/test/seo-records.contract.test.ts` and `node scripts/verify-seo.ts` report six approved, unique records and no pending blocker (apart from share alt).

### Incremental Delivery

1. Setup + Foundational → records resolve; site stays `noindex` where unapproved.
2. US1 → approved unique metadata → validate.
3. US2 → atomic Open Graph with explicit alt-approval blocker → validate.
4. US3 → crawler-visible full head and JSON-LD → validate.
5. US4 → robots/sitemap generated and consistent → validate.
6. US5 → semantic audit green → validate.
7. Polish → verifier in `build`, ADR recorded, full gate green.

### Notes

- `[P]` = different files and no dependency on an incomplete task.
- Every record decision stays derived; never reintroduce a stored `robots` field or a second URL list.
- Per-page/locale share-image alt approval is recorded as SEO-OD-05; withdrawing it re-blocks the
  release and reports the affected records. Never self-approve alt text to make the build pass.
