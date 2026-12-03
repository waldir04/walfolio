---

description: "Task list for Wal Product Detail Pages"
---

# Tasks: Wal Product Detail Pages

> **Bilingual URL amendment 2026-12-03 (D-017):** Tasks describing one URL per page or no
> `hreflang` are superseded. Product pages use `/products/{product}` and
> `/es/products/{product}` pairs, a language link, self-canonical/reciprocal `hreflang`, and
> build-time prerendering. Use the Spec 007 plan/tasks for the bilingual URL work. Do not execute
> any task below that requires one URL per page or forbids `hreflang`.

**Input**: Design documents from `/specs/003-product-detail-pages/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Decision alignment (2026-12-01)**: OD-01 is resolved to full bilingual parity by D-010. Completed
tasks below that allow English-only product copy, defer Spanish labels, or treat fallback as an
accepted publication state record work performed before this decision. They do not satisfy D-010.
Follow-up product copy, structural-label translation, metadata, and test work is required and
remains subject to owner review; this documentation task creates no implementation task and
authorizes no content.

**Tests**: Included because FR-108 requires automated coverage of the template, omission, both products, navigation, sibling rules, metadata (including the approved canonical/share branch and base-URL/locale-URL guards), i18n fallback, link safety, content-state separation, and the single introduction visual's alt/caption/decorative behavior.

**Organization**: Tasks are grouped by user story. Each story is an independently testable increment.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: User story label (`US1`–`US5`) for user-story phases only
- Every task names the exact file path to create or change

## Path Conventions

Single frontend application at the repository root. Application code lives in `src/`, tests beside
their subjects and in `src/test/`, static entries at the repository root and under `products/`.

## Owner gates that block their own tasks

These are external approvals, not implementation tasks. Do not treat a green test run as approval.

- **ADR 0002 acceptance** blocks route wiring: T028–T031 (product entries, HTML entries, Vite inputs,
  and metadata wiring) and T060–T061 (`404.html`, not-found entry, and its routing contract). T001
  records the proposal; T072 records the acceptance state.
- **SHR-01/SHR-08 design-document approval** blocks rendering the Features/Process/Links regions in
  the production composition for review (T037, T038, T044, T045, T050, T051) and all visual
  validation (T069–T070). T002/T003 record the Proposed status; they do not constitute approval.
- **Content approval** blocks publication, not construction: products remain `unpublished` with
  `noindex` and no landing/sibling link until Section 13 gates are satisfied. Pending approval
  records are intentional construction state, not placeholders to delete.
- **Base URL, share metadata, contact destinations** block the approved canonical/share branch,
  `hreflang`, publication-time static head updates (T075), and release (T014, T031, T071).

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Record the architectural decision and design-document status required before route
wiring and expanded-region review.

- [X] T001 Write ADR 0002 in `docs/adr/0002-static-multi-page-routing.md` recording the static Vite MPA decision, explicit rollup inputs, rejected router/SSG alternatives, and that DEF-01 indexability remains unresolved and owner acceptance is required before route wiring.
- [X] T002 [P] Update `docs/design/implementation-decisions.md` §7 to record the expanded product template regions as `Proposed`, keep OI-16 open, and state that Features/Process/Project Links are not verified reference designs.
- [X] T003 [P] Update `docs/design/component-inventory.md` §11 to list the product page composition and reused primitives as `Proposed`, with no new tokens or verified visual claims.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared product identity, shared chrome, page metadata, region/publication contracts, and
app composition. No user story work begins until this phase is complete.

**⚠️ CRITICAL**: Complete this phase before Phase 3.

- [X] T004 [P] Create `src/entities/product/model/catalog.ts` with the `ProductIdentity` type (`id: 'walday' | 'walplay'`, fixed `/products/{id}` paths, `nameKey`, `statusKey`, `summaryKey`, `publication`, `approval`), the two unpublished identities, path/publication helpers, and the shared `Approval`/`EvidenceRecord` types used by page models. The catalog `publication` is the owner-published flag; it must agree with the derived aggregate in T017.
- [X] T005 Create `src/entities/product/model/catalog.test.ts` asserting exactly two unique identities, exact `/products/walday` and `/products/walplay` paths, unpublished guard behavior, published-sibling selection, and no landing/sibling link while `publication === 'unpublished'`.
- [X] T006 Create the product entity public API in `src/entities/product/index.ts`, exporting only the catalog types and helpers used by pages.
- [X] T007 [P] Move `src/pages/home/ui/sections/SiteHeader.tsx` to `src/widgets/site-chrome/ui/SiteHeader.tsx`, updating imports without changing markup, destinations, or behavior.
- [X] T008 [P] Move `src/pages/home/ui/sections/SiteFooter.tsx` and `src/pages/home/ui/sections/SiteFooter.test.tsx` to `src/widgets/site-chrome/ui/SiteFooter.tsx` and `src/widgets/site-chrome/ui/SiteFooter.test.tsx`, updating imports without changing behavior.
- [X] T009 [P] Extract the home page skip link from `src/pages/home/ui/HomePage.tsx` into `src/widgets/site-chrome/ui/SkipLink.tsx` with the same label key, focus classes, and `#main-content` target.
- [X] T010 [P] Create `src/widgets/site-chrome/model/chrome-navigation.ts` with a `homePath`-aware registry (`''` on home, `'/'` elsewhere) for brand, header, and footer-explore destinations as `#section` or `/#section`; footer-connect destinations remain approved contact links (external or approved internal), not generated fragments. Do not add destinations.
- [X] T011 Create `src/widgets/site-chrome/model/chrome-navigation.test.ts` asserting the five header destinations in order, home vs product hrefs, brand `#top` on home and `/#top` on product/not-found pages, footer groups, and that every product-page section target is a `/#section` path.
- [X] T012 Create the widget public API in `src/widgets/site-chrome/index.ts` and refactor `src/pages/home/ui/HomePage.tsx` to import `SiteHeader`, `SiteFooter`, `SkipLink`, and the chrome registry; delete the old page-scoped chrome files. Retire the brand/header/footer destinations from `src/pages/home/model/navigation.ts` (or re-export the chrome registry) so global destinations have one source; keep only home-scoped hero/contact targets there, update `navigation.test.ts` and `navigation-links.contract.test.tsx`, and keep all existing home tests green.
- [X] T013 [P] Extend `src/shared/config/site.ts` with key-based `PageMetadata`/`PageMetadataRecord` types (including an `approvalReference` required when approved), a per-page metadata resolver, a page-path canonical helper that returns `null` while `siteConfig.baseUrl` is `null`, and an alternates helper that returns nothing unless an approved distinct-Spanish-URL strategy exists. Never construct a `/es` URL from the in-memory locale toggle; replace the existing `/es` alternate expectation in tests.
- [X] T014 Update `src/shared/i18n/locale.tsx` and `src/shared/i18n/locale.test.tsx` so `LocaleProvider` accepts the active page metadata, applies it on mount and every locale change, emits one page-specific canonical when an approved base URL exists, emits `hreflang` only when an approved distinct-Spanish-URL strategy exists, and never emits canonical or `hreflang` while the base URL is `null`. Tests must cover both branches and must assert that no `/es` URL is constructed from the locale toggle.
- [X] T015 [P] Add structural `product` and `notFound` keys to `src/shared/i18n/en.ts` for region headings, back link, capability states, link kinds, sibling label, and not-found copy. Do not author Spanish text in `src/shared/i18n/es.ts` until the owner approves those structural labels; until then they fall back to English. Add assertions in `src/shared/i18n/messages.test.ts` for key presence, English fallback, and no raw-key rendering, and record the structural label set in the product content approval records with an owner-approval note for any later Spanish label keys.
- [X] T016 [P] Create `src/pages/product/model/regions.ts` with the ordered 1–10 `TemplateRegion` contract, heading levels, required/conditional flags, and presence derivation from approved content; add `src/pages/product/model/regions.test.ts` asserting exact order, one H1, H2 region headings, and no skipped levels.
- [X] T017 [P] Create `src/pages/product/model/publication.ts` reusing the shared `Approval`/`EvidenceRecord` types from `entities/product` (do not redeclare them), with the minimum publishable set check and a derived publication aggregate whose inputs include design approval, final shared chrome, approved base URL and share metadata, and owner sign-off. Add `src/pages/product/model/publication.test.ts` asserting false while any minimum-set or rendered record is pending, false while any Section 13 gate is missing, true only when every gate is present, and agreement between the catalog's `publication` flag and the derived aggregate.
- [X] T018 Update `src/app/App.tsx`, `src/main.tsx`, and `src/app/App.test.tsx` so `App` accepts `{ page, metadata }`, keeps `LocaleProvider` as the single metadata applier, and still renders exactly one `banner`, `main`, `contentinfo`, and H1 for the home page.
- [X] T019 Update `src/test/render.tsx` so `renderWithProviders` accepts an optional page metadata record and optional `LocaleProvider` props, allowing product tests to exercise the same metadata path as production entries without duplicating provider logic.

