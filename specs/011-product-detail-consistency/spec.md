# Feature Specification: Walday and Walplay Product Detail Consistency and Polish

**Feature Branch**: `feat/011-product-detail-consistency`

**Created**: 2026-12-07

**Status**: Analyzed — specification, implementation plan, and task list are complete; implementation has not started.

**Input**: User description: "Improve the consistency, visual presentation, and interaction patterns of the Walday and Walplay product detail pages within Walfolio by aligning Project Links, introducing the Explore Wal Ecosystem section on Walday, bringing Walday's lightbox zoom to parity with Walplay, and adding a Design and Development Process introduction to Walday, while preserving each project's identity, approved content, English/Spanish parity, accessibility, responsive behavior, and all existing publication gates."

## 1. Context and Scope

### 1.1 What this feature is

This is a focused consistency-and-polish specification for the two existing Wal product detail pages. Both pages already share one product-detail foundation, one section vocabulary, one localization system, and one gallery/lightbox mechanism. The work is limited to four deltas:

1. A consistent, reusable Project Links card presentation on both pages.
2. An Explore Wal Ecosystem section on Walday that matches Walplay's structure and adapts to the viewed project.
3. Walday lightbox zoom parity with the already approved Walplay behavior.
4. A Design and Development Process introduction on Walday that matches the editorial structure Walplay already has.

This feature is **not** a page redesign, a gallery redesign, a publication action, a Home page change, or a content rewrite of either product.

### 1.2 Why a new specification is required

The repository already contains specifications 003, 007, 008, 009, and 010 for the product-detail foundation, the Wal pages, the visual refinement, the Walday production content, and the Walplay content. None of them is the correct home for this work:

- Spec 003 defines the original shared template.
- Spec 007 defines the two Wal detail pages.
- Spec 008 refines the shared visual composition.
- Spec 009 delivers Walday production content.
- Spec 010 delivers Walplay content and the Walplay lightbox behavior.

The requested changes intentionally cross both product content sets and introduce a new shared link-card pattern that no single prior specification owns. Extending one of those specifications would either reopen an approved, implemented scope or place Walplay requirements inside a Walday content specification, or the reverse. A new cross-cutting specification keeps prior requirement identifiers, decisions, and history intact while providing one approval surface for both pages.

This specification therefore **amends** only the explicitly listed behaviors in prior specifications. All other requirements of 003, 007, 008, 009, and 010 remain authoritative and unchanged.

### 1.3 Current repository facts that constrain this feature

- Both pages are rendered by the same product-detail page composition and share the introduction, overview, gallery, features, technical, process, links, and ecosystem regions.
- Both products are currently `unpublished`, so neither page is publicly indexable and neither product exposes a detail link to the other.
- Walday's approved production content is implemented, including four locale-specific screenshots, capabilities, technical content, architecture, process stages, and the GitHub source link.
- Walday currently has no rendered process introduction and no rendered Explore Wal Ecosystem region.
- Walplay already has a rendered process introduction and a rendered Explore Wal Ecosystem region.
- Walplay already uses the width-fit, vertical-scroll, zoom-enabled viewer. Walday uses the fitted-only viewer.
- Walplay's seven screenshots (one primary and six supporting) already use the approved responsive Masonry composition. That composition is a separate, active scope and MUST NOT be altered here.
- Both products have an approved GitHub repository record. Neither has an approved Live Demo destination.
- Both the English and Spanish editorial catalogues are the source of visible product copy; the English catalogue is canonical and Spanish must preserve equivalent meaning.
- The existing Project Links region renders each action as a kind tag plus a link button. It does not yet render a link-card pattern, and its visible kind labels are "Source code"/"Live product", not "GitHub"/"Live Demo".
- The existing localization catalogue has no Walday process-introduction copy, no Walday ecosystem copy, and no link-card descriptions.

### 1.4 Authoritative inputs

The specification was derived from, and must remain consistent with:

- `.specify/memory/constitution.md`
- `AGENTS.md`
- `docs/product-overview.md`
- `docs/design/design-system.md`
- `docs/design/component-inventory.md`
- `docs/design/implementation-decisions.md`
- `docs/content/walday-content-v1.md` (v1.1)
- `docs/content/walplay-content-en-v1.md` and `docs/content/walplay-content-es-v1.md` (v1.0)
- `specs/003-product-detail-pages/spec.md`
- `specs/007-wal-product-detail-pages/spec.md`
- `specs/008-wal-product-detail-visual-refinement/spec.md`
- `specs/009-walday-production-content/spec.md`
- `specs/010-walplay-detail-content/spec.md`

The content documents are approved references. They MUST NOT be modified, renamed, moved, or replaced by this feature. The Walday editorial copy in Sections 8.2 and 8.3 was approved by the owner on 2026-12-07; the content document that still reflects older Walday wording is reconciled in a separate authorized change and is not edited here.

### 1.5 Terminology

- **Project link card**: one full-area interactive card representing one approved external destination.
- **Current project**: the product whose detail page is being viewed.
- **Other project**: the other Wal product, which may be linked only when it is published.
- **Viewer**: the enlarged screenshot dialog shared by the gallery and all screenshots.
- **Zoom parity**: the same user-visible viewer behavior Walplay already provides, applied to Walday.
- **Ecosystem region**: the section headed "Explore the Wal Ecosystem" / "Explora el ecosistema Wal".

## Clarifications

### Session 2026-12-07

