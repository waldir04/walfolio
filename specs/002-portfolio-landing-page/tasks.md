---
description: 'Task list for the Main Portfolio Landing Page'
---

# Tasks: Main Portfolio Landing Page

> **URL-strategy amendment 2026-12-03 (D-017):** Tasks describing an in-memory locale switcher or
> "no URL change" are superseded. The Home now uses `/` and `/es/` URLs with a language link,
> self-canonical/reciprocal `hreflang`, and build-time prerendering. Use the Spec 007 plan/tasks for
> the bilingual URL work; do not implement the old single-URL behavior as final. Do not execute any
> task below that requires an in-memory locale or an unchanged URL.

**Feature**: `002-portfolio-landing-page` | **Branch**: `feat/002-portfolio-landing-page`
**Input**: Design documents from `/specs/002-portfolio-landing-page/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md),
[data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)

**Decision alignment (2026-12-01)**: OD-01 is resolved to full bilingual parity by D-010. Completed
tasks below that describe an empty or partial Spanish catalogue, or English fallback as an accepted
release state, record work performed before this decision. They do not satisfy D-010. Follow-up copy,
metadata, and test work is required and remains subject to owner review; this documentation task
creates no implementation task and authorizes no content.

**Tests**: Required. FR-121…FR-127 mandate automated coverage of composition, navigation, disclosure,
external links, translation resolution, language switcher, metadata, accessibility, and zero
unexpected console output.

**Organization**: Tasks are grouped by user story so each story can be built and tested
independently after the shared foundation. Tests are written before the implementation they cover
inside each story.

**Content rule for every task**: do not invent copy, metrics, roles, products, destinations, or
assets. Owner-dependent fields are typed `pending` records with an open-item note (`OQ-…`) and
render only through `PendingContent`/`AssetSlot` markers. `releaseReady` stays `false` until the
owner supplies approvals. A green suite is not release approval.

## Path Conventions

Single frontend application at the repository root. Source under `src/`, tests colocated as
`*.test.ts`/`*.test.tsx` or cross-cutting under `src/test/`. Feature docs under
`specs/002-portfolio-landing-page/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Token governance prerequisites, configuration, translation plumbing, and date formatting.

- [X] T001 Record `layout.target-min` (44 px, status `Proposed`) as a new row in
      `docs/design/design-system.md` §4.1, and confirm `color.teal-primary-accessible` (`#08837B`,
      Proposed/Provisional, white-text contrast ≈4.62:1) remains documented in §2.1/§6.1/§11. Do
      not change any other token value.
- [X] T002 Add `--color-teal-primary-accessible: #08837b` to the `@theme` color block and
      `--layout-target-min: 44px` to the `:root` layout block in `src/app/styles/tokens.css`, with
      status comments. Leave `--color-teal-primary` (`#088d84`) unchanged and available.
- [X] T003 [P] Extend `src/test/styles.contract.test.ts` to require the two new tokens, and assert:
      no raw hex/geometry in page/section components, no global overflow masking (for example
      `overflow-x: hidden` on `body`/`html`), no fixed card heights, and preserved focus-visible and
      reduced-motion rules. Also assert `--color-teal-primary` stays `#088d84`,
      `--color-teal-primary-accessible` is consumed only by the text-bearing primary button variant,
      and no WCAG conformance claim is encoded (AC-060).
- [X] T004 [P] Create `src/shared/config/site.ts` with a typed `SiteConfig`: `locale: 'en'`,
      `baseUrl: string | null` set to `null` (OQ-24), a metadata record with `title: 'Walfolio'`,
      `description: null`, `share: null`, status `pending` (OQ-15/OQ-23), and no placeholder domain.
- [X] T005 [P] Create `src/shared/i18n/messages.ts` with `Locale` (`'en' | 'es'`), a deep-partial
      message type derived from the English catalogue, and a resolver that falls back per key to
      English, throws in development/tests for a missing English key, and never returns a raw key
      or empty string.
- [X] T006 [P] Expand `src/shared/i18n/en.ts` into the section-scoped catalogue skeleton (`header`,
      `hero`, `skills`, `about`, `experience`, `ecosystem`, `contact`, `footer`, `common`, `meta`)
      with only provisional structural labels allowed by A-010 (nav labels, section headings, brand,
      skip link, "Present", external-link suffix, menu labels, language-switcher labels and active
      state). Create `src/shared/i18n/es.ts` as a typed deep partial containing no unapproved Spanish
      copy. Do not add invented body copy.
- [X] T007 [P] Implement `src/shared/lib/formatDateRange.ts` using `Intl.DateTimeFormat` from
      structured `{ year; month? }` / `{ kind: 'present' }` data with a localized "Present" label;
      add `src/shared/lib/formatDateRange.test.ts` covering fixed `en`/`es` dates, `present`, and
      rejection when the end precedes the start.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Typed models, link registry, shared primitives, section shells, and the page skeleton.
No user-story content is implemented here.