**Checkpoint**: Foundation ready — shared chrome, identity, metadata, and contracts exist.

---

## Phase 3: User Story 1 — Understand a product and its real status (Priority: P1) 🎯 MVP

**Goal**: Render one reusable product page directly at each product URL with the approved name,
textual status, one-sentence description, problem statement, and no invented or empty audience.

**Independent Test**: Render each product from approved test fixtures and verify the H1, status text
from the shared catalog, description, problem statement, and absence of an unapproved audience or
placeholder; load the built product URL directly and confirm the same page renders.

### Models and Fixtures for User Story 1

- [X] T020 [US1] Create `src/pages/product/model/content.ts` with `ProductDetailContent` records for Walday and Walplay, all fields pending (`problem`, `audience`, `overview`, empty `capabilities`/`technical`/`process`/`links`, `media: null`, pending `metadata`), and a non-empty approval note per pending record.
- [X] T021 [US1] Create test-only approved Walday and Walplay fixtures in `src/test/fixtures/products.ts`, including problem, status, description, overview, capabilities, technical, process, links, media, metadata, and evidence; export helpers only for tests.

### Tests for User Story 1

- [X] T022 [P] [US1] Write `src/pages/product/model/presenters.test.ts` covering approved introduction fields, shared status-key resolution, `null` audience omission, pending records producing no final copy, no raw translation key, and media presenter behavior (one approved visual maximum, unapproved visual dropped, decorative role preserved).
- [X] T023 [P] [US1] Write `src/pages/product/ui/sections/ProductHero.test.tsx` asserting one H1 with the product name, textual status beside it, one-sentence description, problem statement, no audience placeholder when absent, no invented mark, and media behavior: exactly one optional approved visual with accurate alt/caption, a decorative visual hidden from assistive technology, and no media in other regions.
- [X] T024 [P] [US1] Write `src/pages/product/ui/ProductPage.test.tsx` asserting one `banner`, `main`, `contentinfo`, and H1, the introduction inside `main`, and identical composition for both product fixtures.

