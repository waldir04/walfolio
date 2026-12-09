---

description: "Task list for Walfolio Home Page Updates"
---

# Tasks: Walfolio Home Page Updates

**Input**: Design documents from `/specs/012-walfolio-home-updates/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Included. The specification requires test updates and new behavior tests (FR-222, FR-224;
plan §7). Existing guards MUST NOT be deleted, skipped, or weakened; only assertions for approved
behavior changes may be updated.

**Organization**: Tasks are grouped by user story so each story can be implemented and verified
independently. All content strings come verbatim from `docs/content/home-content-v1.md`; product card
summaries come from the Walday/Walplay content documents. Engineering MUST NOT translate, paraphrase,
or invent copy.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: User story label (US1–US6) only on story-phase tasks
- Every task names the exact file path it changes or verifies

## Path Conventions

Single React/Vite project at the repository root: `src/`, `tests are colocated as *.test.*`, `public/`,
`docs/`, `specs/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Governance records, approved dependency, and the required asset filename correction.
These unblock all later work and MUST come first (research R-001, R-004; plan §1).

- [X] T001 Create the product status/publication decision record in `docs/decisions/D-018-home-product-status-and-publication.md` stating OD-04: Walplay then Walday, both `ecosystem.availability.functionalPrototype`, catalog `publication: published`, approval reference `D-018`, detail pages approved for linking; explicitly separate the catalog publish flag from the derived `releaseReady` metadata/hosting aggregate and supersede D-012 decisions 5–7 for these two products only.
- [X] T002 Create the Life content supersession decision record in `docs/decisions/D-019-life-outside-code-content-supersession.md` stating OD-03: the v1 three-paragraph copy, `Mi vida fuera del código` heading, September 19, 2026 fact, three-month adoption age, photograph, and alt text supersede D-007 copy/facts; note the D-007 70-word limit is superseded and the section implementation remains preserved.
- [X] T003 Rename `public/images/home/life-outside-code..jpeg` (duplicate dot) to the canonical `public/images/home/life-outside-code.jpeg` without substituting or re-encoding another image.
- [X] T004 Add `lucide-react` as the only new runtime dependency in `package.json` and update `package-lock.json`; record in the task notes that it is approved solely by OD-05 for the six named icons.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared primitives and record-shape extensions consumed by multiple user stories.
**CRITICAL**: No user story work may begin until this phase is complete.

- [X] T005 [P] Create `src/shared/lib/paragraphs.ts` by moving the behavior-identical `splitParagraphs` from `src/pages/product/model/paragraphs.ts`; update imports in `src/pages/product/ui/sections/ProductProcess.tsx` and `src/pages/product/ui/sections/ProductSiblingNav.tsx`, and move/update `src/pages/product/model/paragraphs.test.ts` to `src/shared/lib/paragraphs.test.ts` without changing behavior.
- [X] T006 [P] Add `src/shared/config/contact.ts` exporting the three immutable destinations (Email `mailto:waldir04@gmail.com`, LinkedIn `https://www.linkedin.com/in/waldirmartinez`, GitHub `https://github.com/waldir04`) with label key, external/new-context flags, and `'primary' | 'complementary'` rank, plus a type for consumers.
- [X] T007 Extend the `Asset` type in `src/pages/home/model/content.ts` with `src: string | null` and `srcByLocale: Readonly<Record<Locale, { src: string; aspectRatio: string }>> | null`; update `resolveAssetView` in `src/pages/home/model/presenters.ts` to resolve `srcByLocale?.[locale].src ?? src` and the matching aspect ratio while keeping pending assets as the existing placeholder.
- [X] T008 Extend record types and guards in `src/pages/home/model/content.ts`: add `CapabilityIconName = 'code-2' | 'blocks' | 'workflow' | 'test-tube' | 'gauge' | 'layers' | null` (replacing capability `icon: AssetRef`), add nullable `location` to `EmployerEntry`, make employer/project `startDate`/`endDate` optional, remove the date requirement from `canApproveEmployer` and `canApproveProject`, and preserve the four-employer/five-nested-project structural validators.

**Checkpoint**: Shared splitter, contact source, locale-aware assets, and extended record contracts exist. User stories can now proceed.