**CRITICAL**: No user story work can begin until this phase is complete.

- [X] T008 [P] Create `src/pages/home/model/sections.ts` defining `PageSection`
      (`id`, `order`, `headingLevel`, `headingKey`, `navLabelKey`, `surface`, `topBoundary`,
      `releaseBlockedBy`) for exactly eight sections in order: Header, Hero, Skills, About,
      Experience, Ecosystem, Contact, Footer. Hero is the only level-1 heading; content sections
      are level 2; surfaces and `diagonal` boundaries match the band map (About, Ecosystem,
      Contact diagonal); Hero carries the fragment id `top` (brand target); Header/Footer carry
      landmark ids `header`/`footer` that are never used as fragment destinations.
- [X] T009 [P] Create `src/pages/home/model/content.ts` with the approval manifest and typed records
      from `data-model.md`: `ApprovedContentRecord` (`pending | approved`, non-empty
      `approvalReference` when approved), `CapabilityEntry` (3–6), `RoleEntry` (1–6, structured
      start/end or `present`, optional technologies and approved mark), `ProductEntry` (initial set
      exactly `walday`/`walplay`, unique string id so an approved addition is content-only,
      `detailHref`/`visual` nullable), `ContactDestination` (email/profile,
      `external`/`newContext`), and `Asset` (role, alt key, approved/pending source, aspect ratio).
      Add a derived `releaseReady` aggregate that is `false` while any content or asset is pending.
      Do not add invented entries.
- [X] T010 [P] Create `src/pages/home/model/navigation.ts` as the single link registry for brand,
      header (exactly `#about`, `#skills`, `#experience`, `#ecosystem`, `#contact` in that order),
      hero primary `#contact`, hero secondary `#ecosystem`, contact destinations, footer Explore
      (`#top`, `#about`, `#skills`, `#experience`, `#ecosystem`), and footer Connect. External
      destinations are approval-gated. Components must not contain literal `href` values.
- [X] T011 [P] Create `src/pages/home/model/sections.test.ts`: eight unique ordered sections, one
      level-1 heading, five nav labels in FR-008 order (About before Skills), diagonal boundaries
      only on About/Ecosystem/Contact, and no header/footer fragment ids.
- [X] T012 [P] Create `src/pages/home/model/content.test.ts`: unique ids, capability count 3–6 when
      entries exist, role count 1–6, end not before start, a role without representable/approved
      dates cannot be approved, approved records require a non-empty approval reference, pending
      records carry an open-item note, and `releaseReady` is false when
      anything is pending.
- [X] T013 [P] Create `src/pages/home/model/navigation.test.ts`: every registered `#fragment`
      exists in `sections.ts`, header order is exact, brand is `#top`, no duplicate destination, and
      no registry href is `'#'`, empty, relative, or speculative.
- [X] T014 [P] Create `src/shared/ui/Container.tsx` using the container/gutter tokens with no
      arbitrary widths.
- [X] T015 [P] Create `src/shared/ui/SectionShell.tsx`: a `<section>` landmark with stable `id`,
      `aria-labelledby` to its heading, surface class from the band map, optional `AngledDivider`
      top boundary, and no fixed height or overflow clipping.
- [X] T016 [P] Create `src/shared/ui/SectionHeader.tsx` with `split` and `centered` variants
      (eyebrow, H2, supporting text) and no sales call to action.
- [X] T017 [P] Create `src/shared/ui/ButtonLink.tsx` supporting `primary-accessible`, `secondary`,
      and `inverted` variants; it must set the equivalent of
      `min-block-size: var(--layout-target-min)` plus spacing padding, use only tokens, and handle
      `external`/`newContext` with `rel="noopener noreferrer"` and a localized visually-hidden
      new-context suffix in the accessible name.
- [X] T018 [P] Create `src/shared/ui/StatusTag.tsx`: textual status that never relies on color
      alone.
- [X] T019 [P] Create `src/shared/ui/AngledDivider.tsx`: one decorative inline SVG boundary,
      `aria-hidden`, fill driven by a surface token, geometry contained in the asset (no arbitrary
      CSS polygon values).
- [X] T020 [P] Create `src/shared/ui/AssetSlot.tsx`: render an `<img>` only for `approved` assets
      with declared dimensions/aspect ratio, `alt` only for meaningful assets, `aria-hidden`/empty
      alt for decorative assets, lazy loading below the fold; render a clearly marked, aspect-ratio
      slot for `pending` assets and never a stock/AI/fabricated visual.
- [X] T021 [P] Create `src/shared/ui/PendingContent.tsx`: a clearly marked development marker tied
      to an approval-manifest id; it must be visually identifiable as non-release content.
- [X] T022 [P] Create `src/shared/ui/CapabilityCard.tsx`: H3 title, short description, optional
      decorative icon, no fixed height, no proficiency measure.