### Implementation for User Story 1

- [X] T025 [US1] Implement approved-only introduction presenters in `src/pages/product/model/presenters.ts` for name, status, description, problem, and optional audience, resolving keys through the active catalogue and dropping any unapproved field.
- [X] T026 [US1] Implement `src/pages/product/ui/sections/ProductHero.tsx` with the product H1, `StatusTag`, description, problem, optional audience, and at most one approved visual with accurate alt/caption handling.
- [X] T027 [US1] Implement `src/pages/product/ui/ProductPage.tsx` composing `SiteHeader`, one `main` with `ProductHero`, and `SiteFooter`, and export it from `src/pages/product/index.ts`.
- [X] T028 [US1] After ADR 0002 acceptance, add `src/entries/product-walday.tsx`, `src/entries/product-walplay.tsx`, `products/walday/index.html`, and `products/walplay/index.html`; each HTML has one title, the brand fallback, and `<meta name="robots" content="noindex">`, and loads exactly one entry module.
- [X] T029 [US1] After ADR 0002 acceptance, set `appType: 'mpa'` and explicit `build.rollupOptions.input` for `index.html` and both product HTML files in `vite.config.ts`; exclude `src/entries/**` from coverage in `vitest.config.ts`.
- [X] T030 [US1] After ADR 0002 acceptance, add `src/test/routing.contract.test.ts` asserting each product HTML maps to the matching catalog id/path, one entry module per HTML, both Vite inputs, `noindex` while unpublished, one title, no description/canonical/share tags, and no `window.location.pathname` page selection.
- [X] T031 [US1] After ADR 0002 acceptance, wire each product's `PageMetadataRecord` through its entry and `App` in `src/entries/product-walday.tsx`, `src/entries/product-walplay.tsx`, and `src/app/App.tsx`; extend `src/test/document.test.ts` for one title, description only when approved, no description while pending, one page-specific canonical from an approved base URL, approved share metadata, no duplicate tags on locale change, no canonical/`hreflang` while `baseUrl` is `null`, and no `/es` URL unless a distinct-Spanish-URL strategy is approved.