---

## Phase 3: User Story 1 — Understand who Waldir is and what he does (Priority: P1) 🎯 MVP

**Goal**: The Hero and About Me render the approved bilingual identity content, the portrait/photo
media, the discreet GitHub link, and the intentional text/photo alternation.

**Independent Test**: Load `/` and `/es/`; confirm the single H1 is the role title, both Hero
paragraphs, the portrait on the right (desktop), the GitHub icon link with an accessible name, and
four About paragraphs with a different photo on the left; no pending markers appear. (quickstart
Scenario 1)

### Tests for User Story 1 ⚠️

> Write these first and confirm they fail before implementing.

- [X] T009 [P] [US1] Update `src/pages/home/ui/sections/HeroSection.test.tsx` to assert the role-title H1, exactly two paragraph elements, portrait alt/loading, GitHub link name/target/`rel`, and that GitHub is not rendered as a primary action.
- [X] T010 [P] [US1] Update `src/pages/home/ui/sections/AboutSection.test.tsx` to assert exactly four ordered paragraphs, photo-left/text-right structure markers, and that the About photo differs from the Hero portrait.
- [X] T011 [P] [US1] Update `src/pages/home/model/content.test.ts` with Hero/About assertions: approved hero headline, two body leaves, four about leaves, approved portrait/photo assets, and no pending Hero/About records.
- [X] T012 [P] [US1] Update `src/pages/home/model/presenters.test.ts` to assert the Hero view exposes headline, two paragraphs, primary/secondary actions, GitHub target, and portrait; the About view exposes four paragraphs and a resolved photo.

### Implementation for User Story 1

- [X] T013 [US1] Add the approved Hero and About bilingual leaves to `src/shared/i18n/en.ts` and `src/shared/i18n/es.ts` (`hero.headline`, `hero.body`, `hero.githubLabel`, `hero.portraitAlt`, `about.heading`, `about.body`, `about.photoAlt`), include every new Spanish leaf in `approvedSpanishStructuralKeys`, and update `src/shared/i18n/translation-inventory.test.ts` deliberately.
- [X] T014 [US1] Fill the Hero and About records in `src/pages/home/model/content.ts`: headline key, two body leaves, portrait asset (`/images/home/hero-portrait.jpeg`, `1 / 1`, meaningful, eager), About photo asset (`/images/home/about-me.jpeg`, `3 / 4`, meaningful, lazy), alt keys, rights, approval references, and `source: 'approved'`.
- [X] T015 [US1] Update `src/pages/home/model/presenters.ts` to resolve the Hero view (headline, two paragraphs via `splitParagraphs`, primary/secondary actions, GitHub link, portrait) and the About view (four paragraphs, resolved photo) from the approved records.
- [X] T016 [US1] Add the Hero GitHub registry target to `src/pages/home/model/navigation.ts` for `https://github.com/waldir04` without adding it to the header navigation entries.
- [X] T017 [US1] Update `src/pages/home/ui/sections/HeroSection.tsx` to render the single H1 role title, both paragraph elements, the portrait on the right at desktop (text-first stacking on narrow widths), and the discreet `GitHubIcon` link with accessible name and 44 px target while preserving both existing in-page actions.
- [X] T018 [US1] Update `src/pages/home/ui/sections/AboutSection.tsx` to render the photo on the left and the four paragraphs on the right at desktop (readable stacking on narrow widths) using the existing section shell and `AssetSlot`.
- [X] T019 [US1] Wire the Hero/About resolved views in `src/pages/home/ui/HomePage.tsx` and remove any production pending markers for these two regions.

**Checkpoint**: US1 is independently verifiable in both locales; Hero and About are fully approved content.

---

## Phase 4: User Story 2 — Evaluate technical capabilities honestly (Priority: P1)

**Goal**: Six approved capability cards with six conceptual icons, descriptions, tags, and a more
discreet Development Tools & Practices area, with no proficiency indicators.

**Independent Test**: Render Skills & Capabilities and verify six ordered cards, six approved icons,
approved descriptions/tags, the complementary tools area, no percentages/bars/scores/levels, and no
forced equal heights. (quickstart Scenario 2)