- [X] T023 [P] Create `src/shared/ui/RoleCard.tsx`: organization (mark only when approved), H3 role
      title, formatted date range, approved description, optional approved technologies; no fixed
      height and no invented detail.
- [X] T024 [P] Create `src/shared/ui/ProductCard.tsx`: H3 product name, description, textual
      `StatusTag`, optional approved visual, and a detail link only when `detailHref` is non-null.
- [X] T025 [P] Create `src/pages/home/ui/sections/SiteHeader.tsx` shell: `<header>` banner with one
      `<nav>` containing the brand link (`#top`), the five registry-driven primary links in FR-008
      order, and the Contact CTA, plus a mount point for the language switcher after the primary
      `<nav>` so it is never inside the collapsible list. No cart, shop, pricing, or unrelated link.
      Interaction behavior is added in US1; the switcher is implemented in US5.
- [X] T026 [P] Create `src/pages/home/ui/sections/SiteFooter.tsx` shell: `<footer>` contentinfo with
      the text brand and the registry-driven Explore group. Connect group and legal line are added
      in US1 after approval-aware rendering.
- [X] T027 [P] Create `src/pages/home/ui/sections/HeroSection.tsx` and
      `ContactSection.tsx` shells: `#top` with the page's single H1 from the provisional catalogue
      label, and `#contact` with its H2; body copy renders through `PendingContent` until approved.
      The H1 may use a provisional structural identity label permitted by A-010; it must not assert
      an unverified claim and is replaced by OQ-09 copy before release.
- [X] T028 [P] Create `src/pages/home/ui/sections/SkillsSection.tsx`, `AboutSection.tsx`, and
      `ExperienceSection.tsx` shells with their ids, H2 headings, and band surfaces; no cards or
      invented content yet.
- [X] T029 [P] Create `src/pages/home/ui/sections/EcosystemSection.tsx` shell with `#ecosystem`, its
      H2, and the white surface/diagonal boundary; no product cards yet.
- [X] T030 Assemble `src/pages/home/ui/HomePage.tsx`: skip link as the first focusable element
      targeting `#main-content`, `SiteHeader`, one `main#main-content` containing the six content
      sections in order, and `SiteFooter`; wire the `pages/home/index.ts` public slice API. Keep
      `src/app/App.tsx` a thin render of `HomePage` for now; T073 mounts the locale provider.
- [X] T031 [P] Rewrite `src/pages/home/ui/HomePage.test.tsx` and `src/app/App.test.tsx` for the real
      skeleton: eight sections once each in order, one `main`/H1/banner/contentinfo, heading levels
      H1→H2→H3, skip link first and pointing at `#main-content`, every fragment target present, and
      no commerce, form, or extra section. Remove assertions about the old empty shell.
- [X] T032 [P] Update `src/test/accessibility.test.tsx` to run axe over the complete skeleton with
      only the `color-contrast` rule disabled for jsdom (documented reason); assert zero other
      violations, one H1, one main, and the existing console/rejection guard applies.
- [X] T033 [P] Add `src/shared/ui/primitives.test.tsx` covering `ButtonLink` (44 px token class,
      external `rel` and suffix, variants), `AssetSlot` (approved vs pending, alt/aria-hidden,
      aspect ratio), `AngledDivider` (`aria-hidden`), `PendingContent` marker, and `StatusTag`
      textual output.

**Checkpoint**: Page skeleton renders all eight sections with governed tokens and zero content
fabrication. User stories can now proceed independently.

---

## Phase 3: User Story 1 - Understand who Waldir is and reach him (Priority: P1) MVP

**Goal**: Header, hero, contact path, and footer let a visitor identify Waldir, navigate all main
sections with keyboard focus transfer, and reach an approved contact destination.

**Independent Test**: Load the page at the desktop reference width. Confirm header identity, the
hero's single H1 and two actions, all five header destinations with focus transfer, the contact
path, footer groups, and no dead link. Other sections may still be pending markers without blocking
this story.

### Tests for User Story 1 (write first, verify they fail)

- [X] T034 [P] [US1] Create
      `src/features/site-navigation/model/useAnchorFocus.test.ts`: activating a fragment link moves
      focus to the destination heading (`tabIndex={-1}`) with `preventScroll`; repeated activation
      of the same hash still focuses; `hashchange`/back-forward handled; modified/middle clicks
      untouched; no focus steal on initial load.
- [X] T035 [P] [US1] Create `src/features/site-navigation/model/useDisclosure.test.ts`: starts
      collapsed; toggles; Escape closes and returns focus to the trigger; selecting a destination
      closes; no focus trap.
- [X] T036 [P] [US1] Create `src/features/site-navigation/ui/MobileNav.test.tsx`: trigger has an
      accessible name, `aria-expanded`, and `aria-controls`; closed links are removed from
      layout/tab order (`hidden` class, not visually-hidden); Escape and destination selection
      close; `aria-expanded` changes; desktop links remain present and the trigger is hidden at the
      desktop breakpoint class level.
