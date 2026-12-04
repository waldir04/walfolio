# Feature Specification: Walday Product Detail — Production Content Update

**Feature Branch**: `feat/009-walday-production-content`

**Created**: 2026-12-04

**Status**: Draft

**Input**: User description: "Update the existing Walday product detail page in Walfolio using the approved editorial content and production assets, replacing provisional/outdated content while preserving the existing design, components, interactions, and responsive behavior. Add locale-specific Product Experience screenshots, verify the architecture diagram against the actual Walday implementation, complete English/Spanish parity, and keep publication dependencies (live demo, unpublished products) honest."

## Context and Scope

This is a content-and-asset production update to the existing Walday product detail page, not a redesign or a new page. The page structure, shared product-detail layout, visual identity, typography, tokens, responsive behavior, routing, metadata conventions, gallery composition, and lightbox interaction model are already implemented and approved. They must be preserved.

The authoritative reference is `docs/content/walday-content-v1.md` **version 1.1** (December 4, 2026), which approves the editorial content, the four localized screenshots, the locale-specific gallery and lightbox behavior, and the architecture diagram as a visual asset. The English version is canonical; Spanish must preserve meaning, tone, structure, and level of detail. No conflict remains between this brief and the document: the brief's production requirements and the document's approved content describe the same scope.

The existing implementation is deliberately approval-gated: Walday content records are currently pending and most sections render empty, Walplay is unpublished, and the architecture diagram is not rendered. This feature replaces those pending records with the approved content and assets from v1.1 while keeping the existing approval gates, publication aggregate, catalog-driven availability rules, and publication dependencies (live demo, Walplay availability) intact.

This feature approves only visible editorial content and assets. Non-visible records — catalog-level Walday approval, product status and summary, page SEO/share metadata, the site base URL, and the catalog publication state — remain pending and out of scope. As a result, the page remains unpublished and `noindex`.

## Clarifications

### Session 2026-12-04

- Q: Should this feature also update non-visible records (catalog approval/status/summary, page SEO/share metadata, and publication state)? → A: No. Only visible editorial content and assets are updated; those non-visible records remain pending and unchanged, so the page stays unpublished and `noindex`.
- Q: How should the page behave if the active locale changes while the lightbox is open? → A: Keep the lightbox open and switch to the new locale's image at the same valid index, updating alt text, captions, labels, and the position indicator.
- Q: When a localized screenshot is missing, may it simply be omitted, or must the team receive a signal? → A: Omit it at runtime while keeping the adaptive composition valid, and fail build or test validation naming the exact missing asset path; no fallback or placeholder.
- Q: Should the approved per-screenshot descriptions appear as visible captions or only as alt text? → A: Visible, localized captions in both the gallery and the lightbox, in addition to alt text.
- Q: Which viewport widths define the measurable lightbox validation? → A: Every documented width — 375, 768, 1024, 1280, and 1440 px — not only one mobile and one desktop size.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Read the approved Walday story in English (Priority: P1)

A visitor opens the Walday product detail page in English and sees the approved editorial narrative: introduction, challenge, audience, overview, implemented and planned capabilities, technical implementation copy, and process. The Product Experience gallery, architecture diagram, project links, and ecosystem navigation are delivered and validated by their respective stories on the same page.

**Why this priority**: The page currently renders only fragments because its content is pending. Delivering the approved English editorial story is the core outcome of this feature.

**Independent Test**: Open the English Walday page and verify every editorial section delivered by this story (introduction, overview, features, technical copy, process) is present, in the existing order, with no pending/placeholder copy.

**Acceptance Scenarios**:

1. **Given** the English Walday page, **when** it renders, **then** the editorial sections delivered by this story (introduction, overview, features, technical copy, process) appear in the established order with the approved copy (the sibling/ecosystem section is conditional and appears only when a sibling product is published under FR-036).
2. **Given** the Features & Capabilities section, **when** it renders, **then** the eight implemented capabilities approved in v1.1 appear under Implemented and exactly two appear under Planned (Authentication; Cloud Synchronization and PWA Support), with no In Progress group.
3. **Given** no pending editorial content remains, **when** the page renders in production mode, **then** no "content pending owner approval" placeholder is visible for the sections delivered by this story.