### Tests for User Story 2 ⚠️

- [X] T020 [P] [US2] Update `src/pages/home/ui/sections/SkillsSection.test.tsx` to assert six ordered capability cards, six distinct decorative icons, the complementary tools area with `Kiro Specs` and `Spec-Driven Development (SDD)`, and the absence of any proficiency indicator.
- [X] T021 [P] [US2] Update `src/shared/ui/primitives.test.tsx` to assert `CapabilityCard` renders icon, title, description, variable tags, and no forced equal-height class.
- [X] T022 [P] [US2] Update `src/test/copy.contract.test.ts` with the six approved capability titles/descriptions, Full-Stack ongoing-learning wording, and the two approval-safe tools tags.

### Implementation for User Story 2

- [X] T023 [P] [US2] Create `src/shared/ui/CapabilityIcon.tsx` importing only `Code2`, `Blocks`, `Workflow`, `TestTube`, `Gauge`, and `Layers` from `lucide-react`; map `CapabilityIconName`, mark the SVG `aria-hidden`/non-focusable, and render it in the uniform soft surface/accent container using existing tokens.
- [X] T024 [US2] Add the approved Skills bilingual leaves to `src/shared/i18n/en.ts` and `src/shared/i18n/es.ts` (`skills.capabilities.*.{title,description}`, `skills.tools.heading`, `skills.tools.description`), update `approvedSpanishStructuralKeys`, and update the inventory snapshot in `src/shared/i18n/translation-inventory.test.ts`.
- [X] T025 [US2] Fill `capabilityEntries` in `src/pages/home/model/content.ts` with the six approved entries in order (Frontend Development, Frontend Architecture, State Management & API Integration, Testing & Code Quality, Performance & Optimization, Full-Stack Development), their `iconName` values, tags, and approvals; add the `DevelopmentTools` record with the approved description and two tags.
- [X] T026 [US2] Update `toCapabilityViews` in `src/pages/home/model/presenters.ts` to resolve the six views (title, description, icon name, tags) and a resolved tools view; keep the section free of pending ids in production.
- [X] T027 [US2] Update `src/shared/ui/CapabilityCard.tsx` to render the optional icon, title, description, and tag list without a forced equal-height constraint; keep it presentational and typed.
- [X] T028 [US2] Update `src/pages/home/ui/sections/SkillsSection.tsx` to render the six cards in the responsive grid and the complementary tools block outside the grid with a visually more discreet treatment.
- [X] T029 [US2] Wire the Skills resolved view in `src/pages/home/ui/HomePage.tsx` and remove the pending capability slots from production output.

**Checkpoint**: US2 renders honest, complete capability evidence independently of other stories.

---

## Phase 5: User Story 3 — Scan professional experience by employer and client project (Priority: P1)

**Goal**: Full-width Professional Experience with four employers, five Globant client projects nested
beneath Globant, approved bilingual facts, optional undocumented dates, and variable card heights.

**Independent Test**: Render Professional Experience and verify the employer → project hierarchy, four
employers, five nested clients, documented roles/locations/dates only, no side photo/half-width panel,
Node.js absent from Globant general technologies, and >90% coverage only under Aeroméxico. (quickstart
Scenario 3)

### Tests for User Story 3 ⚠️

- [X] T030 [P] [US3] Update `src/pages/home/ui/sections/ExperienceSection.test.tsx` to assert full-width structure (no side photo/abstract panel), four employers in order, five clients nested under Globant, and per-card content-driven height behavior.
- [X] T031 [P] [US3] Add/update assertions in `src/test/copy.contract.test.ts` for the four approved employer descriptions, five project contexts, `Frontend Developer` for Scotiabank Colpatria, narrative voice, Node.js placement, and the Aeroméxico-only >90% coverage detail.
- [X] T032 [P] [US3] Update `src/pages/home/model/content.test.ts` and `src/pages/home/model/presenters.test.ts` for optional employer/project dates, optional employer location, and paragraph-block descriptions so undocumented dates render as absent rather than inferred.

### Implementation for User Story 3