- [X] T037 [P] [US1] Create `src/pages/home/ui/sections/HeroSection.test.tsx`: the only H1 is the
      hero headline; eyebrow, paragraph, primary `#contact`, and secondary `#ecosystem` actions
      render; pending copy uses `PendingContent`; portrait uses `AssetSlot`; decorative shapes are
      `aria-hidden`; no invented metrics, clients, or availability claims. Assert exactly one H1
      exists while headline copy is pending (provisional A-010 label or marked placeholder), never a
      fabricated claim.
- [X] T038 [P] [US1] Create `src/pages/home/ui/sections/ContactSection.test.tsx` and
      `SiteFooter.test.tsx`: contact invitation and destinations render without any form/input;
      actions are keyboard reachable with meaningful names; external/new-context links are
      announced; footer renders brand/line, Explore, and Connect with the same destinations as the
      header and contact section; legal line absent unless approved; social links never icon-only
      without a name.

### Implementation for User Story 1

- [X] T039 [US1] Implement `src/features/site-navigation/model/useAnchorFocus.ts` for the behavior
      specified in T034; keep native `href="#…"` links and do not hijack modified clicks.
- [X] T040 [US1] Implement `src/features/site-navigation/model/useDisclosure.ts` for the behavior
      specified in T035.
- [X] T041 [US1] Implement `src/features/site-navigation/ui/MobileNav.tsx` and integrate it into
      `SiteHeader.tsx`: `<button type="button">` trigger with translated label, `aria-expanded`,
      `aria-controls`; single list shown below tablet and toggled on mobile; desktop trigger hidden;
      trigger hidden state uses `display:none` semantics (`hidden md:flex`), not a hover menu. Wire
      `useDisclosure` and `useAnchorFocus` through the header links and Contact CTA. Keep the
      language-switcher mount point outside the disclosure so it stays visible at every width.
- [X] T042 [US1] Implement hero content in `src/pages/home/ui/sections/HeroSection.tsx`: eyebrow,
      H1, supporting paragraph, primary `#contact` action, secondary `#ecosystem` action, portrait
      `AssetSlot`, brush/geometric decorations (`aria-hidden`), two-column split classes from
      tokens. Render pending copy through `PendingContent`; add no fabricated text or asset. While
      OQ-09 is pending, render the H1 from a provisional A-010 structural identity label and mark it
      for replacement; never invent a headline claim.
- [X] T043 [US1] Implement contact content in `ContactSection.tsx`: navy band, approved invitation
      (pending marker until OQ-13), registry-driven destinations rendered as inverted
      `ButtonLink`s with meaningful names and external/new-context handling; no form, inputs, or
      response-time/hire-availability claims.
- [X] T044 [US1] Implement footer content in `SiteFooter.tsx`: identity/wordmark fallback, approved
      short line (pending marker until OQ-14), Explore group, Connect group from the same approved
      contact destinations, optional legal line only when approved; no newsletter, commerce, or
      blog content.
- [X] T045 [P] [US1] Create `src/test/navigation-links.contract.test.ts`: enumerate rendered
      anchors and assert registry membership, exact five-link header order, brand `#top`, fragment
      targets exist, destinations unique, no `#`-only/empty/dead link, product links only when a
      detail path is approved, and external links carry `rel` plus an announced new context.
- [X] T046 [US1] Wire skip-link focus behavior and initial-load handling in
      `src/pages/home/ui/HomePage.tsx`: the skip link is the first focusable element, visible on
      focus, targets `#main-content`, and no focus is stolen on first render; verify with the US1
      suite and a manual keyboard pass at 375 px and 1440 px.

**Checkpoint**: US1 is independently demonstrable. Header/hero/contact/footer work with pending
content markers; the page remains not releasable.

---

## Phase 4: User Story 2 - Evaluate professional capabilities and experience (Priority: P2)

**Goal**: Approved-capability, About, and Experience sections render every approved item honestly,
with correct counts, headings, dates, and reflow.

**Independent Test**: With approved content fixtures, Skills shows 3–6 capability cards, About shows
first-person approved copy and photo slot, and Experience shows every role with organization, title,
date range, and description — no invented items, no fixed heights, readable at narrow width.

### Tests for User Story 2 (write first, verify they fail)

- [X] T047 [P] [US2] Create `src/pages/home/ui/sections/SkillsSection.test.tsx`: card count equals
      the approved records (3–6), H3 titles, split header, no empty/duplicated card, no percentages
      or ratings, icons never the sole carrier of meaning, no sales CTA, and grid column classes
      follow 3–4 one row / 5–6 ≤3 without an orphan / 2 tablet / 1 mobile.
- [X] T048 [P] [US2] Create `src/pages/home/ui/sections/AboutSection.test.tsx`: first-person
      approved copy, `AssetSlot` photograph (pending marker allowed), split composition, no
      statistic cards, no invented personal details, and no profile/resume action unless an
      approved destination exists.
