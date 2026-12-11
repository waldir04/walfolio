---

description: "Task list for Walday and Walplay product detail consistency and polish"
---

# Tasks: Walday and Walplay Product Detail Consistency and Polish

**Input**: Design documents from `/specs/011-product-detail-consistency/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Required. The spec, plan, and contracts mandate Vitest/RTL contract and behavior tests
(Principle VIII). Write or update tests first and confirm they fail before implementation.

**Organization**: Tasks are grouped by user story. US1 and US2 are both P1; US3 is P2; US4 is P3.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: US1, US2, US3, US4 (omitted for Setup, Foundational, and Polish)
- All paths are repository-root relative. The app lives at the repository root.

---

## Phase 1: Setup (Baseline Verification)

**Purpose**: Confirm the approved toolchain and a green baseline before changing behavior.

- [X] T001 Confirm Node.js 26 LTS from `.nvmrc` and install locked dependencies with `npm ci` at the repository root.
- [X] T002 [P] Run `npm run test` on the untouched tree and record the baseline result (no source edits yet).
- [X] T003 [P] Run `npm run lint`, `npm run format:check`, `npm run typecheck`, and `npm run build` to confirm the current tree passes the canonical script contract.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared copy, localization, and paragraph infrastructure required across stories.

**⚠️ CRITICAL**: No user story work begins until this phase is complete.

- [X] T004 [P] Add the new English leaves to `src/shared/i18n/en.ts`: `product.linkCards.github.label` = "GitHub", `product.linkCards.github.description` = "Explore the source code and development history.", `product.linkCards.demo.label` = "Live Demo", `product.linkCards.demo.description` = "Explore the deployed application.", plus `walday.process.intro` and `walday.ecosystem` verbatim from spec §8.2 and §8.3 English.
- [X] T005 [P] Add equivalent Spanish leaves to `src/shared/i18n/es.ts` (`product.linkCards.*` using "Demo en vivo" / "Explora la aplicación desplegada."; `walday.process.intro` and `walday.ecosystem` verbatim from spec §8.2/§8.3 Spanish) and list every new Spanish leaf in `approvedSpanishStructuralKeys`; keep "GitHub" untranslated.
- [X] T006 [P] Add `src/pages/product/model/paragraphs.ts` exporting a helper that splits a resolved string on two or more newlines, trims each block, drops empty blocks, and returns `readonly string[]`; add unit coverage in `src/pages/product/model/paragraphs.test.ts`.
- [X] T007 Confirm `src/shared/i18n/translation-inventory.test.ts` passes with no new fallback key in its inline snapshot; update the snapshot only if it legitimately reflects approved Spanish leaves (never to mask an English fallback).

**Checkpoint**: Shared copy and paragraph infrastructure ready.

---

## Phase 3: User Story 1 - Recognize and open project destinations consistently (Priority: P1) 🎯 MVP

**Goal**: Both product pages render the shared Project Links card pattern (GitHub mark, "GitHub"
label, localized description, external-link indicator) as one keyboard-operable link per card that
opens the correct repository in a new tab.

**Independent Test**: Open `/products/walday`, `/es/products/walday`, `/products/walplay`,
`/es/products/walplay`; verify card anatomy, GitHub destination, new-tab `rel` safety, accessible
name plus `aria-describedby` description, keyboard focus/activation, no Live Demo card, and
long-Spanish wrapping at 375/768/1024/1280/1440 px.

### Tests for User Story 1 (write first, confirm they fail) ⚠️

- [X] T008 [P] [US1] Add `src/test/project-link-card.contract.test.tsx` covering one `<a>` per card, `data-project-link-card`, `aria-label` with project + label + new-context, `aria-describedby` resolving to the visible description, hidden icon/indicator, no visible kind label, no nested interactive control, exact href per product, both products and both locales, and `target`/`rel` only for external new-context links.
- [X] T009 [P] [US1] Update `src/test/walday-links.contract.test.ts` from the `toProjectLinkViews`/kind-label assertions to `toProductionLinkRows` card anatomy and the exact `https://github.com/waldir04/walday` destination, while preserving the pending-demo gating assertions.
- [X] T010 [P] [US1] Update `src/test/walplay-links-publication.contract.test.ts` to assert the shared card pattern with `https://github.com/waldir04/walplay` and the unchanged publication/demo-omission gates.
- [X] T011 [P] [US1] Update `src/test/walday-production-gating.contract.test.tsx`, `src/test/production-gating.contract.test.tsx`, and `src/pages/product/ui/ProductPage.test.tsx` so link assertions target the GitHub card label/name and href while preserving approved/pending/verification and publication gating.
- [X] T012 [P] [US1] Update `src/pages/product/ui/sections/ProductLinks.test.tsx` for the card grid using `toProductionLinkRows` for production rows, one `li` per card, `#links`/heading retention, and the dashed non-link preview example card retaining `data-link-example="true"`.