---

### User Story 2 - Read the same page in Spanish with full parity (Priority: P1)

A Spanish-speaking visitor switches Walfolio to Spanish and sees a faithful, natural, complete translation of the same Walday content, with the same sections, scope, and level of detail.

**Why this priority**: Walfolio requires full English/Spanish parity; the current Spanish catalogue is intentionally partial and falls back to English.

**Independent Test**: Open the Spanish Walday page and compare it section by section against the English page; no section, item, or claim may be missing or added.

**Acceptance Scenarios**:

1. **Given** the active locale is Spanish, **when** the Walday page renders, **then** all visible editorial text, headings, feature titles/descriptions, process stages, status labels, link labels, gallery labels, screenshot captions, alt text, and lightbox controls resolve to Spanish, with no visible page string supplied by the English fallback.
2. **Given** both locales, **when** their content is compared, **then** the same sections, same number of features, same planned items, same process stages, and same link set are present.
3. **Given** the Spanish page, **when** it renders, **then** brand names, product names, technology names, and the repository URL remain correctly untranslated.
4. **Given** the language is changed while on the page, **when** the page re-renders, **then** the visible content switches to the selected language without losing page structure.

---

### User Story 3 - Explore real, locale-matched product screenshots (Priority: P1)

A visitor browses the Product Experience gallery, opens a screenshot in the lightbox, navigates between screenshots, and sees images that match the active Walfolio language.

**Why this priority**: The gallery is the primary proof of the implemented product, and showing the wrong-language screenshots would misrepresent it.

**Independent Test**: With both locale asset sets available, load the page in each language, open each of the four screenshots, navigate across the gallery, and confirm locale-correct sources, consistent order, localized captions, and full-image visibility.

**Acceptance Scenarios**:

1. **Given** English is active, **when** the gallery renders, **then** all four screenshots resolve from the English Walday asset set in the approved order, each with its English caption.
2. **Given** Spanish is active, **when** the gallery renders, **then** all four screenshots resolve from the Spanish Walday asset set in the same order, each with its Spanish caption.
3. **Given** the language changes, **when** the gallery re-renders, **then** the images, their alt text, captions, and lightbox sources update to the new locale.
4. **Given** a gallery screenshot is selected, **when** the lightbox opens, **then** it shows the complete image scaled to fit the available viewport without cropping, stretching, distortion, or an internal scroll container, together with the approved localized caption.
5. **Given** the page behind an open lightbox, **when** the lightbox opens and closes, **then** background scrolling is prevented while open and the previous scroll position is restored on close.
6. **Given** a keyboard user, **when** they open, navigate (previous/next, arrow keys), and close the lightbox, **then** the position indicator is accurate and focus returns to the control that opened it.
7. **Given** the lightbox is open, **when** the active locale changes, **then** the lightbox remains open with the matching-locale image at the same valid index, and its alt text, caption, labels, and position indicator update to the new locale.

---

### User Story 4 - Trust the technical description and architecture (Priority: P2)

A technical reader reviews the Technical Implementation section and architecture diagram and finds that they describe the real Walday application: a client-rendered React SPA with local persistence, a stateless Express API, and Open-Meteo as the external provider.

**Why this priority**: Technical claims are only useful if they match the shipped code; overstating architecture would undermine trust.

**Independent Test**: Compare the public architecture diagram and technical copy against the actual Walday implementation and the approved architecture reference.

**Acceptance Scenarios**:

1. **Given** the Technical Implementation section, **when** it renders, **then** it presents the approved technology groups and architecture narrative.
2. **Given** the architecture diagram, **when** it renders, **then** it shows four components (React SPA frontend, local storage, Express API backend, Open-Meteo) and the approved directional flows.
3. **Given** the diagram, **when** it is inspected, **then** it does not imply a database, authentication, cloud sync, server-side persistence of user data, or server-side agenda/suggestion calculation.
4. **Given** a small viewport, **when** the diagram renders, **then** it remains readable through a responsive, editable implementation with concise labels and an accessible text alternative.
5. **Given** a discrepancy between documentation and the actual Walday implementation, **when** it is discovered, **then** the discrepancy is reported and the public diagram is grounded in actual behavior rather than the inaccurate documentation.
6. **Given** the approved architecture diagram, **when** it is integrated, **then** its four components, responsibilities, relationships, and flow directions are preserved without redesign or structural reinterpretation.