- [X] T049 [P] [US2] Create `src/pages/home/ui/sections/ExperienceSection.test.tsx`: every approved
      role renders with organization, H3 title, `Intl`-formatted date range, and description;
      organization mark only when approved; supporting photo slot; roles stay in one vertical list;
      no fixed heights or clipped content classes; pending fixtures remain marked.
- [X] T050 [P] [US2] Add long-content fixture cases to `ExperienceSection.test.tsx` and
      `content.test.ts`: 1 and 6 roles render completely; more than six is reported as requiring an
      owner-approved adaptation rather than truncated; a long Spanish/organization-name fixture
      wraps without fixed-height or clipping classes.

### Implementation for User Story 2

- [X] T051 [US2] Add 3–6 `CapabilityEntry` pending records to
      `src/pages/home/model/content.ts` with unique ids, provisional title/description keys, `null`
      icons or pending assets, and `OQ-03` notes. Do not add proficiency measures, invented
      capability claims, or wording that presents a technology the owner is still learning as
      established expertise (FR-030).
- [X] T052 [US2] Implement `src/pages/home/ui/sections/SkillsSection.tsx`: split `SectionHeader`,
      registry/content-driven `CapabilityCard` grid with equal desktop columns for 3–4 groups and a
      ≤3-column, non-orphaned layout for 5–6, two columns at tablet, one at mobile; no fixed card
      heights and no sales CTA.
- [X] T053 [US2] Implement `src/pages/home/ui/sections/AboutSection.tsx`: media/content split,
      first-person copy from pending records through `PendingContent`, approved `AssetSlot`
      photograph slot, decorative circles `aria-hidden`; no stat cards or unapproved CTA.
- [X] T054 [US2] Add 1–6 `RoleEntry` pending records to `content.ts` with structured `startDate`
      and `endDate` (`present` allowed), organization, title/description keys, optional
      technologies, and optional approved mark; every field `pending` with `OQ-11` notes. No
      inferred dates, achievements, metrics, or team sizes.
- [X] T055 [US2] Implement `src/pages/home/ui/sections/ExperienceSection.tsx`: supporting photo
      `AssetSlot`, one vertical `RoleCard` list from records, `formatDateRange` for dates, media
      stacks below content when the split cannot hold; all roles render, the section grows
      vertically, and descriptions are not clipped.

**Checkpoint**: US1 and US2 both work independently; Skills/About/Experience add value without
altering header, hero, contact, or footer behavior.

---

## Phase 5: User Story 3 - Explore the Wal ecosystem honestly (Priority: P3)

**Goal**: Walday and Walplay appear with approved descriptions, explicit textual maturity status,
optional approved visuals, and links only where a real destination exists.

**Independent Test**: With approved product fixtures, the Ecosystem section shows exactly two
cards with textual status, no availability/traction/pricing claims, no link when no product page
exists, and accepts a third entry as content without a layout redesign.

### Tests for User Story 3 (write first, verify they fail)

- [X] T056 [P] [US3] Create `src/pages/home/ui/sections/EcosystemSection.test.tsx`: exactly two
      cards (Walday, Walplay), H3 names, one-sentence descriptions, textual status that is not
      color-only, two-column desktop grid class, no commercial CTA, no availability date, roadmap,
      user count, traction, testimonial, or price, approved visual slot only, and a third fixture
      entry flows without layout change.
- [X] T057 [P] [US3] Add product/link-gating cases to `content.test.ts`: `detailHref` is `null`
      while no product page exists and no anchor renders for it; when an approved path is supplied
      in a fixture, exactly that link renders and resolves; status wording comes from a catalogue
      key.

### Implementation for User Story 3

- [X] T058 [US3] Add `ProductEntry` pending records for exactly `walday` and `walplay` to
      `src/pages/home/model/content.ts`: name/description/status keys, `detailHref: null`,
      `visual: null` or pending asset, `OQ-05`/`OQ-12` notes. Implement
      `EcosystemSection.tsx` with the centered header, two-column `ProductCard` grid, textual
      `StatusTag`, optional approved visual, and a detail link only when `detailHref` is non-null.

**Checkpoint**: US1, US2, and US3 are independently functional; ecosystem content cannot imply
availability.

---

## Phase 6: User Story 4 - Use the page on any device and with assistive technology (Priority: P4)

**Goal**: The complete page works at 375/768/1024/1280/1440 px with keyboard, screen reader,
reduced motion, and zoom, meeting the 44 × 44 target rule without a conformance claim.

**Independent Test**: Traverse the complete page at all five widths with keyboard and screen reader,
reduced motion, and 200% text; confirm no horizontal overflow, all sections present, visible focus,
working disclosure, textual status, and recorded target-size measurements.

- [X] T059 [P] [US4] Apply responsive split behavior in `HeroSection.tsx`, `AboutSection.tsx`, and
      `ExperienceSection.tsx`: two columns on desktop, stack when the text measure cannot be held,
      text before media on mobile using token breakpoints; no fixed heights; decorations reduced or
      repositioned without covering content or focus.