- [X] T033 [P] [US3] Add the approved Experience bilingual leaves to `src/shared/i18n/en.ts` and `src/shared/i18n/es.ts` (`experience.employers.*.{title,description}` and `experience.employers.globant.projects.*.context`), update `approvedSpanishStructuralKeys`, and refresh `src/shared/i18n/translation-inventory.test.ts`.
- [X] T034 [US3] Fill `employerEntries` in `src/pages/home/model/content.ts` with Globant, Scotiabank Colpatria, Domicilios.com, and Joonik: approved roles, documented locations, documented dates only (`null` otherwise), technologies, multi-paragraph descriptions, and the five Globant projects with approved contexts/responsibilities/achievements; keep Node.js out of Globant general technologies and >90% coverage only under Aeroméxico.
- [X] T035 [US3] Update `toEmployerViews` in `src/pages/home/model/presenters.ts` to resolve nullable location/date ranges, paragraph-block descriptions and responsibilities, and nested projects without inventing values.
- [X] T036 [P] [US3] Update `src/pages/home/ui/sections/experience/EmployerCard.tsx` to render optional location/date lines and paragraph blocks, allowing height to grow with content.
- [X] T037 [P] [US3] Update `src/pages/home/ui/sections/experience/ProjectCard.tsx` to render optional dates, paragraph responsibilities, technologies, and nested achievements without forcing heights.
- [X] T038 [US3] Update `src/pages/home/ui/sections/ExperienceSection.tsx` to remove the half-width content column and abstract side panel, use the full section width, and render the employer → project → achievement hierarchy while preserving the existing disclosure/focus/reduced-motion behavior.
- [X] T039 [US3] Wire the Experience resolved view in `src/pages/home/ui/HomePage.tsx` and remove pending experience content from production output.

**Checkpoint**: US3 is complete and independently testable with truthful, full-width experience data.

---

## Phase 6: User Story 4 — Explore the Wal ecosystem honestly (Priority: P2)

**Goal**: Two product cards (Walplay first, Walday second) with approved summaries, the
"Functional prototype" status, exactly one locale-specific real screenshot each, and working
current-language detail links.

**Independent Test**: Render Wal Ecosystem and verify two cards in order, one real locale `home.png`
per card, both "Functional prototype", working `/products/...` or `/es/products/...` links, no third
card/collage, and status parity with the detail pages. (quickstart Scenario 4)

### Tests for User Story 4 ⚠️

- [X] T040 [P] [US4] Update `src/entities/product/model/catalog.test.ts` to assert the order Walplay then Walday, both `functionalPrototype`, both `published`/approved under D-018, enabled detail links, and unchanged metadata/noindex behavior.
- [X] T041 [P] [US4] Update `src/pages/home/ui/sections/EcosystemSection.test.tsx` to assert two articles in order, one image per card, approved summaries/status, current-language detail hrefs, and the locale screenshot swap.
- [X] T042 [P] [US4] Update `src/test/ecosystem.contract.test.tsx` and `src/test/production-gating.contract.test.tsx` to assert the two published cards, status wording in both locales, no "Coming soon"/"Available"/"In development" card state, and that metadata gating remains unchanged.

### Implementation for User Story 4

- [X] T043 [P] [US4] Add the approved Walplay/Walday card summaries to `src/shared/i18n/en.ts` and `src/shared/i18n/es.ts` (`ecosystem.products.*.summary`), ensure Spanish product names, update `approvedSpanishStructuralKeys`, and refresh `src/shared/i18n/translation-inventory.test.ts`.
- [X] T044 [US4] Update `src/entities/product/model/catalog.ts`: reorder to Walplay then Walday, set both `statusKey` to `ecosystem.availability.functionalPrototype`, both `summaryKey` to the approved summaries, both `publication` to `published`, and both approvals to approved with reference `D-018`.
- [X] T045 [US4] Fill the product visual assets and `productEntries` in `src/pages/home/model/content.ts` with locale-specific sources/aspect ratios (Walplay `1425 / 1892` both locales; Walday EN `1425 / 1495`, ES `1425 / 1527`), existing gallery `home` alt keys, lazy loading, and non-empty approval references.
- [X] T046 [US4] Update `toProductViews` in `src/pages/home/model/presenters.ts` to resolve the approved summary, status, locale-specific visual, and detail href to `/products/{product}` or `/es/products/{product}` from the active locale.
- [X] T047 [US4] Update `src/pages/home/ui/sections/EcosystemSection.tsx` to render exactly one screenshot, the summary, shared status, and a working current-language detail link per card, with no third card or gallery sequence.
- [X] T048 [US4] Wire the Ecosystem resolved view in `src/pages/home/ui/HomePage.tsx` and remove the disabled "Coming soon" production state.