- Q: Which Walday editorial source is authoritative for the process introduction and the ecosystem copy: the already approved text in `docs/content/walday-content-v1.md` §8 and §10, or the new proposals in Sections 8.2 and 8.3? → A: Adopt the proposed copy in Sections 8.2 and 8.3 as owner-approved, and reconcile `docs/content/walday-content-v1.md` in a separate authorized documentation change.
- Q: Does reconciling the Walday content document block this feature? → A: No. The copy is approved now; the document reconciliation is separate and does not block implementation of this feature.
- Q: May the link card add a GitHub mark and a visible external-link indicator that the current icon set does not contain? → A: Approved as inline SVG following the existing icon conventions, with no new dependency.
- Q: Are the card labels and descriptions in Section 8.4 approved? → A: Approved as written; demo copy remains gated and no demo card renders until a real owner-approved destination exists.

## 2. Amendments and Preserved Behavior

| ID | Amends | Amendment | Scope |
| --- | --- | --- | --- |
| **AM-001** | 008 G-08, FR for Project Links; 009 FR-034; 010 FR-060 | The Project Links region renders a consistent card pattern on both pages instead of a kind tag plus button. Destinations, approval gates, and safe external-link behavior remain authoritative. | Both pages |
| **AM-002** | 003/007/008 conditional sibling region | The ecosystem region MUST render on both pages even when no other-product link is available; Walday gains approved ecosystem copy. | Both pages |
| **AM-003** | 009 lightbox behavior; 010 FR-090+ | Walday adopts the already approved Walplay width-fit, vertical-scroll, zoom viewer. Walplay's viewer is unchanged. | Walday only |
| **AM-004** | 009 process section; 010 process introduction | Walday gains an introduction before its existing process stages. Walplay's introduction and all stages remain unchanged. | Walday only; Walplay preserved |
| **AM-005** | 010 AM-25, FR-082, FR-083 | The Walplay Masonry gallery, supporting-image order, captions, and Walday's gallery composition remain untouched. This feature changes no gallery layout. | Preserved |
| **AM-006** | Publication gates in 003/007/009/010 | No publication state, approval gate, metadata, catalog record, status, or indexability changes. Both products remain unpublished. | Preserved |

Paragraph normalization clarification: AM-004 preserves Walplay's approved copy strings
byte-for-byte. The shared paragraph renderer may normalize the current single element into multiple
paragraph elements so approved paragraph breaks are preserved; no text, stage, or order change is
authorized. The same rule applies to Walplay's ecosystem copy (AM-002).

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 - Recognize and open project destinations consistently (Priority: P1)

A visitor reading either product page reaches Project Links and sees the same recognizable card pattern on Walday and Walplay. The GitHub card shows a GitHub mark, a clear "GitHub" label, a short localized description, and a visible external-link indicator. The whole card is easy to activate, including by keyboard, and opens the correct repository in a new browser tab.

**Why this priority**: Project Links is the primary call to inspect the real source. Inconsistent presentation and ambiguous labels weaken trust and make the two pages feel unrelated.

**Independent Test**: Open each page in both locales and verify the visible card structure, the GitHub destination, the new-tab behavior, the accessible name, and keyboard activation without relying on any other story.

**Acceptance Scenarios**:

1. **Given** the Walday page in English, **when** Project Links renders, **then** a single GitHub card shows the GitHub mark, the label "GitHub", the approved source description, and a visible external-link indicator.
2. **Given** the Walplay page in English, **when** Project Links renders, **then** the same card pattern appears with the Walplay repository destination and project-appropriate accessible naming.
3. **Given** either page in Spanish, **when** Project Links renders, **then** the card label, description, and new-context announcement are in Spanish, while "GitHub" remains untranslated.
4. **Given** a keyboard-only visitor, **when** focus reaches the card, **then** a visible focus indicator appears, and activating the link with the standard link key opens the repository in a new tab.
5. **Given** a project with no approved public demo, **when** Project Links renders, **then** no Live Demo card, disabled card, or placeholder destination appears.

---

### User Story 2 - Inspect Walday screenshots with the same zoom experience as Walplay (Priority: P1)

A visitor opens a Walday screenshot, enlarges it, scrolls a long capture, and returns to the fitted view using the same controls and behavior already available on Walplay. Opening, closing, navigating, and focus return remain predictable, and the page behind the viewer does not scroll.

**Why this priority**: The lightbox is the only way to inspect screenshot detail. The current Walday limitation makes the two otherwise shared galleries feel inconsistent and reduces the usefulness of the evidence.

**Independent Test**: Open each Walday screenshot at desktop and mobile widths, zoom through every approved level, scroll the image region, navigate between images, return to fit, close with Escape and with the close control, and confirm focus and background-scroll restoration.

**Acceptance Scenarios**:

1. **Given** a Walday screenshot in the viewer, **when** the visitor uses the enlarge control, **then** the image advances through the same discrete zoom levels as Walplay without distortion or cropping.
2. **Given** a zoomed Walday screenshot, **when** the visitor activates the return-to-fit control, **then** the image returns to the width-fitted view.
3. **Given** a screenshot taller than the viewer, **when** the visitor scrolls inside the image region, **then** the image scrolls within the viewer while the page behind remains locked and in place.
4. **Given** the viewer is open, **when** the visitor closes it by Escape or the close control, **then** the background scroll position is restored and focus returns to the exact control that opened the viewer.
5. **Given** the viewer is open, **when** the visitor navigates to another image, **then** zoom resets to the fitted state and the new image keeps its natural aspect ratio.
6. **Given** the Walplay page, **when** its viewer is used, **then** no user-visible behavior changes from the approved Walplay experience.

---

### User Story 3 - Explore the Wal ecosystem from Walday as well as Walplay (Priority: P2)