- [X] T060 [P] [US4] Apply responsive grid/action behavior in `SkillsSection.tsx`,
      `EcosystemSection.tsx`, `ContactSection.tsx`, and `SiteFooter.tsx`: capability 3–4 → 2 → 1
      columns, 5–6 in ≤3 columns without an orphan; products 2 → 1; contact actions stack
      full-width on mobile; footer groups stack; no horizontal overflow at any supported width.
- [X] T061 [US4] Accessibility semantics pass across all section components: skip link visible on
      focus, one banner/nav/main/contentinfo, heading order H1→H2→H3, meaningful alt text only on
      meaningful images, decorative shapes/dividers `aria-hidden`, status and menu state conveyed
      as text/programmatic state, visible unclipped focus indicators, and no WCAG conformance claim
      in copy or documentation.
- [X] T062 [P] [US4] Finalize `src/test/accessibility.test.tsx` over the complete page (with all
      story fixtures) while keeping the console/rejection guard; verify zero axe violations other
      than the documented jsdom `color-contrast` limitation. Add the page-level check that no
      interactive element is unreachable or duplicated.
- [X] T063 [P] [US4] Create `src/test/target-size.contract.test.ts`: scan control/link primitives
      and section link rendering to assert `--layout-target-min` plus spacing padding is applied to
      header/nav, brand, CTA, disclosure trigger, card actions, footer lists, and contact actions;
      assert inline prose links are not styled as targets; no waiver or suppression. The switcher
      adds its own target assertion in T072.
- [X] T064 [P] [US4] Extend `src/test/styles.contract.test.ts` for the cross-cutting rules: no
      global overflow masking, no fixed card/content heights, focus-visible preserved, reduced
      motion preserved, the header is not sticky/fixed (OQ-08 resolved), and no raw page-level
      colors or geometry bypassing tokens.
- [ ] T065 [US4] Perform and record manual validation in
      `specs/002-portfolio-landing-page/validation.md`: widths 375/768/1024/1280/1440 (no overflow or
      clipping, all sections ordered), keyboard order and focus transfer, screen-reader
      landmarks/headings, reduced motion, 200% text, 44 × 44 measurement per element category, and
      token-pair contrast. Also confirm Waldir's role and a contact action are identifiable from the
      opening screen without scrolling past the Hero (SC-010), and that the non-sticky header does
      not obscure the Hero or any anchored destination (FR-018). Mark tablet/mobile as Proposed
      adaptations and claim no conformance level.

**Checkpoint**: US4 passes only when US1–US3 are present; the page is usable across devices and AT.

---

## Phase 7: User Story 5 - Read the intended language and find it via sharing (Priority: P5)

**Goal**: Every visible string resolves from the catalogue with English fallback, the header
language switcher toggles EN/ES without a reload, and metadata is accurate while
canonical/alternates remain blocked by the unapproved base URL.

**Independent Test**: Inspect the rendered page and document head: no hardcoded copy or raw keys,
Spanish fixture falls back per key, the header switcher toggles EN/ES without a reload and updates
`lang`, one title, pending description absent, zero canonical/`hreflang` with `baseUrl: null`,
`lang="en"` by default, and no `hreflang` after switching.

### Tests for User Story 5 (write first, verify they fail)

- [X] T066 [P] [US5] Create `src/shared/i18n/messages.test.ts`: Spanish fixture overrides available
      keys, missing keys fall back to English per key, structure is unchanged, no raw key/blank/mixed
      fragment renders, and a missing English key throws during tests.
- [X] T067 [P] [US5] Create `src/test/copy.contract.test.ts`: scan page/section/shared components
      and assert user-facing strings are not literals from the catalogue; allow only structural,
      non-copy attributes and token class names; fail on hardcoded headings, descriptions, or
      labels; fail on lorem ipsum or invented filler markers in catalogues/content (A-015).
- [X] T068 [P] [US5] Extend `src/test/document.test.ts`: exactly one `<title>`; title equals the
      approved/config title for the active locale (approved localized copy or approved English
      fallback, never machine translation); no description only while no approved description
      exists; zero canonical and zero `hreflang` while `baseUrl` is `null`; no analytics/tracking
      tags; no conformance claim; initial `lang="en"`. Add a test-only fixture proving an approved
      base URL plus implemented Spanish would emit exactly one canonical and matching alternates,
      without shipping a placeholder domain in production files.

### Implementation for User Story 5

- [X] T069 [US5] Complete `src/shared/i18n/en.ts` for every rendered key across all sections and
      the `es.ts` deep partial, including menu labels, language-switcher labels and active-state
      text, action labels, status wording, date "Present", `meta` title/description/share keys for
      both locales, and external-link suffix; remove any obsolete shell keys (`home.title`) and
      migrate every component to the resolver so no user-facing literal remains.