### Implementation for User Story 1

- [X] T013 [US1] Extend the `ProjectLink` type in `src/pages/product/model/content.ts` with optional `cardLabelKey` and `descriptionKey` (`TranslationKey | null`) and set them (GitHub for source, Demo for pending demo) on `walday-link-source`, `walday-link-demo`, `walplay-link-source`, `walplay-link-demo`; keep `labelKey` kind labels intact and leave `href`/`approval`/`lastVerified` unchanged.
- [X] T014 [P] [US1] Add decorative `GitHubIcon` and `ExternalLinkIcon` inline SVGs to `src/shared/ui/icons.tsx` following the existing 24×24 `aria-hidden`/`focusable="false"` conventions.
- [X] T016 [US1] Write and confirm failing before T015: update `src/pages/product/model/presenters.test.ts` for card-label precedence, icon selection, accessible-name composition, and description resolution.
- [X] T015 [US1] Add `ProjectLinkCardView` (`cardLabel`, `description`, `icon`, `projectName`, `accessibleName`) and extend `ProjectLinkRow` `status: 'link'` with the card fields in `src/pages/product/model/presenters.ts`; implement label precedence `cardLabelKey → displayLabelKey → labelKey` and description resolution, keeping approval/destination/verification gating unchanged and leaving `ProjectLinkView` for process artifacts.
- [X] T017 [US1] Thread project name/context and resolved card views through `src/pages/product/model/pageView.ts` so card accessible names use the active-locale viewed product name; keep the section order and existing `#links` position.
- [X] T018 [US1] Create `src/pages/product/ui/sections/ProductLinkCard.tsx` as a presentational, arrow-function component: one native `<a>`, `aria-label`, `aria-describedby` to the visible description, `aria-hidden` icon/indicator, existing semantic tokens (`rounded-card`, `border-border-subtle`, `bg-(--surface-section-white)`, `shadow-small`, `layout-target-min`, focus outline), and `target="_blank"`/`rel="noopener noreferrer"`/`data-external` only for external new-context links. Add `pages/product/ui/sections/ProductLinkCard.tsx` to the `targetSources` list in `src/test/target-size.contract.test.ts`.
- [X] T019 [US1] Rewrite `src/pages/product/ui/sections/ProductLinks.tsx` to render a one-column/two-column card grid from `ProductLinkCard` and the dashed non-link preview example card; render no `kindLabel` inside the card; keep `data-link-example="true"` on the preview example; keep `id="links"`, `product.linksHeading`, and the section position; omit only when no card and no example exists.
- [X] T020 [US1] Update `src/preview/model/previewProductPage.ts` so preview `status: 'example'` rows compile against the card row shape and render as dashed non-link cards with the review marker, `data-link-example="true"`, and no `href`/button/`aria-disabled`.
- [X] T021 [US1] Update typed fixtures under `src/test/fixtures/` for the new link card fields and descriptions so contract tests compile without weakening assertions.

**Checkpoint**: Project Links cards work independently on both pages and locales.

---

## Phase 4: User Story 2 - Inspect Walday screenshots with Walplay zoom (Priority: P1)

**Goal**: Walday adopts the already-approved `width-scroll-zoom` viewer (width fit, internal
scroll, 100/200/300% zoom, return-to-fit) with no change to Walplay or the shared viewer.

**Independent Test**: Open each Walday screenshot, cycle 100→200→300→fit, scroll long captures,
navigate images, close via Escape and the close control, and confirm aspect ratio, scroll lock,
focus return, and zoom reset at all five widths; confirm Walplay behavior is unchanged.

### Tests for User Story 2 (write first, confirm they fail) ⚠️

- [X] T022 [P] [US2] Update `src/test/walday-gallery.contract.test.tsx` from the fitted-only expectation to `width-scroll-zoom`, opening each of the four Walday screenshots and asserting the dialog exposes enlarge/return-to-fit/scroll-region controls, enlarge is disabled at 300%, zoom resets to fit on image change and on reopen, and focus/background-scroll restoration works on Escape and the close control.
- [X] T023 [P] [US2] Extend `src/test/accessibility.test.tsx` so the open Walday zoom dialog is axe-checked with zoom controls and the focusable scroll region present.

