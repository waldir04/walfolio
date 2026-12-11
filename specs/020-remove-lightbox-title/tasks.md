---

description: "Task list for removing the lightbox alt-derived title"
---

# Tasks: Remove Lightbox Alt-Derived Title

**Input**: Design documents from `/specs/020-remove-lightbox-title/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/lightbox-viewer.md, quickstart.md

**Tests**: Required. Constitution Principle VIII and the plan require regression tests; the tasks below add focused assertions to existing suites.

**Organization**: Tasks are grouped by user story. The change is one shared component, so the stories verify different guarantees of the same deletion.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: US1, US2, or US3 from spec.md
- Exact file paths are included in each task

## Path Conventions

Single-project web application at the repository root: `src/`, `specs/`, no `frontend/` or `backend/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Establish a green baseline before touching the shared viewer.

- [X] T001 Run the existing gallery/lightbox baseline and record the result: `npx vitest run src/features/product-gallery/ui/ImageLightbox.test.tsx src/features/product-gallery/ui/ProductGallery.test.tsx src/test/walday-gallery.contract.test.tsx src/test/walplay-gallery.contract.test.tsx src/test/accessibility.test.tsx`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Confirm the exact element and layout constraint before any edit. No code change.

**⚠️ CRITICAL**: Complete before user story work.

- [X] T002 Confirm in `src/features/product-gallery/ui/ImageLightbox.tsx` that the only visible alt render is the header `<p className="font-heading text-h6 text-navy-800">{image.alt}</p>`, and in `src/app/styles/global.css` that `.lightbox-layout` uses `grid-template-rows: auto minmax(0, 1fr) auto`. Record that the header row is `auto` and the position label keeps it non-empty.

**Checkpoint**: The deletion target and header behavior are confirmed.

---

## Phase 3: User Story 1 - Read the viewer without a repeated title (Priority: P1) 🎯 MVP

**Goal**: The open viewer no longer renders the image `alt` as visible text; the position label, image `alt`, and caption remain.

**Independent Test**: Open the viewer in `src/features/product-gallery/ui/ImageLightbox.test.tsx`; no visible text equals the image `alt`, the image is still found by its accessible name, the position label is present, and the caption is present.

### Tests for User Story 1

- [X] T003 [US1] Add regression assertions to `src/features/product-gallery/ui/ImageLightbox.test.tsx`: in both the default `fit` harness and the `width-scroll-zoom` `ScrollHarness`, opening the viewer yields `queryByText('Screenshot one')` of `null`, `getByRole('img', { name: 'Screenshot one' })` present, the position text present, and `Caption one` present. Run the file and confirm T003 fails before T004.

### Implementation for User Story 1

- [X] T004 [US1] Remove only the visible alt `<p>` from the header text column in `src/features/product-gallery/ui/ImageLightbox.tsx`, keeping the header wrapper, the position label, the zoom controls (Walplay only), and the close control. Re-run `npx vitest run src/features/product-gallery/ui/ImageLightbox.test.tsx` and confirm T003 passes.

**Checkpoint**: US1 is independently complete and testable.

---

## Phase 4: User Story 2 - Keep the accessible description and caption (Priority: P1)

**Goal**: The image `alt`, the dialog accessible name, the position announcement, and the caption remain intact; the grid captions are unchanged.

**Independent Test**: Run the accessibility and product-gallery suites; the dialog is still named, the image `alt` is exposed, no alt-derived visible text exists, and grid `figcaption` captions render.

### Tests for User Story 2

- [X] T005 [P] [US2] Extend the open-lightbox checks in `src/test/accessibility.test.tsx` to assert that, for the opened dialog, the dialog keeps its localized name, the image exposes a non-empty `alt`, `queryByText(altValue)` is `null`, and the caption is present; keep the existing `axe` assertion.
- [X] T006 [P] [US2] Add a regression assertion to `src/features/product-gallery/ui/ProductGallery.test.tsx` that each rendered `figure` still exposes a `figcaption` caption, proving the grid is unchanged.

**Checkpoint**: US2 is independently verifiable; no implementation task is needed because US1's deletion preserves these guarantees.

---

## Phase 5: User Story 3 - Keep the viewer consistent and fully operable (Priority: P2)

**Goal**: Locale switching, both products, supported widths, zoom, navigation, dismissal, focus, and scroll lock remain correct, and the title never returns.

**Independent Test**: Run the Walday and Walplay contract suites and the responsive suite; locale change updates localized text without a title, and zoom/focus/scroll checks pass.