- [X] T070 [US5] Implement the metadata guard in `src/shared/config/site.ts` and `index.html`:
      one approved/fallback title and one description rendered per active locale (approved localized
      copy or approved English fallback, never machine translation), localized share tags only when
      approved copy/image exist, no canonical/`hreflang`/placeholder domain while `baseUrl` is
      `null`, and no rendering-strategy or indexability claim. Expose a locale-aware metadata update
      used by the switcher to set `lang` and the active locale's approved title/description/share
      without adding canonical or `hreflang`.
- [X] T071 [US5] Add metadata consistency assertions to `src/test/document.test.ts`: the visible
      page title/source matches the active locale's metadata record (approved localized copy or
      approved English fallback, never machine translation), share text cannot advertise absent
      content, language signals match the active locale, and switching locale updates
      `lang`/title/description/share without adding `hreflang` while the base URL is unapproved.

- [X] T072 [P] [US5] Create `src/features/language-switcher/ui/LanguageSwitcher.test.tsx`: the
      control has an accessible name and resolves its labels from the catalogue; both English and
      Spanish options are present; the active language is indicated programmatically
      (`aria-current`/`aria-pressed`) and visually; it is keyboard operable, meets the 44 × 44
      token-based target, toggles without a full reload, leaves the URL unchanged, updates `lang`,
      is outside the primary `<nav>`, and remains visible at the mobile breakpoint rather than being
      hidden inside the collapsed menu.
- [X] T073 [US5] Create `src/shared/i18n/locale.tsx` with `LocaleProvider` and `useLocale`
      (default `'en'`, in-memory only, no URL change, no persistence, no router) plus
      `locale.test.tsx` covering the default, toggling, and provider fallback; mount the provider in
      `src/app/App.tsx`.
- [X] T074 [US5] Implement `src/features/language-switcher/ui/LanguageSwitcher.tsx` and expose it
      through `src/features/language-switcher/index.ts`; integrate it into `SiteHeader.tsx` outside
      the primary `<nav>` and the mobile disclosure: EN/ES options, localized labels, programmatic
      active state, always visible at every supported width, tokens only, no router/URL change.
- [X] T075 [US5] Wire locale activation to `lang` and the active locale's approved metadata
      (T070/T071) with a Spanish fixture: switching renders available Spanish, falls back per key to
      English, never renders a raw key/blank/invented Spanish, applies approved localized
      title/description/share or the approved English fallback (no machine translation), and adds no
      canonical or `hreflang` while the base URL is unapproved.

**Checkpoint**: All five stories are independently functional; the header switcher works without a
reload; Spanish is prepared without a duplicate page; metadata cannot emit unapproved URLs.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Durable decisions, release evidence, and final quality gates. Release stays blocked
while any owner item is open.

- [X] T076 [P] Extend and finalize the durable decisions in
      `docs/decisions/D-002-portfolio-landing-page.md` (already seeded with the 2026-11-28 owner
      decisions; do not overwrite them): approval-gated content, anchor focus transfer,
      library-free i18n fallback, the owner-approved in-memory language switcher, base-URL metadata
      guard, token prerequisites, and the DEF-01 indexability boundary. Reference the constitution
      principles and the open items that still block release.
- [X] T077 [P] Add release-aggregate tests in `src/pages/home/model/content.test.ts`: `releaseReady`
      is `false` while any content/asset is pending or the base URL is unapproved, and becomes true
      only in a fully approved fixture with zero pending records/assets and registry-resolved links.
- [ ] T078 [P] Capture implementation evidence at 1440, 1280, 1024, 768, and 375 px from the running
      page into `specs/002-portfolio-landing-page/evidence/`, compare the 1440 px desktop against
      `docs/design/references/airfolio/01.jpg`–`06.jpg`, and list every deviation with its cause
      (missing asset/content, accessibility correction) in `validation.md`. Confirm no
      Walday/Walplay branding or colors replace the Airfolio identity. Never use reference images
      or mockups as implemented evidence.
- [X] T079 Audit the release-readiness gate in `validation.md` against quickstart.md: pending
      content/assets inventory, link resolution, canonical/alternate rule, DEF-01, remaining open
      owner decisions (OQ-03, OQ-05, OQ-06, OQ-07 final sign-off, OQ-24), manual checks, and visual
      evidence. Record Lighthouse or equivalent
      measurement as an outstanding release requirement blocked by hosting selection (DEF-03), per
      Constitution IX; do not claim it ran before hosting exists. Keep the page explicitly not
      releasable while any item is open; do not mark the release gate as passed.
- [X] T080 Run the canonical gates documented in
      `specs/002-portfolio-landing-page/quickstart.md` (`npm run lint`, `npm run format:check`,
      `npm run typecheck`, `npm run test`, `npm run build`); fix every warning and failure, keep
      coverage at or above the existing 80 % threshold, and do not alter scripts, thresholds, hooks,
      or CI configuration.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; token documentation (T001) precedes token code (T002).