### Implementation for User Story 2

- [X] T024 [US2] Change only Walday's `galleryPresentation` to `'width-scroll-zoom'` in `src/pages/product/model/content.ts`; do not modify `ImageLightbox.tsx`, `ProductGallery.tsx`, gallery order, Walplay, or the Masonry composition.
- [X] T025 [US2] Add/confirm regression assertions in `src/test/walplay-gallery.contract.test.tsx` and `src/features/product-gallery/ui/ProductGallery.test.tsx` that Walplay remains `'width-scroll-zoom'` and the preview/fitted mode remains `'fit'`; existing Walplay Masonry tests must still pass.

**Checkpoint**: Walday and Walplay viewers behave identically; preview stays fitted.

---

## Phase 5: User Story 3 - Explore the Wal ecosystem from Walday (Priority: P2)

**Goal**: Both pages render the shared Explore Wal Ecosystem region; Walday gains the approved
five-paragraph copy, both render copy-only while products are unpublished, and no self-link or
unpublished link appears.

**Independent Test**: Open both pages in both locales; verify `#sibling`/`sibling-heading` after
Project Links, Walday-specific copy naming Walday/Walplay/Walfolio, Walplay copy unchanged,
copy-only state, no self-link, no unpublished link, and preserved paragraph breaks.

### Tests for User Story 3 (write first, confirm they fail) ⚠️

- [X] T026 [P] [US3] Add ecosystem assertions to `src/test/walday-content.contract.test.tsx` and update `src/test/navigation-links.contract.test.tsx` for the copy-only region and sibling-link gating: approved Walday copy in both locales, five paragraph blocks, `#sibling`/`sibling-heading` after Project Links and before the footer, Walplay copy unchanged, no self-link, and no unpublished-project link. (T026 runs before T030; both edit `walday-content.contract.test.tsx`.)
- [X] T027 [P] [US3] Update `src/pages/product/ui/sections/ProductSiblingNav.test.tsx` for paragraph-block rendering, the copy-only state, and omission of the sibling link when unpublished.

### Implementation for User Story 3

- [X] T028 [US3] Set Walday's `ecosystem` in `src/pages/product/model/content.ts` to the approved `walday.ecosystem` `LocalizedCopy` (approved 2026-12-07); leave Walplay's ecosystem record byte-for-byte unchanged.
- [X] T029 [US3] Update `src/pages/product/ui/sections/ProductSiblingNav.tsx` to render the resolved ecosystem copy as paragraph blocks via the T006 helper (before/without a sibling link), preserving the existing measure/typography classes on each paragraph or wrapper, keeping `id="sibling"`, `sibling-heading` H2, shared component use, and `getPublishedSibling` gating that omits unavailable destinations entirely. Walplay's text strings remain byte-for-byte unchanged.

**Checkpoint**: Ecosystem region renders on both pages; copy-only state is correct.

---

## Phase 6: User Story 4 - Consistent process introduction (Priority: P3)

**Goal**: Walday gains the approved three-paragraph process introduction before its existing
stages; Walplay's introduction and all stages stay unchanged.

**Independent Test**: Open both pages in both locales; verify Walday's introduction precedes the
first `<ol>` item as three `<p>` blocks matching spec §8.2, Walplay's intro/stages are unchanged,
and no stage title, body, order, or count changed.

### Tests for User Story 4 (write first, confirm they fail) ⚠️

- [X] T030 [US4] Add process-introduction assertions to `src/test/walday-content.contract.test.tsx`: three paragraph blocks, preceding the first stage, exact spec §8.2 English and Spanish. (Same file as T026; run after it.)
- [X] T031 [P] [US4] Update `src/pages/product/ui/sections/ProductProcess.test.tsx` for the `data-process-intro="true"` wrapper that replaces the current single `<p>`, renders multiple `<p>` blocks before the `<ol>`, and is omitted when `null`.

### Implementation for User Story 4

