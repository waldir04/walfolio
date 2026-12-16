---
description: "Task list for 022-live-demo-links"
---

# Tasks: Public Live Demo Links and Availability Status

**Input**: Design documents from `/specs/022-live-demo-links/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Required. FR-020 and research R6 require automated contract coverage; test tasks are included and MUST be written/updated before the corresponding implementation tasks.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Single project at repository root: `src/`, `docs/`, `specs/`
- Tests live under `src/**/*.test.ts(x)` and `src/test/*.contract.test.ts(x)`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Confirm prerequisite environment and baseline repository state; no new dependency or tooling is introduced.

- [x] T001 Verify Node.js 26 LTS, installed dependencies, branch `feat/022-live-demo-links`, and a baseline quality-gate run (`npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`) per `specs/022-live-demo-links/quickstart.md`; confirm no unrelated pending changes.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Capture pre-change invariants that later stories must preserve. No code infrastructure is added by this feature.

**⚠️ CRITICAL**: No user story edits should begin until this phase is complete.

- [x] T002 Confirm from `specs/022-live-demo-links/plan.md` that no new dependency, component, token, presenter, or route is required; record the baseline GitHub source link records (`walday-link-source`: `href` `https://github.com/waldir04/walday`, `lastVerified` `2026-12-04`; `walplay-link-source`: `href` `https://github.com/waldir04/walplay`, `lastVerified` `2026-12-07`) and baseline state of protected files `docs/product-overview.md`, `docs/design/*`, and `.specify/memory/constitution.md` for FR-013/FR-019 verification.

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - See accurate availability status for both products (Priority: P1) 🎯 MVP

**Goal**: Home ecosystem cards, product detail pages, and sibling navigation show **Available** (EN) / **Disponible** (ES) for Walplay and Walday from the shared product catalog, with zero **Functional prototype** / **Prototipo funcional** presentations.

**Independent Test**: Render Home (`App`) and `ProductPage` for both products in both locales and confirm the status equals the catalog resolution (`ecosystem.availability.available`), sibling navigation matches, and no production surface renders `Functional prototype` or `Prototipo funcional`.

### Tests for User Story 1 (write FIRST, ensure they FAIL before implementation) ⚠️

- [x] T003 [P] [US1] Update `src/entities/product/model/catalog.test.ts`: assert both products have `statusKey: 'ecosystem.availability.available'`, `publication: 'published'`, approval `{ status: 'approved', approvalReference: 'D-025', notes: null }`, and preserve catalog order `walplay`, `walday`.
- [x] T004 [P] [US1] Update `src/test/ecosystem.contract.test.tsx`: render Home in `en` and `es`; assert both ecosystem cards show `Available` / `Disponible` and the section contains neither `Functional prototype` nor `Prototipo funcional`.
- [x] T005 [P] [US1] Update `src/pages/home/model/content.test.ts`: replace `ecosystem.availability.functionalPrototype` expectations with `ecosystem.availability.available` for catalog-derived home entries.
- [x] T006 [P] [US1] Update `src/pages/home/model/presenters.test.ts`: update the fixture and expectation so catalog status resolves to `Available` (EN) / `Disponible` (ES) via `ecosystem.availability.available`.
- [x] T007 [US1] Create `src/test/live-demo-links.contract.test.tsx` with the US1 status block: render Home and `ProductPage` for `walday` and `walplay` in both locales; assert status equals the catalog resolution (`Available` / `Disponible`), sibling navigation uses matching wording, and no surface renders `Functional prototype` or `Prototipo funcional`.

### Implementation for User Story 1

- [x] T008 [US1] Update `src/entities/product/model/catalog.ts`: set both product records' `statusKey` to `'ecosystem.availability.available'`, change `approval` to `approved('D-025')` ({ `status: 'approved'`, `approvalReference: 'D-025'`, `notes: null` }), and update the catalog comment to reference D-025; keep order Walplay then Walday and `publication: 'published'`.
- [x] T009 [P] [US1] Update `src/preview/model/previewProductContent.ts`: change review-fixture status literals from `Functional prototype` / `Prototipo funcional` to `Available` / `Disponible`, preserving the review marker and preview isolation.

**Checkpoint**: User Story 1 is fully functional and testable independently.

---

## Phase 4: User Story 2 - Open the live demo of each product from its detail page (Priority: P2)

**Goal**: Each product detail page in both locales renders exactly two approved project link cards in order GitHub then Live Demo; the Live Demo card opens the exact owner-approved destination for that product in a new context with safe opener isolation, localized labels/descriptions/accessible names, and never appears outside product detail pages.

**Independent Test**: On each product detail page in both locales, confirm exactly two `data-project-link-card="true"` anchors ordered GitHub then Live Demo, correct localized copy and accessible names, exact destinations byte-identical across locales, `_blank`/`noopener noreferrer`, keyboard focusability with visible focus, unchanged GitHub metadata, and absence of the Live Demo card on Home and footer.

### Tests for User Story 2 (write FIRST, ensure they FAIL before implementation) ⚠️

- [x] T010 [P] [US2] Update `src/test/project-link-card.contract.test.tsx`: assert exactly two cards in order GitHub then Live Demo, localized labels and descriptions (`Live Demo` / `Explore the deployed application.`; `Demo en vivo` / `Explora la aplicación desplegada.`), `aria-label` equals `${cardLabel}, ${productName}, ${common.externalNewContext}`, `aria-describedby` association, `target="_blank"`, `rel="noopener noreferrer"`, `data-external="true"`, and no placeholder/example element.
- [x] T011 [P] [US2] Update `src/test/walday-links.contract.test.ts`: assert `walday-link-demo` is approved with `href: 'https://walday.waldir04.workers.dev/'`, `lastVerified: '2026-12-15'`, approval ref `D-025`, `external: true`, `newContext: true`; keep `walday-link-source` unchanged; assert `getProduct('walday').approval.approvalReference === 'D-025'` and `statusKey === 'ecosystem.availability.available'`.
- [x] T012 [P] [US2] Update `src/test/walplay-links-publication.contract.test.ts`: assert `walplay-link-demo` is approved with `href: 'https://walplay.waldir04.workers.dev/'`, `lastVerified: '2026-12-15'`, approval ref `D-025`; assert `getProduct('walplay').statusKey === 'ecosystem.availability.available'` and approval ref `D-025`; keep existing readiness aggregate expectations unchanged.
- [x] T013 [P] [US2] Update `src/test/walday-content.contract.test.tsx`: replace pending-demo assertion with approved `walday-link-demo` assertions and confirm the detail page surfaces the Live Demo card without fabricated claims or placeholder content.
- [x] T014 [P] [US2] Update `src/test/walday-production-gating.contract.test.tsx`: replace "does not render demo/Available" expectations with positive approved Live Demo card and `Available` status assertions; keep planned capabilities as planned only, no fabricated proof, no English fallback in Spanish, and publication aggregate gating expectations.
- [x] T015 [US2] Extend `src/test/live-demo-links.contract.test.tsx` (depends on T007) with the US2 link block: on all four product detail page/locale combinations assert two cards ordered GitHub then Live Demo, exact approved URL byte-identical across locales with trailing slash and no locale parameter/path, correct localized label/description/accessible name and `aria-describedby`, native anchor keyboard focusability with existing focus outline, external new-context attributes, unchanged GitHub links, no cross-assignment between products, and absence of the Live Demo card on Home, footer, and other pages; assert no placeholder/disabled/coming-soon/dead demo link renders.

### Implementation for User Story 2

- [x] T016 [US2] Update `src/pages/product/model/content.ts`: replace both pending demo records with approved records — Walday `id: 'walday-link-demo'`, `kind: 'demo'`, `href: 'https://walday.waldir04.workers.dev/'`; Walplay `id: 'walplay-link-demo'`, `kind: 'demo'`, `href: 'https://walplay.waldir04.workers.dev/'`; both keep existing `labelKey`, `cardLabelKey`, `descriptionKey`, `external: true`, `newContext: true`, set `lastVerified: '2026-12-15'`, `approval: approved('D-025')`; leave both source records byte-identical; do not modify `presenters.ts`, `ProductLinkCard.tsx`, or `ProductLinks.tsx`. Post-implementation owner-approved adjustment: `presenters.ts` and `ProductLinkCard.tsx` were later updated only to resolve and render the inline `GlobeIcon` for demo links; `ProductLinks.tsx` remains unchanged.

**Checkpoint**: User Stories 1 and 2 both work independently.

---

## Phase 5: User Story 3 - Find accurate governance and content records for the approval (Priority: P3)

**Goal**: A new decision record D-025 documents the owner approval for both demo URLs, verification date, shared-URL-per-locale rule, and Available status while preserving D-012's vocabulary and superseding D-018's status clause; the three content documents are updated without stale pending-demo/functional-prototype guidance and without adding completeness or production claims.

**Independent Test**: Read `docs/decisions/D-025-live-demo-links-and-availability-status.md` and the three `docs/content/` documents and verify they contain the approved URLs, `2026-12-15`, Available/Disponible, same-URL language rule, D-012 reference, D-018 supersession, and zero stale pending-demo/functional-prototype instructions, while preserving evolving-product narrative and implemented-vs-planned distinctions.

### Tests for User Story 3 (write FIRST, ensure they FAIL before implementation) ⚠️

- [x] T017 [US3] Extend `src/test/live-demo-links.contract.test.tsx` (depends on T015) to read `docs/decisions/D-025-live-demo-links-and-availability-status.md` and the three `docs/content/` documents via Node `fs`; assert both exact URLs, `2026-12-15`, `Available`, `Disponible`, same-URL language rule, D-012 reference, D-018 supersession statement, and absence of stale phrases "live demo will be added", "pendiente de despliegue", "keep the live demo pending", "evolving functional prototype", and "prototipo funcional en evolución".

### Implementation for User Story 3

- [x] T018 [US3] Create `docs/decisions/D-025-live-demo-links-and-availability-status.md` in the existing ADR table format (Status: Accepted (owner decision), Date: 2026-12-15, Owner: Walfolio owner, Related: D-012; D-018; content docs; this spec; catalog/content modules) recording the owner approval for `https://walplay.waldir04.workers.dev/` and `https://walday.waldir04.workers.dev/`, verification on `2026-12-15`, same URL for both locales with no locale parameters/localized paths and no language-control claim, move of both products to `Available` / `Disponible` under D-012's three-state vocabulary without feature-completeness/production-readiness claims, supersession of D-018 decision 1 and its catalog approval reference while D-018 order/publication remain, consequences, scope boundaries, and references.
- [x] T019 [P] [US3] Update `docs/content/walday-content-v1.md`: §9 Project Links states `https://walday.waldir04.workers.dev/` active/verified `2026-12-15` and shared-URL language behavior; Publication Readiness Project Links row becomes ready/approved with GitHub + Live Demo verified and product presentation reflects Available status; Implementation Notes replace "Keep the live demo pending until a real deployment is available." with approved Live Demo card alongside GitHub using the Project Link Card and replace functional-prototype presentation guidance with evolving product under Available status without completeness/production-readiness implication; preserve evolving narrative and implemented-vs-planned distinctions.
- [x] T020 [P] [US3] Update `docs/content/walplay-content-en-v1.md`: §9 Project Links states `https://walplay.waldir04.workers.dev/` active/verified `2026-12-15` and shared-URL language behavior; Publication Readiness Project Links row becomes ready/approved with GitHub + Live Demo verified and product presentation reflects Available status; Implementation Notes replace pending-demo guidance with approved Live Demo card alongside GitHub using the Project Link Card and replace "evolving functional prototype" presentation requirement with evolving product under Available status without completeness/production-readiness implication; preserve evolving narrative and implemented-vs-planned distinctions.
- [x] T021 [P] [US3] Update `docs/content/walplay-content-es-v1.md`: §9 Enlaces del proyecto states `https://walplay.waldir04.workers.dev/` active/verified `2026-12-15` and shared-URL language behavior; Preparación para la publicación Enlaces del proyecto row becomes ready/approved with GitHub + Live Demo verified and product presentation reflects Disponible status; Notas de implementación replace pending-demo guidance ("pendiente de despliegue") with approved Demo en vivo card alongside GitHub using the existing Project Link Card and replace functional-prototype presentation guidance ("prototipo funcional en evolución") with evolving product under Disponible status without completeness/production-readiness implication; preserve evolving narrative and implemented-vs-planned distinctions.

**Checkpoint**: All user stories are independently functional and verifiable.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Full quality gates, protected-file verification, and manual built-site validation.

- [x] T022 Run the complete quality gates from `specs/022-live-demo-links/quickstart.md` (`npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, `npm run build`) and focused contract suites; fix any failure. Confirm `docs/product-overview.md`, `docs/design/*`, and `.specify/memory/constitution.md` are unmodified and no new dependency, route, token, metadata, canonical, `hreflang`, sitemap, or prerender output appears in the diff.
- [x] T023 Perform manual built-site verification per quickstart §4 across supported widths and both locales: Home `/` and `/es/` status and absence of Live Demo cards; `/products/walday` and `/products/walplay` plus Spanish routes show two cards GitHub then Live Demo targeting exact approved URLs; keyboard-only focus visibility for each Live Demo card; new-context behavior; footer absence; sibling navigation status consistency; confirm no visual/layout regression and no new design tokens or component patterns.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - starts immediately.
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
- **User Stories (Phase 3+)**: Depend on Foundational completion.
  - US1 can start immediately after Phase 2.
  - US2 can start after US1 or alongside it by different workers, but its test updates touch shared files after US1's catalog change is understood; recommended order US1 → US2 → US3.
  - US3 can start after Phase 2 for documentation edits, but its contract test task depends on the consolidated file from US1/US2.
- **Polish (Phase 6)**: Depends on all user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: No dependencies on other stories. T007 creates the consolidated contract test; T009 is independent of T008.
- **User Story 2 (P2)**: Records depend on catalog approval `D-025` from US1; T015 depends on T007 (same file). Implementation T016 depends on US1 status/approval context but is otherwise independent.
- **User Story 3 (P3)**: Documentation edits T018–T021 are independent of code; T017 depends on T015 (same consolidated test file) and asserts the documentation content.

### Within Each User Story

- Tests MUST be written/updated and FAIL before implementation.
- Record/model changes before rendered-surface assertions pass.
- Keep presenters and presentational components unchanged, except the post-implementation owner-approved `GlobeIcon` branch for demo links noted below.
- Story complete before moving to next priority, or parallelize by file ownership.

### Parallel Opportunities

- T003, T004, T005, T006 are different files and can run in parallel in US1.
- T009 runs in parallel with T008 after T003–T007 are written.
- T010, T011, T012, T013, T014 are different files and can run in parallel in US2 after US1 implementation.
- T018, T019, T020, T021 are different files and can run in parallel in US3.
- T007 → T015 → T017 are sequential because they extend the same consolidated contract file.

---

## Parallel Example: User Story 1

```bash
# Launch the story tests together:
Task: "Update src/entities/product/model/catalog.test.ts status/approval assertions"
Task: "Update src/test/ecosystem.contract.test.tsx Available/Disponible assertions"
Task: "Update src/pages/home/model/content.test.ts status expectations"
Task: "Update src/pages/home/model/presenters.test.ts status expectations"
```

## Parallel Example: User Story 2

```bash
# Launch the existing contract test updates together:
Task: "Update src/test/project-link-card.contract.test.tsx for two ordered cards"
Task: "Update src/test/walday-links.contract.test.ts for approved demo"
Task: "Update src/test/walplay-links-publication.contract.test.ts for approved demo"
Task: "Update src/test/walday-content.contract.test.tsx for approved demo rendering"
Task: "Update src/test/walday-production-gating.contract.test.tsx for demo/Available"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: User Story 1 (status becomes Available/Disponible everywhere via the shared catalog).
4. **STOP and VALIDATE**: Confirm Home, detail pages, and sibling navigation show Available/Disponible with zero Functional prototype wording.
5. This is the smallest independently valuable increment; note the spec's primary trust signal is status accuracy.

### Incremental Delivery

1. Setup + Foundational → baseline ready.
2. US1 → status vocabulary accurate and consistent → independently validated (MVP).
3. US2 → Live Demo cards appear on detail pages only, with exact URLs and accessible external behavior → independently validated.
4. US3 → decision record and content documents align with the approval → independently validated.
5. Polish → full quality gates and manual built-site verification.

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together.
2. Developer A: User Story 1 (catalog + home/status tests).
3. Once US1 merges/stabilizes, Developer B: User Story 2 (content records + link tests).
4. Developer C: User Story 3 documentation edits in parallel, then consolidated documentation test after US2's test extension; ensure single-file ownership of `src/test/live-demo-links.contract.test.tsx`.

---

## Notes

- [P] tasks = different files, no dependencies.
- [Story] label maps each task to its spec user story.
- Tests are required by FR-020; update stale assertions that encode the prior D-018 pending-prototype state.
- No `any`, assertions, or compiler suppressions; zero unexpected warnings.
- Do not modify `docs/product-overview.md`, `docs/design/*`, or `.specify/memory/constitution.md`.
- Do not create commits, tags, or deployments; commit only with explicit user authorization.
- External URLs must remain byte-identical in both locales with trailing slash; no locale parameters or localized paths.
- Keep `ProductLinks.tsx` unchanged.
- Post-implementation owner-approved adjustment: the Live Demo card destination icon uses the inline
  `GlobeIcon` from `src/shared/ui/icons.tsx`, resolved as `'globe'` in `presenters.ts` and rendered
  by `ProductLinkCard.tsx`; contract §4, plan, research, and the affected tests were updated
  accordingly.