**Checkpoint**: US4 renders both products truthfully and links to publishable detail pages in the active language.

---

## Phase 7: User Story 5 — Reach Waldir through the approved channels (Priority: P2)

**Goal**: Approved Contact invitation and actions (Email/LinkedIn primary, GitHub complementary) and a
simple Footer with brand, Home navigation, the same three destinations, and an automatic copyright
year.

**Independent Test**: Render Contact and Footer in both locales and verify the invitation, exact three
targets, primary/complementary hierarchy, no form, identical href sets, and a copyright year equal to
the current year. (quickstart Scenario 5)

### Tests for User Story 5 ⚠️

- [X] T049 [P] [US5] Update `src/pages/home/ui/sections/ContactSection.test.tsx` to assert the approved bilingual invitation, Email/LinkedIn primary actions, subordinate GitHub link, exact targets, new-context attributes, and no form controls.
- [X] T050 [P] [US5] Update `src/widgets/site-chrome/ui/SiteFooter.test.tsx` to assert brand "Waldir", `Home`/`Inicio`-led section navigation, GitHub/LinkedIn/Email links, and a computed current-year copyright line.
- [X] T051 [P] [US5] Update `src/widgets/site-chrome/model/chrome-navigation.test.ts` to assert `contactTargets`/`footerConnectTargets` contain exactly the three approved destinations and the Footer top item is `Home`/`Inicio`.
- [X] T052 [P] [US5] Update `src/test/contact.contract.test.tsx` and `src/test/navigation-links.contract.test.tsx` to assert Contact/Footer href-set equality, no form/third-party service, no empty or `#` link, and localized labels.

### Implementation for User Story 5

- [X] T053 [P] [US5] Add the approved Contact/Footer bilingual leaves to `src/shared/i18n/en.ts` and `src/shared/i18n/es.ts` (`contact.heading`, `contact.invitation`, `contact.email`, `contact.linkedin`, `contact.github`, `footer.brand`, `footer.home`, `footer.copyright` with `{year}`), update `approvedSpanishStructuralKeys`, and refresh `src/shared/i18n/translation-inventory.test.ts`.
- [X] T054 [US5] Add `src/shared/lib/copyright.ts` with a pure `formatCopyright(template, year)` helper and `src/shared/lib/copyright.test.ts` using a fixed year; do not hardcode a year in the component.
- [X] T055 [US5] Fill `contactDestinations` in `src/pages/home/model/content.ts` from `src/shared/config/contact.ts` with the approved invitation and primary/complementary ranks, and update `toContactViews` in `src/pages/home/model/presenters.ts` to split primary and complementary actions.
- [X] T056 [US5] Update `src/pages/home/ui/sections/ContactSection.tsx` to render the invitation, Email and LinkedIn primary actions, and the visually subordinate GitHub link with accessible names.
- [X] T057 [US5] Update `src/widgets/site-chrome/model/chrome-navigation.ts` to populate `contactTargets` and `footerConnectTargets` from `src/shared/config/contact.ts` and use `footer.home` for the Footer top item, preserving the existing navigation order/anchors.
- [X] T058 [US5] Update `src/widgets/site-chrome/ui/SiteFooter.tsx` to render brand "Waldir", the approved Home navigation labels, the three Connect links, and the computed copyright line.
- [X] T059 [US5] Wire the Contact view and Footer data in `src/pages/home/ui/HomePage.tsx`; ensure the Contact href set and Footer Connect href set are identical.

**Checkpoint**: US5 is complete; every contact path works identically in both locales.

---

## Phase 8: User Story 6 — Add approved videos later without rebuilding (Priority: P3)