### Tests for User Story 3

- [X] T007 [P] [US3] Add no-title and locale-switch regression assertions to `src/test/walplay-gallery.contract.test.tsx`: after switching EN → ES with the viewer open, the dialog keeps its Spanish name, the image `alt` is the Spanish value, `queryByText(altValue)` is `null`, and the caption/position remain.
- [X] T008 [P] [US3] Add no-title and locale-switch regression assertions to `src/test/walday-gallery.contract.test.tsx`, mirroring T007 for Walday's `fit` viewer.
- [X] T009 [US3] Extend `src/test/responsive.contract.test.tsx` to assert the open viewer shows the position label and no alt-derived visible text at the suite's widths, and that `data-lightbox-presentation` is unchanged per product.

### Verification for User Story 3

- [X] T010 [US3] Re-run `npx vitest run src/test/walday-gallery.contract.test.tsx src/test/walplay-gallery.contract.test.tsx src/test/responsive.contract.test.tsx` and confirm zoom cycle/return-to-fit, previous/next, Escape, close, focus return, and background scroll lock/restore still pass.

**Checkpoint**: US3 is independently verifiable across both products, both locales, and the supported widths.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final gates, diff audit, and real-browser evidence.

- [X] T011 Run the canonical gates defined in `package.json`: `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`, `npm run build`.
- [X] T012 Perform the manual matrix in `specs/020-remove-lightbox-title/quickstart.md` for Walday and Walplay in EN/ES at 375×667, 768×900, 1024×900, 1280×900, and 1440×900; record unchecked widths as not checked.
- [X] T013 Capture real screenshots of the open viewer per the Visual Evidence section of `specs/020-remove-lightbox-title/quickstart.md` (Walday and Walplay, EN/ES, mobile and 1440×900, one Walplay long capture at 100% and 300%) and confirm the header contains only the position label and controls.
- [X] T014 Audit the final diff against `specs/020-remove-lightbox-title/contracts/lightbox-viewer.md` LT-10: confirm no change to image sources, dimensions, aspect ratios, publication state, metadata, catalog records, indexability, design tokens, dependencies, captions, `alt` text, or approved copy.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on T001; blocks user stories.
- **User Story 1 (Phase 3)**: Depends on T002; T003 before T004.
- **User Story 2 (Phase 4)**: Depends on T004 because the assertions describe the post-removal state. T005 and T006 can run in parallel.
- **User Story 3 (Phase 5)**: Depends on T004. T007 and T008 can run in parallel; T009 follows the component change; T010 runs after T007–T009.
- **Polish (Phase 6)**: Depends on all stories.

### User Story Dependencies

- **US1 (P1)**: No dependency on other stories; delivers the MVP.
- **US2 (P1)**: Verifies US1's accessibility and caption preservation; no separate implementation.
- **US3 (P2)**: Verifies consistency and operability of the same deletion.

### Parallel Opportunities

- T005 (accessibility suite) and T006 (product gallery suite) touch different files.
- T007 (Walplay contract) and T008 (Walday contract) touch different files.
- T011 and T012–T014 are sequential with respect to the final code state.

---

## Parallel Example: User Story 2

```bash
# After the title removal (T004):
Task: "Extend open-lightbox assertions in src/test/accessibility.test.tsx"
Task: "Add grid caption regression in src/features/product-gallery/ui/ProductGallery.test.tsx"
```

## Parallel Example: User Story 3

```bash
# After the title removal (T004):
Task: "Add no-title locale assertions in src/test/walplay-gallery.contract.test.tsx"
Task: "Add no-title locale assertions in src/test/walday-gallery.contract.test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. T001 baseline.
2. T002 confirm target.
3. T003 add failing regression assertions.
4. T004 remove the visible alt heading.
5. **STOP and VALIDATE**: run `ImageLightbox.test.tsx` and inspect the open viewer.

### Incremental Delivery

1. US1 — the fix and its unit regression.
2. US2 — accessibility, dialog name, image `alt`, caption, and grid caption guarantees.
3. US3 — locale, product, width, zoom, focus, and scroll guarantees.
4. Polish — canonical gates, manual matrix, visual evidence, diff audit.

---

## Notes

- Only one production file changes: `src/features/product-gallery/ui/ImageLightbox.tsx`.
- Do not add tokens, dependencies, copy, captions, `alt` edits, or data changes.
- Tests must fail before T004 and pass after it.
- Do not commit automatically; commits require explicit owner authorization.