A visitor finishing either product page reaches the same Explore Wal Ecosystem region. The copy adapts to the product being viewed, describes the other project and Walfolio's role, and never presents the current project as a separate project to explore. When no other product is published, the region still explains the ecosystem without inventing a destination.

**Why this priority**: Walplay already has this editorial close. Walday ending without it makes the two pages feel structurally incomplete and weakens the shared Walfolio experience.

**Independent Test**: Open both pages in both locales, verify the heading, structure, project-specific copy, absence of a self-link, and absence of any unavailable destination.

**Acceptance Scenarios**:

1. **Given** the Walday page, **when** the ecosystem region renders, **then** it uses the same heading, structure, and visual pattern as Walplay and shows Walday-specific copy.
2. **Given** the Walplay page, **when** the ecosystem region renders, **then** its approved copy is unchanged and it still describes Walday as the other project and Walfolio as the portfolio layer.
3. **Given** either page, **when** the current project is unpublished, **then** the region shows explanatory copy only and contains no link to the current project.
4. **Given** either page, **when** the other project is unpublished, **then** no link to that unpublished project appears.
5. **Given** a visitor using Spanish, **when** the ecosystem region renders, **then** all visible copy is Spanish with equivalent meaning and no untranslated sentence remains.
6. **Given** either page, **when** the region is inspected, **then** Walday and Walplay remain independent projects and Walfolio is described as the portfolio presentation layer, not as another product destination.

---

### User Story 4 - Read a consistent Design and Development Process introduction (Priority: P3)

A visitor reaches Design and Development Process on either page and sees an introductory editorial passage before the numbered stages. Walday's passage communicates its daily-planning focus and the use of Spec-Driven Development; Walplay's existing passage remains exactly as approved.

**Why this priority**: The process section is the shared editorial method. Walday currently starts abruptly at the first stage, while Walplay has context. This is important for consistency but lower risk than links, zoom, and ecosystem behavior.

**Independent Test**: Compare both pages in both locales, verify each introduction appears before the first stage, verify Walplay's strings are unchanged, and verify no stage title, body, or order changed.

**Acceptance Scenarios**:

1. **Given** the Walday page in English, **when** the process section renders, **then** the approved Walday introduction appears before the first stage.
2. **Given** the Walday page in Spanish, **when** the process section renders, **then** the equivalent Spanish introduction appears before the first stage.
3. **Given** the Walplay page in either locale, **when** the process section renders, **then** its existing introduction and every stage are unchanged.
4. **Given** either page, **when** the introduction is compared with the stages, **then** the introduction adds context only and does not alter stage order, stage content, or stage count.

### Edge Cases

- A project has an approved source repository but no approved demo: render the source card only, with no empty card, disabled card, or placeholder text.
- A project has neither an approved source nor an approved demo: render no Project Links region for that project, exactly as the current gating requires.
- The current project is the only published project: the ecosystem region shows copy but no other-project link and no self-link.
- The other project is published but its destination is not approved: no ecosystem destination is shown.
- The Spanish description is materially longer than the English one: the card wraps without truncation, clipping, horizontal overflow, or overlap at all supported widths.
- The visitor zooms, then navigates to another image: the new image opens fitted, not at the previous image's zoom.
- A screenshot is shorter than the viewer: zoom still works and the image remains centered without forced stretching.
- A screenshot is taller than the viewer: the image scrolls inside the viewer and the controls remain reachable.
- The viewer is closed with Escape, with the close control, or by the browser's dialog dismissal: focus returns to the original opener and background scrolling resumes.
- The locale changes while the viewer is open: the existing locale-switch behavior is preserved; the viewer stays open only if the currently approved behavior supports it, and all labels, alt text, captions, and images update consistently.
- Reduced-motion preference is active: any transition is suppressed without removing zoom, scrolling, or focus behavior.
- A missing or unapproved link record, ecosystem copy, or screenshot: the existing fail-closed behavior is preserved; nothing is invented or replaced with a placeholder.

## 4. Requirements *(mandatory)*

### 4.1 Project Links Presentation (FR-001–FR-017)

- **FR-001**: Both product detail pages MUST present project destinations as the same reusable link-card pattern.
- **FR-002**: The pattern MUST replace the current kind-tag-plus-button row for approved project links. The Project Links section heading and section position MUST remain unchanged.
- **FR-003**: Each card MUST contain, in a consistent visual hierarchy: a recognizable destination icon, a primary label, a short localized description, and a visible external-link indicator.
- **FR-004**: The GitHub destination MUST use the primary label "GitHub" in both locales. A demo destination, when approved, MUST use "Live Demo" in English and "Demo en vivo" in Spanish.
- **FR-005**: The approved GitHub description MUST be "Explore the source code and development history." in English and "Explora el código fuente y el historial de desarrollo." in Spanish.
- **FR-006**: A future demo description MUST be a short localized description approved before the card is rendered. It MUST NOT promise functionality beyond the deployed application.
- **FR-007**: The GitHub card MUST link to `https://github.com/waldir04/walday` on Walday and `https://github.com/waldir04/walplay` on Walplay. No repository URL may be invented, inferred, or substituted.
- **FR-008**: The whole intended interactive area of each card MUST be one link. A card MUST NOT contain nested interactive controls that compete with the link.
- **FR-009**: Every external card MUST open in a new browser tab and MUST use safe external-link behavior that prevents opener access and referrer leakage.
- **FR-010**: Each card's accessible name MUST identify the project and the primary label, and MUST announce that the destination opens in a new context. The icon and the visual external-link indicator MUST be hidden from assistive technology when the same meaning is already announced in text, to avoid duplicate announcements.
- **FR-011**: The visible description MUST be programmatically associated with the card's link so assistive technology receives the full card meaning without repeating hidden text.
- **FR-012**: Cards MUST support keyboard focus and standard link activation, show a clearly visible focus indicator, and provide distinguishable hover and active states without layout shift.
- **FR-013**: Cards MUST meet the project's minimum interactive target size, maintain accessible contrast in every state, and wrap long localized descriptions without truncation or clipping.
- **FR-014**: Cards MUST adapt responsively: one column at narrow widths and, where space allows, a consistent multi-card layout at wide widths. No width may produce horizontal overflow or overlapping content.
- **FR-015**: A Live Demo card MUST appear only when a real, publicly available, owner-approved demo destination exists. When no demo exists, no demo card, disabled card, "coming soon" card, or placeholder destination may appear.
- **FR-016**: Project-specific content MAY differ between the two pages. The pattern MUST be shared; the destination, accessible naming, and descriptive copy MUST reflect the viewed project.
- **FR-017**: Existing link approval, verification-date, and fail-closed gating MUST remain authoritative. An unapproved or destination-less link MUST NOT render.