---

### User Story 5 - Navigate ecosystem and project links honestly (Priority: P2)

A visitor follows the repository link and sees related-product navigation only when the related product page is actually available.

**Why this priority**: Presenting unpublished products or a nonexistent demo as live would be misleading.

**Independent Test**: Inspect the Project Links and Explore Wal Ecosystem areas in both locales and verify active, omitted, and pending links follow existing publication rules.

**Acceptance Scenarios**:

1. **Given** the approved repository URL, **when** the source link renders, **then** it opens `https://github.com/waldir04/walday` safely in a new context.
2. **Given** no valid deployment URL, **when** Project Links renders, **then** no Live Demo link or dead placeholder is shown as available.
3. **Given** Walplay is not published, **when** the Walday page renders, **then** no Walplay detail link is presented as publicly available.
4. **Given** Walplay becomes published under the existing rules, **when** the Walday page renders, **then** the existing sibling navigation behavior applies without new navigation patterns.

---

### Edge Cases

- One or more localized screenshot files are missing: a screenshot record whose active-locale source is absent is omitted from runtime rendering while the adaptive gallery composition remains valid; build or test validation fails naming the exact missing asset path; the feature must not resolve a missing locale source from another locale or substitute a placeholder. A file that is present but fails to load at runtime keeps the existing aspect-ratio-preserving failure state, with no invented substitute image.
- Fewer than four screenshots are renderable: the existing adaptive gallery composition must remain valid and must not duplicate images to fill slots.
- Screenshots have tall full-page aspect ratios: the lightbox must fit the complete image within the viewport at any reasonable viewport size, including short laptop screens and small mobile screens, without internal image scrolling.
- The lightbox is open when the active locale changes in memory (for example through a programmatic or test locale change; the production language switcher uses paired URL links and therefore performs a full page load): the lightbox must remain open, display the new locale's image at the same valid index, update its alt text, caption, labels, and position indicator, and must not show a mismatched locale or a stale image index. If the new locale set is shorter, the last available image is shown.
- Background scroll position and focus: closing the lightbox must restore both without a visible jump.
- Reduced-motion preference: existing reduced-motion behavior must be preserved.
- An editorial claim cannot be grounded in the actual Walday implementation: it must be reported and must not be presented as fact.
- The approved architecture diagram is integrated: it must not be redesigned, structurally reinterpreted, or silently changed; any conflict with the actual application must be reported rather than resolved by inventing components.
- Publication gates remain unsatisfied (for example, live demo pending): the page must still render completed content in the existing non-published posture without falsely presenting the product as publicly launched.

## Requirements *(mandatory)*

### Audit and Grounding

- **FR-001**: Before changing implementation, the work MUST document an audit of the existing Walday page, shared product-detail components, gallery and lightbox, locale resources, asset organization, architecture-diagram implementation, responsive behavior, tests, navigation, and external links.
- **FR-002**: The audit MUST identify existing pending copy, provisional assets, gallery/locale behavior, architecture-diagram discrepancies, missing assets, and the minimal proposed changes.
- **FR-003**: Architecture content MUST be checked against the approved architecture reference in v1.1, which the owner validated against the actual Walday application. Where the actual application is available for verification, it takes precedence over documentation; this repository contains no Walday application source, so any discrepancy discovered MUST be reported rather than resolved by inventing or changing components.

### Approved Content