**Checkpoint**: US1 works independently and is the MVP scope.

---

## Phase 4: User Story 2 — Distinguish implemented capabilities from planned ones (Priority: P1)

**Goal**: Render approved overview copy and capability claims grouped by explicit textual state, with
every claim evidence-backed and unsupported regions omitted.

**Independent Test**: Render approved capability fixtures and confirm each item states implemented,
in progress, or planned; planned/in-progress items never appear in the implemented group; a claim
without evidence is dropped; removing overview or capabilities removes the entire region.

### Tests for User Story 2

- [X] T032 [P] [US2] Extend `src/pages/product/model/presenters.test.ts` for approved overview resolution, capability grouping by state, evidence-less claim rejection, unapproved claim rejection, and empty-result omission.
- [X] T033 [P] [US2] Write `src/pages/product/ui/sections/ProductOverview.test.tsx` and `src/pages/product/ui/sections/ProductFeatures.test.tsx` asserting H2 headings, H3 item titles, textual state labels, structural separation of implemented vs planned/in-progress, and no wrapper when input is absent.

### Implementation for User Story 2

- [X] T034 [US2] Extend `src/pages/product/model/content.ts` with pending overview records and pending `CapabilityClaim[]` entries for Walday and Walplay, including stable ids, state, title/description keys, evidence ids (nullable while pending), and approval notes. An approved claim requires a non-null, resolving evidence id.
- [X] T035 [US2] Extend `src/pages/product/model/presenters.ts` with approved-only overview and capability view models that drop unapproved or unrepresentable entries and group by `implemented | in-progress | planned`.
- [X] T036 [P] [US2] Implement `src/pages/product/ui/sections/ProductOverview.tsx` reusing `SectionShell` and `SectionHeader` with an H2 and the approved overview copy only.
- [X] T037 [P] [US2] Implement `src/pages/product/ui/sections/ProductFeatures.tsx` reusing `CapabilityCard`/`StatusTag`, rendering implemented and planned/in-progress groups separately with explicit text states.
- [X] T038 [US2] Integrate Overview (order 3) and Features (order 4) into `src/pages/product/ui/ProductPage.tsx`; extend `src/pages/product/ui/ProductPage.test.tsx` for region order, both products sharing the composition, and omission leaving no heading or wrapper.

**Checkpoint**: US1 and US2 work independently and together.