**Goal**: Preserve the configuration-driven Video Introductions gate and prove the section is entirely
absent while no approved video exists, without structural rework.

**Independent Test**: With no approved videos, verify no Video Introductions section, heading,
placeholder, anchor, or navigation entry renders and the build/release succeeds; with an approved
configuration, verify the existing section renders. (quickstart Scenario 7)

### Tests for User Story 6 ⚠️

- [X] T060 [P] [US6] Verify/update `src/pages/home/ui/HomePage.video.test.tsx` to assert the section and anchor are entirely absent with no approved video and that an approved fixture configuration renders the existing section.
- [X] T061 [P] [US6] Update `src/test/prerender.contract.test.ts` to assert the released Home output contains no Video Introductions heading, placeholder, or empty target when no approved video exists.

### Implementation for User Story 6

- [X] T062 [US6] Verify `src/pages/home/model/sections.ts` still gates Video purely from the approved video configuration, and add no sample/production video content to `src/test/fixtures/videoIntroductions.ts`; record the verification outcome rather than rebuilding the section.

**Checkpoint**: US6 confirms the preserved conditional behavior without any rebuild.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Preserved-surface regression checks, preview parity, full validation, and evidence.

- [X] T063 Update only the preserved-behavior contracts affected by approved changes in `src/test/accessibility.test.tsx`, `src/test/responsive.contract.test.tsx`, `src/test/styles.contract.test.ts`, `src/test/target-size.contract.test.ts`, `src/test/document.test.ts`, `src/test/life-section.contract.test.ts`, and `src/test/walplay-links-publication.contract.test.ts`; do not weaken or skip unrelated guards.
- [X] T064 Update preview compile/copy parity in `src/preview/model/previewContent.ts`, `src/preview/model/previewCopy.ts`, and `src/preview/PreviewHomePage.test.tsx` for the new view shapes without presenting preview as production proof.
- [X] T065 Run the canonical gates from the repository root: `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm run test`, `npm run build`; record real results and fix causes rather than suppressing warnings.
- [X] T066 Perform the manual validation in `specs/012-walfolio-home-updates/quickstart.md` Scenarios 1–9 at 375, 768, 1024, 1280, 1440 px and the desktop reference width, in both locales, including keyboard, focus-visible, 200% zoom, contrast, reduced motion, and axe checks.
- [X] T067 Audit rendered strings against `docs/content/home-content-v1.md`, `docs/content/walday-content-v1.md`, `docs/content/walplay-content-en-v1.md`, and `docs/content/walplay-content-es-v1.md` in both locales; confirm zero pending markers, zero invented facts, and unchanged product metadata/canonical/hreflang/noindex in `src/pages/home/model/content.ts`.
- [X] T068 Capture real implementation evidence for Hero/About, Skills, Experience, Ecosystem, Contact/Footer, and Life in both locales, and record unavailable checks and observed deviations (Life text-left/photo-right direction, pending screenshot/photo confirmation, `propuesta` tools description) in the feature validation notes.
- [X] T069 Review the final diff for scope: no new token/color/font, no new page/slice, no SEO/metadata change, no backend/form/analytics, and no commit/push/PR; confirm `releaseReady` remains false only for the unapproved base URL and was not forced.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; start immediately. T001–T004 unblock governance and the icon dependency.
- **Foundational (Phase 2)**: Depends on Setup; blocks all user stories. T007–T008 must precede US1–US4 UI data work; T005 precedes Hero/About/Experience/Life paragraph rendering; T006 precedes US5.
- **User Stories (Phases 3–8)**: Depend on Foundational. US1, US2, US3 are P1 and may run in parallel by different developers after Phase 2. US4 and US5 are P2 and may run in parallel after Phase 2. US6 is P3 verification and can run any time after Phase 2.
- **Polish (Phase 9)**: Depends on all desired user stories. T065–T069 require the implementation complete.

### User Story Dependencies