- **FR-004**: All visible editorial copy MUST come from `docs/content/walday-content-v1.md` version 1.1 (English canonical) and its faithful Spanish translation; approved copy MUST NOT be rewritten, shortened, expanded, or reinterpreted.
- **FR-005**: The approved introduction, challenge, audience, overview, product-experience structure, features, technical implementation, process, links, and ecosystem section MUST be represented. The ecosystem section is the existing back-to-ecosystem link plus the sibling region, and the sibling region appears only when a sibling product is published.
- **FR-006**: The Features section MUST present exactly the eight implemented capabilities approved in v1.1 — Task Management; Commitment Management; Daily Agenda; Available Time; Planning Suggestions; Weather Information; Preferences and Personalization; Bilingual Experience — under Implemented, and exactly the two planned capabilities — Authentication (including the approved email and Google sign-in direction); Cloud Synchronization and PWA Support — under Planned, with no In Progress category.
- **FR-007**: Planned capabilities MUST NOT be presented as available, and manual validation activities MUST NOT be presented as unfinished product features. Planning suggestions MUST be described as deterministic and rule-based, not AI-generated; local-first MUST NOT be presented as cloud synchronization; and the current application MUST NOT be described as providing authentication.
- **FR-008**: The Design and Development Process MUST use the approved introduction and the four approved stages in order: Discovery & Planning; Design & Architecture; Development; Testing & Refinement.
- **FR-009**: No provisional, pending-owner-approval, outdated, placeholder, fabricated, or unsupported visible content may remain in production mode. For this requirement, "content" means visible rendered editorial and interface content; catalog approval, product status/summary, page SEO/share metadata, and the catalog publication state remain pending and out of scope.

### Localization

- **FR-010**: Every visible editorial and interface string relevant to the page MUST resolve in both English and Spanish through the existing localization architecture; no parallel translation mechanism may be introduced.
- **FR-011**: The Spanish version MUST be a complete, faithful, natural translation with equal scope and detail, not an independent interpretation and not a partial fallback.
- **FR-012**: Section titles, section descriptions, feature titles/descriptions, process stages, status labels, gallery labels, screenshot captions, screenshot alt text, lightbox controls, position indicators, link labels, and ecosystem navigation labels MUST all be localized.
- **FR-013**: The active Walfolio locale MUST determine the language of all page content, and changing locale MUST update the page without breaking gallery or lightbox behavior.
- **FR-014**: Product names, brand names, technology names, the repository URL, and other proper nouns MUST remain correctly untranslated.

### Product Experience Gallery and Screenshots

- **FR-015**: The Product Experience section MUST use one unified gallery containing four real, approved screenshots per locale, sourced from `/public/projects/walday/en/` and `/public/projects/walday/es/` with the filenames `home.png`, `tasks.png`, `commitments.png`, and `settings.png`, in that order and with Home as the primary image.
- **FR-016**: Screenshot subjects MUST match the approved meanings: Home (main/daily overview), Tasks (task management), Commitments (commitments and scheduled activities), and Settings (settings and preferences).
- **FR-017**: Screenshots MUST be real captures of actual Walday functionality, use representative non-sensitive data, be visually consistent, avoid duplicates, and keep interface details legible.
- **FR-018**: The gallery MUST use the locale-matched screenshot set and MUST NOT hardcode one locale's images for both locales.
- **FR-019**: The gallery MUST update when the active language changes, preserving gallery order and the currently displayed image where valid. If the active locale changes in memory while the lightbox is open, the lightbox MUST remain open, switch to the new locale's image at the same valid index, update alt text, caption, labels, and the position indicator, and clamp to the last available image only when the new set is shorter. The production language switcher navigates to the paired URL (a full page load) and is not expected to preserve the open lightbox.
- **FR-020**: The lightbox MUST use the same locale-specific screenshot source, ordering, and position indicator as the gallery.
- **FR-021**: Missing localized screenshots MUST be omitted from runtime rendering while the existing adaptive gallery composition remains valid. The implementation MUST NOT silently fall back to another locale or substitute placeholders, and build or test validation MUST fail naming the exact missing asset path. When a locale-specific source map is present, the resolver MUST NOT fall back to a shared or other-locale source; a missing active-locale entry is omitted.
- **FR-022**: The approved description for each screenshot MUST appear as a visible, localized caption in both the gallery and the lightbox. Alt text in both languages MUST describe the actual interface shown, not repeat a generic description.
- **FR-023**: The existing gallery composition, navigation, keyboard model, focus restoration, and accessibility behavior MUST be preserved; no second gallery and no separate mobile gallery may be added.
- **FR-024**: Screenshots MUST preserve original aspect ratio and MUST NOT be stretched, distorted, or unnecessarily cropped; full-page captures may vary in height.

### Lightbox Visibility and Scrolling