### 4.2 Explore Wal Ecosystem Section (FR-020–FR-032)

- **FR-020**: Both product detail pages MUST render an Explore Wal Ecosystem region with the same heading, section structure, and interaction pattern.
- **FR-021**: On Walday, the region MUST appear after Project Links and before the footer, matching the existing order and visual role it has on Walplay.
- **FR-022**: The copy MUST adapt to the current project. It MUST introduce the Wal ecosystem, describe the other project, and describe Walfolio as the personal portfolio presentation layer.
- **FR-023**: The region MUST NOT present the current project as another project to explore and MUST NOT link to the current project.
- **FR-024**: Walday and Walplay MUST be represented as independent projects. Walfolio MUST NOT be represented as a third product in the same category.
- **FR-025**: A link to the other project MUST render only when that product is published and its destination is available. Otherwise the link MUST be omitted entirely, not disabled or replaced with an unavailable marker.
- **FR-026**: The region MUST still render its explanatory copy when no other-project link is available, so the ecosystem narrative is never left as an empty section.
- **FR-027**: Existing approved product names, descriptions, statuses, availability wording, and links MUST be preserved. No new project, product capability, deployment, or availability claim may be introduced.
- **FR-028**: Walplay's approved ecosystem copy in both locales MUST remain unchanged as copy strings; the shared paragraph renderer may preserve its approved paragraph breaks without changing the text.
- **FR-029**: Walday MUST use the owner-approved ecosystem copy in Section 8.3, in both locales, using the same editorial structure as Walplay but Walday-specific meaning.
- **FR-030**: Every visible ecosystem string MUST resolve in the active locale, with equivalent meaning and no untranslated sentence in Spanish.
- **FR-031**: The region MUST be driven by shared product and content data so both pages use the same presentation without duplicating per-product markup or creating a layout fork.
- **FR-032**: No publication state, product availability, or catalog record may change as a side effect of rendering this region on Walday.

### 4.3 Lightbox Zoom Consistency (FR-040–FR-055)

- **FR-040**: Walday's viewer MUST provide the same user-visible zoom behavior already approved for Walplay: width-fitted presentation, internal vertical scrolling for taller captures, discrete zoom levels of 100%, 200%, and 300%, and a return-to-fit control.
- **FR-041**: Walplay's viewer MUST remain user-visibly unchanged. This feature MUST NOT redesign, restyle, relocate, or alter its controls, zoom steps, scrolling, or navigation.
- **FR-042**: Zoom MUST preserve the screenshot's original aspect ratio. The image MUST NOT be stretched, squashed, cropped, or forced into a fixed container height.
- **FR-043**: A screenshot taller than the viewer MUST scroll inside a focusable image region. The page behind the viewer MUST NOT scroll in its place.
- **FR-044**: While the viewer is open, background scrolling MUST be prevented. When the viewer closes, the exact previous background scroll position MUST be restored.
- **FR-045**: The viewer MUST remain a modal dialog with focus containment, Escape dismissal, a named close control, and focus return to the exact opener.
- **FR-046**: The viewer, image region, close control, previous/next controls, enlarge control, and return-to-fit control MUST each have an accessible name in the active locale.
- **FR-047**: Left and Right Arrow MUST continue to navigate between screenshots. Up/Down Arrow, Page Up/Page Down, Home, and End MUST scroll the image region when it has focus, without interfering with image navigation.
- **FR-048**: Zoom level, image position, captions, and alt text MUST remain visually available and programmatically announced while the viewer is open.
- **FR-049**: Zoom MUST reset to the fitted state when the displayed image changes and when the viewer closes and reopens.
- **FR-050**: The return-to-fit control MUST be available whenever the image is zoomed and MUST return the image to the width-fitted view.
- **FR-051**: At 300% zoom, the image MUST remain inspectable by scrolling both horizontally and vertically as needed, and the viewer controls MUST remain reachable at every zoom level.
- **FR-052**: The interaction MUST work at all supported widths on desktop and mobile, including touch scrolling and touch activation of every control.
- **FR-053**: The viewer MUST respect reduced-motion preferences without removing any functional behavior.
- **FR-054**: The feature MUST NOT add a new interaction dependency, replace the existing viewer, or change unrelated gallery behavior.
- **FR-055**: The Walplay Masonry composition and both galleries' layout, order, captions, primary/secondary roles, and locale-specific image selection MUST remain unchanged.

### 4.4 Design and Development Process Introduction (FR-060–FR-068)