---

## Phase 5: User Story 3 — Evaluate technical and process substance (Priority: P2)

**Goal**: Render only documented stack, architecture, challenge, and process records, with real
artifact references and no credentials or invented productivity claims.

**Independent Test**: Render approved technical/process fixtures and confirm only documented stack
and artifacts appear; remove the records and confirm both sections disappear with no placeholder or
empty container.

### Tests for User Story 3

- [X] T039 [P] [US3] Extend `src/pages/product/model/presenters.test.ts` for approved-only technical records grouped by `stack | architecture | challenge`, approved process records with real artifact links, evidence rejection, and empty-result omission.
- [X] T040 [P] [US3] Write `src/pages/product/ui/sections/ProductTechnical.test.tsx` and `src/pages/product/ui/sections/ProductProcess.test.tsx` asserting H2 region headings, H3 item titles, shared tag treatment for technologies, no secret/private configuration text, and no wrapper when absent.

### Implementation for User Story 3

- [X] T041 [US3] Extend `src/pages/product/model/content.ts` with pending `TechnicalRecord[]` and `ProcessRecord[]` for both products, including ids, kinds, keys, evidence ids (nullable while pending), artifact link ids where applicable, and approval notes. An approved record requires a non-null, resolving evidence id.
- [X] T042 [US3] Extend `src/pages/product/model/presenters.ts` with approved-only technical and process view models, dropping records without approval or evidence and exposing stack/architecture/challenge groups.
- [X] T043 [P] [US3] Implement `src/pages/product/ui/sections/ProductTechnical.tsx` rendering stack tags and documented architecture/challenge records with no inferred technologies.
- [X] T044 [P] [US3] Implement `src/pages/product/ui/sections/ProductProcess.tsx` rendering approved process records and linking only to existing approved artifact `ProjectLink` records.
- [X] T045 [US3] Integrate Technical (order 5) and Process (order 6) into `src/pages/product/ui/ProductPage.tsx`; extend `src/pages/product/ui/ProductPage.test.tsx` for order and clean omission.

**Checkpoint**: US3 adds technical depth without changing US1/US2 behavior.

---

## Phase 6: User Story 4 — Reach real project destinations without fake actions (Priority: P2)

**Goal**: Render only owner-approved destinations with visible kind labels, safe external-link
behavior, and no demo control when no public demo exists.

**Independent Test**: Render approved links and verify source/demo/docs labels and destinations,
`rel`/new-context behavior, absence of a demo action for a product without one, and omission of the
whole region when no link is approved.

### Tests for User Story 4

- [X] T046 [P] [US4] Extend `src/pages/product/model/presenters.test.ts` for link-kind labels, source vs live distinction, external/new-context flags, unapproved or unverified link rejection, and empty-result omission.
- [X] T047 [P] [US4] Write `src/pages/product/ui/sections/ProductLinks.test.tsx` asserting H2 heading, one labeled action per approved link, `rel="noopener noreferrer"` for new-context links, no disabled/demo substitute, and no wrapper when absent.

### Implementation for User Story 4

- [X] T048 [US4] Extend `src/pages/product/model/content.ts` with pending `ProjectLink[]` for both products, including kind, meaningful label key, approved href only when supplied (nullable while pending), external/new-context flags, last-verified date (nullable while pending), and approval notes. An approved link requires a non-null href and last-verified date.
- [X] T049 [US4] Extend `src/pages/product/model/presenters.ts` with approved-only link view models that expose kind labels and route external links through the existing safe-link contract.
- [X] T050 [US4] Implement `src/pages/product/ui/sections/ProductLinks.tsx` using `ButtonLink` and the localized new-context suffix, with no fabricated or disabled action.
- [X] T051 [US4] Integrate Project Links (order 7) into `src/pages/product/ui/ProductPage.tsx`; extend `src/pages/product/ui/ProductPage.test.tsx` for order, omission, and no demo action when only source exists.