- **FR-025**: The lightbox MUST display the complete image scaled proportionally to fit both the available width and height, centered in the available area after accounting for controls, navigation, captions, and viewport spacing.
- **FR-026**: The lightbox MUST NOT introduce an internal scroll container or require vertical/horizontal scrolling to see the whole image.
- **FR-027**: Background page scrolling MUST be prevented while the lightbox is open, and the previous scroll position MUST be restored when it closes.
- **FR-028**: The lightbox MUST remain usable and fully contained at desktop and small viewport sizes, with an accessible close control and preserved keyboard navigation.

### Architecture Diagram

- **FR-029**: The Technical Implementation section MUST accurately present the actual architecture approved in v1.1: React SPA frontend, local storage, Express API backend, and Open-Meteo external provider, with the approved responsibilities and data-flow directions.
- **FR-030**: The public diagram MUST NOT imply a database, authentication, cloud synchronization, remote/server-side persistence of user planning data, server-side agenda or planning calculations, or direct frontend-to-Open-Meteo requests as the primary integration path.
- **FR-031**: The approved architecture diagram MUST be integrated as an editable HTML/CSS/SVG implementation that preserves its four components, responsibilities, relationships, and flow directions without redesign or structural reinterpretation; no static image substitute, diagram library, or Mermaid rendering may be introduced, and the existing Walfolio diagram component and visual language MUST be reused where suitable.
- **FR-032**: The diagram MUST remain readable on desktop and mobile, use concise labels and clear directional connections, and provide accessible descriptions.
- **FR-033**: The Mermaid reference remains technical documentation and is not required to be the public rendering.

### Links, Ecosystem, and Publication

- **FR-034**: The Source Code link MUST use `https://github.com/waldir04/walday` and preserve existing safe external-link behavior.
- **FR-035**: The Live Demo link MUST NOT appear as an active or placeholder link until a valid deployment URL exists.
- **FR-036**: Walplay MUST NOT be presented as publicly available unless its destination page is available under existing publication and navigation rules.
- **FR-037**: Existing publication gating, catalog-driven availability, routing, and metadata conventions MUST be preserved; no product publication state may be changed without explicit approval. Catalog approval/status/summary and page SEO/share metadata MUST remain pending and MUST NOT be approved by this feature.
- **FR-038**: The page MUST NOT claim public availability, deployment, or publication readiness beyond what is actually true.

### Preservation and Quality

- **FR-039**: The existing visual identity, tokens, typography, spacing, layout, section order, shared components, responsive behavior, routing, and metadata conventions MUST be preserved.
- **FR-040**: The only permitted structural changes are those strictly required to support approved content, production assets, or locale-specific gallery sources.
- **FR-041**: No unrelated page, Walday application functionality, dependency, or localization architecture may be changed.
- **FR-042**: Existing tests MUST continue to pass and MUST NOT be weakened, removed, or bypassed; tests added for this feature MUST cover locale-specific gallery behavior, content presence, and publication honesty.
- **FR-043**: Validation MUST cover both languages at every documented width — 375, 768, 1024, 1280, and 1440 px — including gallery navigation, lightbox behavior, keyboard interaction, position indicators, locale switching, and architecture readability.

## Key Entities *(include if data involved)*