- [X] T032 [US4] Set Walday's `processIntro` in `src/pages/product/model/content.ts` to the approved `walday.process.intro` `LocalizedCopy` (approved 2026-12-07); keep Walplay's `processIntro` and all stage records unchanged.
- [X] T033 [US4] Update `src/pages/product/ui/sections/ProductProcess.tsx` to replace the current single `<p data-process-intro="true">` with a wrapper, split the resolved intro via the T006 helper, render one `<p>` per block inside it before the `<ol>`, and preserve the existing intro spacing/typography classes; do not change stage rendering.

**Checkpoint**: All four stories work independently.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, evidence capture, and scope-integrity confirmation.

- [X] T034 [P] Re-run `npm run test` and confirm zero unexpected warnings, no unhandled rejections, and that Walplay gallery/Masonry and publication contracts still pass.
- [X] T035 Run `npm run lint`, `npm run format:check`, `npm run typecheck`, and `npm run build` (including `scripts/check-dist.mjs`); report real results and never claim a skipped or failed check passed.
- [X] T036 Perform manual validation at 375, 768, 1024, 1280, and 1440 px in both locales: keyboard-only card activation/focus, screen-reader card name+description, zoom via touch and keyboard, reduced-motion, background-scroll lock/restore, focus return, and paragraph breaks; document any width or AT combination not checked.
- [X] T037 Capture real screenshots/recordings from the running implementation (`npm run dev`) as evidence; never use design references or mockups as proof and do not describe Proposed responsive behavior as verified.
- [X] T038 Verify no out-of-scope changes: both products remain `unpublished`, metadata `pending`/`noindex`, canonical/`hreflang`/routes/prerender untouched, no Home/case-study/gallery-layout changes, no new dependency/token, and no edits to `docs/product-overview.md`, `docs/design/*`, or the constitution.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; establishes the green baseline.
- **Foundational (Phase 2)**: Depends on Setup; BLOCKS all user stories (shared copy + paragraph helper).
- **US1 (Phase 3)** and **US2 (Phase 4)**: Both P1; after Foundational; independent of each other.
- **US3 (Phase 5)**: P2; after Foundational; independent of US1/US2/US4.
- **US4 (Phase 6)**: P3; after Foundational; independent, but T030 shares `walday-content.contract.test.tsx` with T026 and must run after it.
- **Polish (Phase 7)**: After all desired stories complete.

### Within Each Story

- Tests first and failing before implementation.
- Types → resolution → presentational component → section wiring (US1), with T016 authored and failing before T015.
- Content flag after contract test update (US2).
- Content record → section rendering (US3, US4).

### Parallel Opportunities

- T002/T003 baseline checks; T004/T005/T006 foundational files.
- All US1 test tasks T008–T012 touch distinct files.
- T014 (icons) is parallel with T013/T015 content/presenter edits.
- US2 T022/T023 are parallel.
- US3 T026/T027 and US4 T031 are parallel across distinct files; T030 follows T026.
- Once Foundational completes, US1, US2, US3, and US4 can be assigned to different developers.

---

## Parallel Example: User Story 1

```bash
# Tests (distinct files):
Task: "Add src/test/project-link-card.contract.test.tsx"
Task: "Update src/test/walday-links.contract.test.ts"
Task: "Update src/test/walplay-links-publication.contract.test.ts"
Task: "Update src/test/walday-production-gating.contract.test.tsx"
Task: "Update src/pages/product/ui/sections/ProductLinks.test.tsx"

# Implementation starting points (distinct files):
Task: "Extend ProjectLink type/records in src/pages/product/model/content.ts"
Task: "Add GitHubIcon/ExternalLinkIcon in src/shared/ui/icons.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Complete Phase 1 (Setup) and Phase 2 (Foundational).
2. Complete Phase 3 (US1) — the shared Project Links card pattern.
3. STOP and VALIDATE US1 independently.
4. US2 is a P1 data-flag change (T024) that can ship alongside US1 with minimal extra cost.

### Incremental Delivery

1. Setup + Foundational → shared copy and paragraph infrastructure ready.
2. US1 → validate → deliver the consistent card pattern (MVP).
3. US2 → validate → deliver Walday zoom parity (no viewer fork).
4. US3 → validate → deliver the ecosystem region.
5. US4 → validate → deliver the process introduction.
6. Polish → run canonical gates, manual/a11y validation, capture real evidence.

### Notes

- [P] = different files, no dependency on an incomplete task.
- [Story] maps each task to its user story for traceability.
- Verify tests fail before implementing; commit only with explicit authorization.
- Do not modify `docs/`, the constitution, publication state, metadata, or any out-of-scope page.