**Checkpoint**: US4 adds real destinations without changing earlier stories.

---

## Phase 7: User Story 5 — Move between the portfolio and the products (Priority: P3)

**Goal**: Provide shared chrome parity, the back-to-ecosystem link, publication-gated sibling
navigation, publication-gated landing links, and a real not-found page.

**Independent Test**: From each published fixture page, use only the keyboard to reach the
ecosystem via the back link, traverse the shared header/footer, reach the sibling only when
published, and open an unknown URL to the not-found page with a working return link.

### Tests for User Story 5

- [X] T052 [P] [US5] Extend `src/test/navigation-links.contract.test.tsx` for product-page chrome hrefs (`/#section`), brand `/#top`, back link `/#ecosystem` as the first interactive element in `main`, sibling only when published, accessible names, and that every product-page `/#section` href resolves to an existing landing-page section.
- [X] T053 [P] [US5] Write `src/pages/not-found/ui/NotFoundPage.test.tsx` asserting one H1, shared header/footer, a link back to `/`, no product shell, and that the 404 entry is a not-found page rather than a product page.
- [X] T054 [P] [US5] Extend `src/pages/home/model/content.test.ts` and create `src/pages/home/model/presenters.test.ts` for landing card link activation derived from `entities/product`, unpublished cards rendering no link or disabled substitute, and status parity with the detail source. The presenters test file does not exist yet.

### Implementation for User Story 5

- [X] T055 [US5] Add the back link to `/#ecosystem` in `src/pages/product/ui/sections/ProductHero.tsx` as the first interactive element inside `main`, with a meaningful accessible name from the product catalogue.
- [X] T056 [US5] Create `src/pages/product/ui/sections/ProductSiblingNav.tsx` rendering an H2 region with a keyboard-operable link to the other product only when that sibling is `published`.
- [X] T057 [US5] Integrate Sibling navigation (order 9) into `src/pages/product/ui/ProductPage.tsx`; extend `src/pages/product/ui/ProductPage.test.tsx` for published-sibling presence and unpublished-sibling absence with no leftover wrapper.
- [X] T058 [US5] Update `src/pages/home/model/content.ts` and `src/pages/home/model/presenters.ts` so landing product cards derive name, status, path, and detail-link activation from `src/entities/product/model/catalog.ts`; reuse the shared `Approval` type rather than maintaining a duplicate shape; keep landing copy and existing destinations unchanged.
- [X] T059 [US5] Implement `src/pages/not-found/ui/NotFoundPage.tsx` and `src/pages/not-found/index.ts` using shared chrome, one H1, and a link back to `/`.
- [X] T060 [US5] After ADR 0002 acceptance, add `src/entries/not-found.tsx` and `404.html` with one title, a root entry module, and the same noindex-safe static head rules.
- [X] T061 [US5] After ADR 0002 acceptance, extend `vite.config.ts` inputs and `src/test/routing.contract.test.ts` to include `404.html` and the not-found entry. Assert that `404.html` is a real not-found entry, not a product shell, and that an unpublished product HTML is `noindex` and unlinked. Do not claim unknown-path delivery from a static test; record host 404 delivery as DEF-03 manual release evidence.
- [X] T062 [US5] Extend `src/test/accessibility.test.tsx` to run axe over the home page, both approved product fixtures, and the not-found page; keep `color-contrast` disabled in jsdom and document that manual contrast verification is still required.
- [X] T063 [US5] Extend `src/test/copy.contract.test.ts`, `src/test/styles.contract.test.ts`, `src/test/target-size.contract.test.ts`, and add fixture-isolation assertions so production modules never import `src/test/fixtures/products.ts`, no literal catalogue copy is hardcoded, no raw visual values or fixed heights are added, and new standalone links meet the target token.

**Checkpoint**: All five user stories are independently functional and navigable.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Run the canonical gates, validate manually, and record real release evidence without
claiming publication.