- **FR-060**: Both pages MUST render an introductory passage before the first process stage, inside the existing Design and Development Process section.
- **FR-061**: Walday's English introduction MUST be the approved text in Section 8.2.
- **FR-062**: Walday's Spanish introduction MUST be the approved Spanish text in Section 8.2, conveying the same meaning, tone, structure, and level of detail as the English version, using natural Spanish wording.
- **FR-063**: Walday's existing process stages, their titles, their bodies, their order, and their count MUST remain unchanged.
- **FR-064**: Walplay's existing introduction, in both locales, MUST remain byte-for-byte unchanged as copy strings. The shared paragraph renderer may replace the current single block with multiple paragraph elements to preserve the approved paragraph breaks; no text may change.
- **FR-065**: Walplay's existing process stages, their titles, their bodies, their order, and their count MUST remain unchanged.
- **FR-066**: The introduction MUST be visually distinct from the numbered stages and MUST precede the first stage in reading order.
- **FR-067**: The introduction MUST support the approved multi-paragraph structure and preserve paragraph breaks at every supported width.
- **FR-068**: Both introductions MUST resolve fully in the active locale; no paragraph, label, or connective text may fall back to another language.

### 4.5 Shared Design, Experience, and Governance Requirements (FR-070–FR-080)

- **FR-070**: All new and changed visible content MUST have English and Spanish equivalents of equivalent meaning and natural wording.
- **FR-071**: All interactive elements introduced or changed by this feature MUST support keyboard navigation, expose accessible names, preserve visible focus indicators, and meet the project's internal WCAG 2.2 AA target.
- **FR-072**: Layout and interaction MUST be verified at the project's supported widths, including 375, 768, 1024, 1280, and 1440 px, with no horizontal overflow, clipping, overlap, or inaccessible control.
- **FR-073**: The feature MUST preserve each project's individual identity, copy, capabilities, screenshots, gallery composition, link destinations, and development history.
- **FR-074**: Spacing, visual hierarchy, typography, icon sizing, card treatment, and interaction states MUST use the existing semantic design-token system and component conventions. New arbitrary values or a second visual language MUST NOT be introduced.
- **FR-075**: Reusable shared patterns MUST be preferred where they make architectural sense. The feature MUST NOT duplicate existing behavior or create per-product forks for shared presentation.
- **FR-076**: Unrelated visual inconsistencies discovered during inspection MUST be recorded as observations, not implemented within this feature.
- **FR-077**: The feature MUST NOT change publication state, indexability, metadata, catalog approval, product status, or availability. Both products MUST remain unpublished, and no page may become publicly available as a side effect.
- **FR-078**: The feature MUST NOT change the Home page, the Walfolio case study, routing, URL pairs, prerendering, or the Development Review Mode boundaries.
- **FR-079**: The feature MUST NOT add a dependency, backend capability, authentication, analytics, CMS, or external service.
- **FR-080**: Any unavoidable deviation from the approved design language, token system, or content MUST be documented with its cause and approval status; it MUST NOT be hidden or silently normalized.

### Key Entities *(include if feature involves data)*

- **Project link record**: one approved external destination. Key attributes: project, kind (source or demo), primary label, localized description, destination, verification date, approval state, external/new-context behavior. The visible card and its accessible name derive from this record; pending records never render.
- **Ecosystem project entry**: one Wal product as presented in the ecosystem region. Key attributes: project identifier, approved name, approved short description, status wording, destination availability, publication state. The current project is never used as an ecosystem destination.
- **Ecosystem copy**: localized explanatory text for the current project. It names the current project, the other project, and Walfolio's portfolio role without inventing a product or destination.
- **Gallery image**: one locale-specific screenshot. Key attributes: stable identifier, source, alt text, caption, intrinsic width and height, aspect ratio, loading behavior, approval state. Both the gallery and viewer consume the same ordered record.
- **Viewer state**: open/closed, image index, zoom level, scroll region, opener reference, and saved background scroll position. State is reset or restored only as specified.
- **Process introduction**: localized editorial paragraphs rendered before the ordered process stages. It has no fabricated metric, methodology, date, or ceremony.
- **Process stage**: one ordered, approved development stage. Key attributes: identifier, localized title, localized body, optional approved artifact link, order. Order and content are preserved.

## 5. Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 2 of 2 product detail pages render the same Project Links card pattern in both locales, with identical structural anatomy and project-specific content.
- **SC-002**: 2 of 2 source cards resolve to the correct repository destination, and 0 invented or placeholder repository URLs exist.
- **SC-003**: 0 Live Demo cards or demo placeholders appear while no approved public demo exists.
- **SC-004**: 2 of 2 product detail pages render the Explore Wal Ecosystem region; 0 pages omit it.
- **SC-005**: 0 links point from a product page to its own project as an ecosystem destination, and 0 links point to an unpublished project.
- **SC-006**: 4 of 4 Walday screenshots support all three zoom levels at all five supported widths, with 0 distorted, cropped, or non-returnable states.
- **SC-007**: Walplay's viewer behavior shows 0 user-visible regressions, measured by unchanged existing viewer tests and unchanged manual interaction checks.
- **SC-008**: Walplay's process introduction and all process stages show 0 textual changes in both locales.
- **SC-009**: Walday's introduction appears before the first process stage in both locales on the first rendered frame.
- **SC-010**: 100% of new visible labels, descriptions, announcements, and editorial passages exist in both languages, with 0 untranslated strings.
- **SC-011**: Every new or changed interactive control is reachable by keyboard, has a visible focus state, and returns focus correctly; background scroll position is restored exactly in 100% of close paths tested.
- **SC-012**: 0 horizontal-overflow or clipped-content defects occur at 375, 768, 1024, 1280, or 1440 px.
- **SC-013**: 0 existing out-of-scope tests fail, and 0 publication, metadata, indexability, Home page, Masonry, or gallery-layout changes occur.
- **SC-014**: 0 new dependencies are introduced.