- **Foundational (Phase 2)**: Depends on Setup; blocks all user stories.
- **US1 (Phase 3, P1)**: Depends on Phase 2. No dependency on US2–US5.
- **US2 (Phase 4, P2)**: Depends on Phase 2. Independent of US1; shares only primitives/models.
- **US3 (Phase 5, P3)**: Depends on Phase 2. Independent of US1/US2.
- **US4 (Phase 6, P4)**: Depends on US1–US3 for complete-page responsive and accessibility
  evidence, though T059–T064 can start once their target files exist.
- **US5 (Phase 7, P5)**: Resolver/metadata tests (T066–T068) can start after Phase 2; catalogue
  completion and final metadata checks depend on US1–US3; switcher tests and implementation
  (T072–T075) depend on the header shell from US1.
- **Polish (Phase 8)**: Depends on all desired stories. Release remains blocked by owner items.

### User Story Dependencies

- **US1 (P1)**: Independent after Phase 2 — MVP.
- **US2 (P2)**: Independent after Phase 2; may integrate visually with US1 but does not require it.
- **US3 (P3)**: Independent after Phase 2; no dependency on US1/US2.
- **US4 (P4)**: Cross-cutting; requires the sections from US1–US3.
- **US5 (P5)**: Prepared catalogue can start early; final completeness depends on all rendered
  strings from US1–US3.

### Within Each User Story

- Tests are written first and must fail before implementation.
- Content records precede section rendering.
- Shared primitives are implemented in Phase 2 before use.
- Story verification precedes moving to the next priority when working sequentially.

### Parallel Opportunities

- Phase 1: T003–T007 after T001/T002.
- Phase 2: T008–T010, T011–T013, T014–T024, and T025–T029 are file-disjoint; T030 waits for the
  shells.
- US1: T034–T038 tests in parallel; T039–T041 are one dependency chain; T042–T044 are independent
  sections; T045 is independent.
- US2: T047–T050 tests and T051/T054 records can proceed in parallel with different sections.
- US3: T056/T057 tests parallel with T058 after product record shape exists.
- US4: T059, T060, T062, T063, T064 are file-disjoint; T061 and T065 come after.
- US5: T066–T068 are file-disjoint; T069–T071 depend on catalogue/metadata shape; T072–T075 follow
  the header shell and locale-state creation order.

---

## Parallel Example: User Story 1

```text
Task T034: anchor-focus tests in src/features/site-navigation/model/useAnchorFocus.test.ts
Task T035: disclosure tests in src/features/site-navigation/model/useDisclosure.test.ts
Task T036: mobile-nav tests in src/features/site-navigation/ui/MobileNav.test.tsx
Task T037: hero tests in src/pages/home/ui/sections/HeroSection.test.tsx
Task T038: contact/footer tests in src/pages/home/ui/sections/ContactSection.test.tsx and SiteFooter.test.tsx
```

## Parallel Example: User Story 2

```text
Task T047: skills tests in src/pages/home/ui/sections/SkillsSection.test.tsx
Task T048: about tests in src/pages/home/ui/sections/AboutSection.test.tsx
Task T049: experience tests in src/pages/home/ui/sections/ExperienceSection.test.tsx
Task T051: capability records in src/pages/home/model/content.ts
Task T054: role records in src/pages/home/model/content.ts (coordinate with T051)
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational (blocks everything).
3. Complete Phase 3: US1.
4. **STOP and VALIDATE**: run the US1 suite, keyboard-check header/hero/contact/footer at 1440 and
   375 px, and confirm the page is demonstrable but not releasable while content is pending.

### Incremental Delivery

1. Setup + Foundational → governed skeleton with eight sections.
2. US1 → identity, navigation, contact path (MVP).
3. US2 → capabilities, About, Experience.
4. US3 → honest Wal ecosystem.
5. US4 → responsive/accessibility evidence at five widths.
6. US5 → i18n completeness, header language switcher, and guarded metadata.
7. Polish → ADR, evidence, release-readiness audit, five canonical gates.

### Parallel Team Strategy

After Phase 2, one developer can take US1, one US2, and one US3. US4 and US5 follow when their
dependent sections exist. Content approval is never simulated to make a story pass; pending
markers remain until the owner supplies records.

---

## Notes

- [P] marks tasks that touch different files with no dependency on an incomplete task.
- [US#] labels map every story task to its specification story for traceability.
- Every task uses governed tokens; no raw visual values, fixed heights, or global overflow masking.
- No task adds a dependency, router, i18n library, backend, form, analytics, or conformance claim.
  Locale switching is in-memory React state; it changes no URL and selects no routing.
- No task may resolve a remaining open owner decision (OQ-03, OQ-05, OQ-06, OQ-07 final sign-off,
  OQ-24, DEF-01) by convenience.
- Release requires zero pending records/assets, approved base URL, DEF-01 resolution, passing five
  gates, and recorded manual/visual evidence — not just a green test suite.