- [X] T064 Run `npm run lint` from `package.json` and fix every reported issue without disabling rules.
- [X] T065 Run `npm run format:check` from `package.json` and fix formatting with the configured Prettier setup.
- [X] T066 Run `npm run typecheck` from `package.json` and resolve every strict-mode error without adding `any`.
- [X] T067 Run `npm run test` from `package.json` and confirm zero unexpected console output, zero unhandled rejections, and unchanged 80 % coverage thresholds.
- [X] T068 Run `npm run build` from `package.json` and inspect `dist/` for `index.html`, both product documents, `404.html`, and correct entry asset paths.
- [X] T069 Validate layout at 375, 768, 1024, 1280, and 1440 px using `npm run dev` or `npm run build` with `npx vite preview` (the repository has no `preview` npm script); record actual captures or leave an explicit placeholder in the PR evidence. Do not describe Proposed layouts as verified reference designs.
- [X] T070 Perform the manual keyboard, focus, 200 % text, reduced-motion, landmark, and contrast checks from `specs/003-product-detail-pages/quickstart.md`; record results and any unsupported check.
- [X] T071 Verify against the `specs/003-product-detail-pages/quickstart.md` release checklist that unpublished products expose `noindex`, no landing link, no sibling link, no canonical, and no share metadata; document every remaining Section 13 release blocker and do not publish.
- [X] T072 Confirm `package.json` has no new dependency, `docs/adr/0002-static-multi-page-routing.md` records its acceptance state, and no placeholder copy, asset, link, or "coming soon" panel remains in any release-rendered output or shipped asset. Pending approval records in `src/pages/product/` are intentional construction state and must remain unpublished, not be deleted to make this check pass.
- [X] T073 Record the Principle IX release check: perform Lighthouse or an equivalent measurement against the built preview (`npx vite preview`), or record the hosting/DEF-19 blocker that prevents it. Do not add a tool, CI gate, or dependency without approval, and do not report an unperformed result.
- [X] T074 Record the DEF-01/DEF-02 indexability decision and evidence for both product URLs, or record that the decision and evidence are still blocked. AC-049 and SC-007 remain unmet until this record exists; do not claim indexability from static HTML alone.
- [ ] T075 At publication time only, update each product HTML head together with its `PageMetadataRecord`: remove `noindex`, add the approved title, description, share metadata, and page-specific canonical when the base URL is approved, and verify the static head matches the runtime head. This task remains blocked until Walday and Walplay each have an owner-approved availability state from the D-012 vocabulary, a one-sentence description, an approved public destination or explicit confirmation that none exists (WLD-11/WLP-11), the required content approval record, an approved base URL, approved share metadata, and owner sign-off. It is not part of construction.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No implementation dependency. ADR 0002 must be accepted (T001 records the
  proposal and T072 records acceptance) before T028–T031 (route wiring and metadata wiring) and
  T060–T061 (`404.html` and its routing contract).
- **Foundational (Phase 2)**: Depends on Setup; blocks every user story.
- **User Stories (Phases 3–7)**: Depend on Foundational.
  - US1 and US2 are both P1; US1 delivers the page shell and should land first.
  - US3 and US4 depend on the US1 shell and US2 region integration pattern, not on each other.
  - US5 depends on US1 shell and `entities/product`; landing activation also depends on US2–US4
    being complete for a coherent published page, but its navigation logic is independently testable.
- **Polish (Phase 8)**: Depends on all selected stories.

### User Story Dependencies

- **US1 (P1)**: Starts after Phase 2. No dependency on another story. MVP.
- **US2 (P1)**: Starts after Phase 2 and shares `ProductPage` with US1; independently testable with
  approved capability fixtures.
- **US3 (P2)**: Starts after Phase 2; integrates after US2's region pattern but does not require
  US2 content.