## 6. Acceptance Criteria

| ID | Criterion | Verifies |
| --- | --- | --- |
| **AC-001** | Walday and Walplay both render Project Links as cards with a destination icon, primary label, localized description, and visible external-link indicator. | FR-001–FR-005 |
| **AC-002** | The Walday card opens `https://github.com/waldir04/walday`; the Walplay card opens `https://github.com/waldir04/walplay`; each opens in a new tab with opener protection. | FR-007, FR-009 |
| **AC-003** | No Live Demo card or placeholder renders while no real public demo exists. | FR-015, SC-003 |
| **AC-004** | Each card is one link, has a project-specific accessible name and new-context announcement, exposes its description, hides redundant decorative icons from assistive technology, and works by keyboard with visible focus. | FR-008–FR-013 |
| **AC-005** | Card content wraps without truncation, overflow, or overlap at all supported widths, in both languages. | FR-013, FR-014, FR-072 |
| **AC-006** | Walday renders the Explore Wal Ecosystem region in the established position and with the same structure as Walplay. | FR-020, FR-021 |
| **AC-007** | Walday's ecosystem copy describes Walday, Walplay, and Walfolio correctly; Walplay's approved copy is unchanged. | FR-022, FR-028, FR-029 |
| **AC-008** | Neither page links to itself, and no unpublished or unavailable destination appears; the section still renders copy when no link is available. | FR-023, FR-025, FR-026 |
| **AC-009** | Walday and Walplay remain independent projects and Walfolio remains the portfolio layer, with no invented project or capability. | FR-024, FR-027 |
| **AC-010** | Walday's viewer provides 100%, 200%, and 300% zoom and return-to-fit with preserved aspect ratio. | FR-040, FR-042, FR-050 |
| **AC-011** | Long Walday screenshots scroll inside the viewer; background scroll is locked while open and restored exactly on close. | FR-043, FR-044 |
| **AC-012** | Focus containment, Escape dismissal, accessible names, focus return, and Left/Right navigation are preserved in Walday. | FR-045–FR-048 |
| **AC-013** | Zoom resets on image change and on reopen; controls remain reachable at 300%; touch and reduced-motion behavior work. | FR-049, FR-051–FR-053 |
| **AC-014** | Walplay's viewer is unchanged in behavior and appearance, and the Masonry gallery is untouched. | FR-041, FR-055 |
| **AC-015** | Walday's approved introduction appears before the first stage in both locales; its stages are unchanged. | FR-060–FR-063, FR-066, FR-067 |
| **AC-016** | Walplay's introduction and stages are unchanged in both locales. | FR-064, FR-065 |
| **AC-017** | All new content is available and equivalent in English and Spanish, with no fallback-visible strings. | FR-070, SC-010 |
| **AC-018** | No publication, metadata, indexability, Home page, gallery-layout, dependency, or out-of-scope behavior changes. | FR-077–FR-079, SC-013, SC-014 |

## 7. Assumptions

- The approved source repository for Walday is `https://github.com/waldir04/walday`, and for Walplay is `https://github.com/waldir04/walplay`. Both already exist in approved project records.
- Neither product has a real, publicly available demo. No demo card will render in this feature, and no demo URL will be invented.
- Both products remain unpublished and `noindex` after this feature; this feature does not publish either page.
- The other product's ecosystem detail link remains unavailable while that product is unpublished. The copy-only ecosystem state is the expected current state.
- "GitHub" is a brand name and remains untranslated. "Live Demo" becomes "Demo en vivo" in Spanish; the label and description in Section 8.4 are approved, but no demo card renders until a real owner-approved destination exists.
- The zoom steps are the same three discrete steps Walplay already exposes: 100%, 200%, and 300%.
- The project's supported verification widths are 375, 768, 1024, 1280, and 1440 px.
- The current implementation's repository strings for Walplay's process introduction are the authoritative approved strings, even where the feature brief paraphrases them.
- The Walday process introduction (Section 8.2) and the Walday ecosystem copy (Section 8.3) are owner-approved on 2026-12-07. They supersede the older Walday wording in `docs/content/walday-content-v1.md`, which is reconciled separately without blocking this feature.
- The card labels and descriptions in Section 8.4 are owner-approved; the demo entries stay dormant until a real approved demo destination exists.
- The existing semantic design tokens, icon conventions, section surfaces, and focus treatment are sufficient; no new token, dependency, or visual language is required.
- English is canonical; Spanish must preserve meaning and tone rather than mirror English word order.

## 8. Editorial Content

### 8.1 Walplay introduction — preserved unchanged

The existing Walplay introduction in the repository MUST remain unchanged. The English implementation reads:

> Walplay was developed through an iterative process that combined product exploration, technical planning, architecture decisions, implementation, and continuous refinement.
>
> The project provided an opportunity to apply Spec-Driven Development to a full-stack application, using structured specifications and implementation plans to align product requirements, technical decisions, and code.
>
> The project was developed independently, with product definition, frontend and backend architecture, implementation, testing, and CI handled as part of the same development process.

The existing Spanish implementation MUST also remain unchanged. This feature does not adopt the differently worded version quoted in the request; see D-001.

### 8.2 Walday process introduction — Approved (2026-12-07)

**English (Approved 2026-12-07)**:

> Walday was developed through an iterative process that combined product definition, user experience exploration, technical planning, implementation, and continuous improvement.
>
> The project used Spec-Driven Development to translate product needs into structured specifications and implementation plans, keeping functional requirements, technical decisions, and development aligned. This approach supported the progressive development of a daily planning application, with particular attention to user experience, the organization of tasks and commitments, and the clarity of the information presented.
>
> The project was developed independently, integrating product definition, architectural decisions, implementation, testing, and experience refinement within a single development process.

**Spanish (Approved 2026-12-07)**:

> Walday se desarrolló mediante un proceso iterativo que combinó la definición del producto, la exploración de la experiencia de usuario, la planificación técnica, la implementación y la mejora continua.
>
> El proyecto utilizó Spec-Driven Development para traducir las necesidades del producto en especificaciones estructuradas y planes de implementación, manteniendo alineados los requisitos funcionales, las decisiones técnicas y el desarrollo. Este enfoque permitió el desarrollo progresivo de una aplicación de planificación diaria, con especial atención a la experiencia de usuario, la organización de tareas y compromisos, y la claridad de la información presentada.
>
> El proyecto se desarrolló de manera independiente, integrando la definición del producto, las decisiones de arquitectura, la implementación, las pruebas y el refinamiento de la experiencia dentro de un mismo proceso de desarrollo.

### 8.3 Walday ecosystem copy — Approved (2026-12-07)

**English (Approved 2026-12-07)**:

> Walday is part of the Wal ecosystem, a collection of independent projects built to explore product development, technology, and user experiences.
>
> Each project has its own purpose and identity while sharing an interest in building thoughtful digital products.
>
> Walplay is another project within the ecosystem, focused on entertainment discovery and personal organization.
>
> Walfolio brings these projects together through a personal portfolio that presents their purpose, development process, and technical foundations.
>
> Explore more projects from the Wal ecosystem as they become available.

**Spanish (Approved 2026-12-07)**:

> Walday forma parte del ecosistema Wal, una colección de proyectos independientes creados para explorar el desarrollo de productos, la tecnología y las experiencias de usuario.
>
> Cada proyecto tiene su propio propósito e identidad, aunque comparten el interés por construir productos digitales bien pensados.
>
> Walplay es otro proyecto del ecosistema, enfocado en el descubrimiento de entretenimiento y la organización personal.
>
> Walfolio reúne estos proyectos mediante un portafolio personal que presenta su propósito, proceso de desarrollo y fundamentos técnicos.
>
> Explora otros proyectos del ecosistema Wal a medida que estén disponibles.

This preserves Walplay's approved ecosystem structure, swaps the viewed product and the other project's focus, and keeps Walfolio as the portfolio layer.

### 8.4 Link-card copy

| Element | English | Spanish | Status |
| --- | --- | --- | --- |
| GitHub primary label | GitHub | GitHub | Approved |
| GitHub description | Explore the source code and development history. | Explora el código fuente y el historial de desarrollo. | Approved |
| Demo primary label | Live Demo | Demo en vivo | Approved, only if a demo is approved |
| Demo description | Explore the deployed application. | Explora la aplicación desplegada. | Approved, only if a demo is approved |

The demo description and label MUST NOT render until a real, publicly available, owner-approved demo destination exists. The GitHub mark and the visible external-link indicator are approved as inline SVG following the existing icon conventions, with no new dependency.

## 9. Discrepancies and Observations

These findings are observations, not additional scope. None may be implemented without explicit approval.

| ID | Observation | Impact |
| --- | --- | --- |
| **D-001** | The feature brief quotes a Walplay introduction that differs in wording from both `docs/content/walplay-content-en-v1.md` §8 and the implemented English catalogue. The differences include "architectural decisions" vs "architecture decisions", "continuous improvement" vs "continuous refinement", "keep ... aligned" vs "align ...", and "within a single development process" vs "handled as part of the same development process". The Spanish text has corresponding differences. | This feature preserves the repository/approved-document wording. The brief's wording must not be substituted without an explicit owner editorial decision. |
| **D-002** | `docs/content/walday-content-v1.md` §8 already contains an approved Walday process introduction, but the current implementation renders no introduction. The brief's proposed introduction is different from the document's existing text. | The owner approved the proposed text on 2026-12-07. The content document is revised by the owner in a separate authorized change; this feature does not edit it, and the reconciliation does not block this feature. |
| **D-003** | `docs/content/walday-content-v1.md` §10 already defines Explore Wal Ecosystem copy and states that Walplay may be linked when its page is available. The current implementation renders neither the region nor the copy. The proposed copy in Section 8.3 adapts Walplay's implemented structure. | The owner approved the proposed copy on 2026-12-07. The content document is reconciled in a separate authorized change; no document is modified here and the reconciliation does not block this feature. |
| **D-004** | Both products are currently `unpublished` in the catalog. Therefore the other-product link inside the ecosystem region cannot render today, even after Walday gains the region. | The copy-only state is the correct current behavior. Publication is explicitly out of scope. |
| **D-005** | The current Project Links region renders a kind tag plus a link button. Its labels are "Source code" and "Live product". The requested pattern uses "GitHub" and "Live Demo". | The card pattern and labels are a deliberate amendment (AM-001), not a bug fix. The prior kind wording remains valid only where the platform still needs a generic kind label. |
| **D-006** | The current process introduction is rendered as one paragraph container. Walday's proposed introduction contains three paragraphs. | The approved multi-paragraph structure must be preserved; it must not be collapsed into one block or split into invented sub-sections. |
| **D-007** | Walday's four screenshots are roughly 1425 × 1157–1527 px, so they are not extreme full-page captures. Walplay's approved viewer was designed for long captures. | Zoom parity is still required, but acceptance must not assume Walday screenshots are thousands of pixels tall. |
| **D-008** | The current icon set has navigation, close, zoom, and fit icons but no GitHub mark and no visible external-link indicator. | A recognizable GitHub mark and external-link indicator are required additions, using the existing icon conventions and no new dependency. |
| **D-009** | The shared viewer already supports both fitted-only and width-scroll-zoom presentation. Walday's content selects the fitted-only mode; Walplay's selects the zoom mode. | The preferred implementation is to reuse the existing shared behavior and remove the Walday-specific limitation, not to fork the viewer. No implementation is authorized yet. |
| **D-010** | Walplay's supporting screenshots already use the approved Masonry composition. | Masonry is a separate active scope. This feature must not touch its layout, order, captions, or behavior. |
| **D-011** | Walday's approved content document describes a lightbox with proportional scaling, background scroll lock, and scroll restoration but does not mention zoom. | This feature extends the Walday behavior to the approved Walplay pattern; the content document remains unmodified and should be reconciled later if the owner wants the documented behavior updated. |
| **D-012** | Existing tests and contracts assert the current tag-plus-button link presentation and the fitted-only Walday behavior. | They will need later, approved updates in the implementation phase. No tests are modified in the Specify phase. |