- **Walday detail content record**: The approval-gated set of visible editorial fields (introduction, challenge, audience, overview, capabilities, technical records, architecture diagram, process records, project links, gallery sequences) and its metadata reference (the page-level SEO/share metadata remains pending and out of scope) that resolves into the page view.
- **Localized message catalogue**: The English canonical resource and the Spanish resource whose keys supply all localized copy and interface labels.
- **Screenshot item**: A locale-specific gallery image with explicit English/Spanish source paths (no cross-locale fallback), dimensions, aspect ratio, alt text, caption, loading priority, rights/redaction state, and primary/secondary role.
- **Gallery view**: The ordered set of renderable screenshots (primary, secondary, sequences) shared by the gallery and lightbox.
- **Architecture diagram**: The approved four-component visual asset (React SPA, local storage, Express API, Open-Meteo), with its responsibilities, directed flows, labels, and text alternative, integrated without structural reinterpretation.
- **Project link**: A typed link record (source, demo, docs, other) with destination, external/new-context behavior, verification date, and approval.
- **Product catalog entry**: Product identity, route, publication state, and status/summary; in this feature the catalog approval, status/summary, and publication state remain pending and unchanged, while they continue to govern whether detail and sibling links are available.
- **Publication readiness item**: A tracked editorial or production dependency (final Spanish implementation validation, live demo availability, Walplay destination availability, catalog-level approval/status/summary, page SEO/share metadata) whose honest state must be reflected.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of approved content sections are present in both English and Spanish, with no section, feature, stage, or link missing from either locale.
- **SC-002**: The Features section shows exactly 8 implemented and 2 planned capabilities, and 0 In Progress items, in both locales.
- **SC-003**: All 8 approved screenshots (4 English, 4 Spanish) load successfully from their approved paths, each locale displays only its own explicitly resolved set with no cross-locale fallback, and any missing file fails build or test validation naming the missing path.
- **SC-004**: Switching locale updates 100% of gallery images, alt text, captions, and lightbox sources to the matching locale; if the active locale changes in memory while the lightbox is open, it remains open at the same valid index with all labels updated.
- **SC-005**: At 375×667, 768×900, 1024×900, 1280×900, and 1440×900, every screenshot is fully visible in the lightbox with zero internal scrolling and no distortion or cropping.
- **SC-006**: Background scroll is locked while the lightbox is open and returns to its prior position after close, verified by manual interaction in both locales.
- **SC-007**: The public architecture diagram lists the 4 approved components, preserves the approved responsibilities and flow directions without structural reinterpretation, shows only the approved flows, and contains 0 implied capabilities that are absent from the actual application.
- **SC-008**: 0 visible provisional, pending-approval, placeholder, fabricated, or unsupported strings appear in production mode for either locale.
- **SC-009**: The repository link renders the approved public URL with safe external/new-context behavior, and 0 live-demo or unpublished-product links are presented as available.
- **SC-010**: The full existing test suite plus new feature tests pass; 0 previously passing tests are removed, skipped, or weakened by this change.
- **SC-011**: No redesign regression occurs: section order, shared components, visual tokens, and responsive breakpoints remain unchanged except for strictly necessary support changes.

## Assumptions

- `docs/content/walday-content-v1.md` version 1.1 is the approved editorial and visual reference. It resolves the earlier discrepancies: screenshots, locale-specific gallery behavior, lightbox behavior, the architecture diagram, and the Spanish parity requirement are approved. The Spanish translation is authorized but **not yet integrated**: this feature must author it in the Spanish catalogue, and that authoring does not itself grant owner approval; publication remains blocked pending owner review. Remaining publication dependencies are the live demo, Walplay availability, catalog-level approval/status/summary, page SEO/share metadata, and final validation of the Spanish implementation.
- The eight PNG files already present under `public/projects/walday/{en,es}/` are the owner-approved real captures for this feature. Their measured width is 1425 pixels rather than the specified 1440 CSS-pixel capture width; this will be reported as a capture/export detail rather than silently corrected or replaced.
- The approved architecture diagram was validated against the actual Walday application; its four components and flows match the implementation observed. Integration preserves the approved visual structure rather than redesigning it. No Walday application source exists in this repository, so re-verification relies on that owner-validated reference; a discovered discrepancy is reported, not silently resolved by inventing components.
- Screenshot rights clearance, absence of personal data, and approval are owner-provided.
- Existing approval-gated content and publication models are reused; visible Walday content records and assets are updated to approved, but catalog-level approval, product status/summary, page SEO/share metadata, the site base URL, and the catalog publication state remain pending and unchanged. The page therefore stays unpublished and `noindex`.
- Walplay remains unpublished under the existing catalog, so no Walplay detail link is shown until that product page is available.
- The Live Demo destination remains pending deployment; no URL is invented.
- The actual Walday application lives outside this repository and was inspected for architecture verification; documented architecture matches the implementation observed.
- Out of scope: page redesign, new sections, mobile screenshots, a second gallery, Walday application changes, new dependencies, deployment/hosting setup, catalog-level approval/status/summary, page SEO/share metadata approval, publication/indexing changes, and changing unrelated pages.
- WCAG 2.2 AA remains the internal target; this feature preserves and validates existing accessibility behavior but does not claim verified conformance.