- **US4 (P2)**: Starts after Phase 2; independent of US3.
- **US5 (P3)**: Starts after Phase 2 for catalog/chrome logic; completes after the product shell
  exists. Not-found behavior is independent of US2–US4 content.

### Within Each User Story

- Tests first; confirm they fail for the expected reason before implementation.
- Content records before presenters.
- Presenters before presenters tests pass and before sections.
- Sections before `ProductPage` integration.
- Story checkpoint before the next priority.

### Parallel Opportunities

- T002 and T003 can run in parallel (different design documents).
- T004, T007, T008, T009, T010, T013, T015, T016, and T017 touch different files and can be
  prepared in parallel where their imports are not yet required.
- Across stories, US2, US3, and US4 tests and section components touch different files and can run
  in parallel after the US1 shell exists.
- T052–T054 can be written in parallel before US5 implementation.
- T064–T068 are intentionally sequential because each may modify the same files.

---

## Parallel Example: User Story 1

```bash
Task: "Write introduction presenter tests in src/pages/product/model/presenters.test.ts"
Task: "Write ProductHero tests in src/pages/product/ui/sections/ProductHero.test.tsx"
Task: "Write ProductPage tests in src/pages/product/ui/ProductPage.test.tsx"
```

## Parallel Example: User Story 2

```bash
Task: "Implement ProductOverview in src/pages/product/ui/sections/ProductOverview.tsx"
Task: "Implement ProductFeatures in src/pages/product/ui/sections/ProductFeatures.tsx"
```

## Parallel Example: User Story 3

```bash
Task: "Implement ProductTechnical in src/pages/product/ui/sections/ProductTechnical.tsx"
Task: "Implement ProductProcess in src/pages/product/ui/sections/ProductProcess.tsx"
```

## Parallel Example: User Story 4

```bash
Task: "Write ProductLinks tests in src/pages/product/ui/sections/ProductLinks.test.tsx"
Task: "Extend link presenter tests in src/pages/product/model/presenters.test.ts"
```

## Parallel Example: User Story 5

```bash
Task: "Extend navigation contract tests in src/test/navigation-links.contract.test.tsx"
Task: "Write NotFoundPage tests in src/pages/not-found/ui/NotFoundPage.test.tsx"
Task: "Create landing card presenter tests in src/pages/home/model/presenters.test.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 Setup.
2. Complete Phase 2 Foundational, which does not depend on ADR acceptance.
3. Obtain ADR 0002 acceptance before route-wiring tasks T028–T031 and T060–T061.
4. Complete Phase 3 US1.
5. **STOP and VALIDATE**: Render both product fixtures and load both product URLs directly.
6. Do not publish: products remain `unpublished` with `noindex` and no landing link.

### Incremental Delivery

1. Setup + Foundational → shared chrome and identity ready.
2. US1 → direct product pages with honest introductions (MVP).
3. US2 → overview and honest capability states.
4. US3 → documented technical/process substance.
5. US4 → real project destinations.
6. US5 → portfolio navigation, sibling rules, and not-found.
7. Polish → canonical gates and recorded manual evidence.

### Parallel Team Strategy

1. Team completes Setup + Foundational together.
2. After US1 shell:
   - Developer A: US2 overview/features.
   - Developer B: US3 technical/process.
   - Developer C: US4 project links.
3. US5 navigation and landing integration after the shell and any approved regions needed for the
   review build.
4. Polish runs once the selected stories are complete.

---

## Notes

- `[P]` means different files and no dependency on an incomplete task.
- Tests must fail before implementation and must not lower coverage or suppress console warnings.
- Owner gates block publication and, for ADR 0002, route wiring (T028–T031, T060–T061); they do not
  authorize invented content or a different scope. Pending approval records are not placeholders to
  remove; only release-rendered placeholder copy is prohibited.
- No task adds a dependency, CMS, backend, router, SSG, i18n library, analytics, or new design token.
- Commit only when the owner explicitly authorizes it.