- **US1 (P1)**: No dependencies on other stories. Establishes Hero/About content and the GitHub target.
- **US2 (P1)**: No dependencies on other stories; uses Foundational type changes.
- **US3 (P1)**: No dependencies on other stories; uses Foundational date/location changes.
- **US4 (P2)**: Independent of US1–US3, but shares the catalog/publication behavior verified by US5's link checks; detail pages are read-only inputs.
- **US5 (P2)**: Independent; depends on Foundational contact config. Contact/Footer equality is verified within the story.
- **US6 (P3)**: Independent verification; no dependency on new content.

### Within Each User Story

- Tests are written first and MUST fail before implementation.
- Content/types before presenters before UI before HomePage wiring.
- Preserved behavior (disclosures, section order, navigation) is verified, not rewritten.

### Parallel Opportunities

- Setup: T001 and T002 are the only parallel-safe pair (different decision files); T003/T004 are file-specific.
- Foundational: T005 and T006 in parallel; T007 and T008 touch `content.ts` and should be sequential.
- US1: T009–T012 (four test files) run in parallel. Implementation T016–T018 are different files but depend on T014–T015.
- US2: T020–T022 in parallel; T023 (new icon component) in parallel with T024 (i18n); T036/T037 in US3 likewise.
- US3: T030–T032 in parallel; T036 and T037 in parallel after T035.
- US4: T040–T042 in parallel; T043 in parallel with T044 (different files).
- US5: T049–T052 in parallel; T053 and T054 in parallel (different files).
- Polish: T063/T064 are independent files; T065 must precede final evidence tasks.

---

## Parallel Example: User Story 1

```bash
# Write the failing tests together:
Task: "Update src/pages/home/ui/sections/HeroSection.test.tsx"
Task: "Update src/pages/home/ui/sections/AboutSection.test.tsx"
Task: "Update src/pages/home/model/content.test.ts"
Task: "Update src/pages/home/model/presenters.test.ts"

# Then implement different files in parallel where dependencies allow:
Task: "Add Hero/About leaves to src/shared/i18n/en.ts and es.ts"
Task: "Add the Hero GitHub target in src/pages/home/model/navigation.ts"
```

## Parallel Example: User Story 5

```bash
Task: "Update src/pages/home/ui/sections/ContactSection.test.tsx"
Task: "Update src/widgets/site-chrome/ui/SiteFooter.test.tsx"
Task: "Update src/widgets/site-chrome/model/chrome-navigation.test.ts"
Task: "Update src/test/contact.contract.test.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 (governance, dependency, asset rename).
2. Complete Phase 2 (shared splitter, contact config, locale-aware assets, optional date/location types).
3. Complete Phase 3 (US1 Hero + About).
4. **STOP and VALIDATE**: run quickstart Scenario 1 in both locales.
5. Demo the approved identity surface; then continue with US2 and US3 (both P1).

### Incremental Delivery

1. Setup + Foundational → foundation ready.
2. US1 → Hero/About approved → validate/demo.
3. US2 → honest capabilities → validate/demo.
4. US3 → full experience → validate/demo.
5. US4 → published ecosystem cards with real screenshots → validate/demo.
6. US5 → contact/footer conversion paths → validate/demo.
7. US6 → confirm conditional video behavior remains intact.
8. Polish → regression, preview parity, gates, evidence.

### Parallel Team Strategy

1. One developer completes Setup + Foundational (small, shared contracts).
2. Then assign US1, US2, and US3 to parallel developers; they touch mostly disjoint files (`HeroSection`/`AboutSection`, `SkillsSection`/`CapabilityIcon`, `ExperienceSection`/experience cards), coordinating only on the shared `content.ts`, `presenters.ts`, `en.ts`/`es.ts`, and `HomePage.tsx` merge points.
3. After P1 stories, run US4 and US5 in parallel (catalog/ecosystem vs contact/footer), then US6 verification.
4. Finish with one owner for Phase 9 validation and evidence.

---

## Notes

- [P] tasks target different files and have no dependency on incomplete tasks.
- Content MUST be copied verbatim from the canonical document; no translation or invention.
- Preserved behavior (Video gate, Life composition, navigation, skip link, language switcher, disclosures, detail pages) is verified, not rebuilt.
- Tests may be updated only for approved behavior changes; never skip or weaken a guard.
- No commit, push, deployment, or PR is authorized by these tasks.