## 10. Decisions Requiring Owner Approval

All owner decisions below were resolved on 2026-12-07.

| ID | Decision | Resolution |
| --- | --- | --- |
| **A-01** | Approve the Walday process introduction in English and Spanish (Section 8.2). | Approved as written in Section 8.2. FR-061/FR-062 are unblocked. |
| **A-02** | Approve the Walday ecosystem copy in English and Spanish (Section 8.3). | Approved as written in Section 8.3. FR-029 is unblocked. |
| **A-03** | Confirm that Walplay's introduction remains as currently implemented and documented, rather than being replaced by the brief's paraphrase (D-001). | Confirmed. The currently approved Walplay strings are preserved and the brief's paraphrase is not adopted. |
| **A-04** | Decide whether to reconcile the Walday content document with the new introduction and ecosystem copy (D-002, D-003). | Reconciled in a separate owner-authorized documentation change. It does not block this feature, and this feature does not edit the content documents. |
| **A-05** | Approve the card labels and descriptions, including "GitHub", "Live Demo"/"Demo en vivo", and the source description (Section 8.4). | Approved as written in Section 8.4. No demo card renders until a real owner-approved destination exists. |
| **A-06** | Approve the visual addition of a GitHub mark and a visible external-link indicator using existing design conventions (D-008). | Approved: inline SVG following the existing icon conventions, with no new dependency. |
| **A-07** | Confirm that both products remain unpublished and that this feature is presentation-only (FR-077). | Confirmed. No publication action is authorized. |

No open decision remains. The exact wide-width treatment of a single link card is not a specification blocker; it is validated during planning against the existing tokens (see FR-014).

## 11. Architectural Dependencies

The feature depends on, and must integrate with:

- The shared product-detail page composition used by both products.
- The shared Project Links section and its link-resolution and approval gating.
- The shared ecosystem region and the catalog's publication-aware sibling link resolution.
- The shared process section and its paragraph rendering.
- The shared gallery viewer and its presentation-mode selection.
- The product content records and the English/Spanish localization catalogues.
- The product catalog's publication state and approval records.
- The semantic design-token system, shared icon conventions, section shells, and focus treatment.
- The existing contract and component tests that protect links, galleries, gating, and publication.

The feature must reuse these dependencies. It must not create product-specific forks of shared presentation or bypass existing approval gates.

## 12. Scope Boundaries

### In scope

- The four deltas in Section 1.1.
- The shared patterns, copy, localization, accessibility, responsive behavior, and approval records those deltas require.
- Documentation of discrepancies and observations discovered during inspection.

### Out of scope

- Home page design or implementation.
- Redesigning either product page or the shared product-detail structure.
- Redesigning the Walplay lightbox.
- Redesigning either screenshot gallery or changing gallery composition.
- Reworking the Walplay Masonry refinement.
- Modifying approved Walplay editorial content, including its introduction.
- Modifying approved product names, statuses, summaries, capabilities, technical content, architecture, screenshots, or process stages.
- Inventing repository, demo, or ecosystem destinations.
- Publishing either product or changing indexability, metadata, canonical, `hreflang`, or share data.
- Backend, authentication, CMS, analytics, or deployment work.
- New dependencies, build tooling, or design tokens.
- Implementing unrelated visual inconsistencies found during inspection.
- Implementation; planning and task generation are separate authorized phases.

## 13. Evidence and Validation Expectations for Later Phases

This section defines what later phases must be able to verify. It does not authorize that work.

- Automated checks should cover link destinations, external-link safety, demo omission, ecosystem copy and self-link exclusion, zoom levels, return-to-fit, background scroll lock/restoration, focus return, and locale parity where practical.
- Manual checks must cover keyboard-only operation, visible focus, touch operation, reduced motion, screen-reader naming and announcements, and the visual card/section composition.
- Visual validation must use the running implementation at 375, 768, 1024, 1280, and 1440 px. Proposed responsive behavior must not be described as verified reference design.
- Screenshots or recordings used as evidence must come from the implementation, never from design references or mockups.
- Automated accessibility checks do not establish WCAG 2.2 AA conformance and must not be reported as a public conformance claim.
- Any width, browser, or assistive-technology combination that cannot be checked must be documented as not checked rather than reported as passed.
