# Feature Specification: Life Outside Code

**Feature Branch**: `feat/005-life-outside-code`

**Created**: 2026-12-01

**Status**: Draft — included; content approved (D-007); placement recorded (D-008); layout approved as Proposed (D-009). Only the optional photograph and its alt text remain pending; they do not block planning. OD-01 is resolved to full bilingual parity (D-010); OD-06 is resolved as a WCAG 2.2 AA internal target (D-014), and no public conformance is claimed. Nothing in this document authorizes implementation.

**Input**: User description: "Create a specification for an optional personal section called 'Life Outside Code' in Walfolio: a small, optional section that adds personality to the portfolio while preserving its professional tone and visual consistency. One possible element is Zelda, the owner's cat. Use only owner-approved personal content and imagery, invented hobbies/stories/traits are prohibited, and the section must be visually secondary to professional content and easy to omit."

## 1. Purpose and Scope

This specification defines an **optional, conditional** landing-page section that adds a small, human
note to Walfolio without weakening its professional purpose. It covers purpose, placement, content
rules, approved-image presentation, responsive behavior, visual subordination, accessibility,
internationalization, omission behavior, and the evidence required before release.

The section is a short personal aside, not a pet profile, gallery, blog, or social feed. It exists to
make Waldir memorable as a person; it must never compete with the Hero, Professional Experience, Wal
Ecosystem, or Contact.

### 1.1 What this feature delivers when all preconditions are met

- One compact section on the implemented main landing page, placed after the professional and
  ecosystem content.
- A short, natural first-person note about life outside software, limited to owner-approved facts.
- Optionally, an owner-approved mention of Zelda and at most one owner-approved photograph.
- A layout built from existing Walfolio tokens and patterns, visually secondary to professional
  sections.
- Responsive image presentation with declared dimensions, appropriate alternative text, and no
  layout shift.
- An implementation that can be omitted entirely — automatically when its content record is not
  `approved` and therefore does not resolve to `published`, and as a total-retirement path by removing
  one composition entry — without breaking the page.

### 1.2 What this feature does not deliver

- Any personal fact, hobby, story, trait, opinion, or photograph that the owner has not explicitly
  approved.
- A pet profile page, pet gallery, photo album, or standalone "Zelda" content area.
- More than one personal image; a second image constitutes a gallery and requires a specification
  amendment.
- Pet-care information, feeding or medical details, extended adoption narratives beyond the approved
  adoption fact, or veterinary content.
- Personal social media feeds, embedded posts, or user-generated content.
- A blog, newsletter, comments, reactions, or any content authored by visitors.
- A backend, CMS, database, upload flow, authentication, or content-editing interface.
- Analytics, tracking, telemetry, or third-party embeds.
- Generated, synthetic, or AI-produced photographs, or stock images presented as personal.
- New animations, parallax, carousels, hover galleries, or decorative effects.
- Precise location details, addresses, schedules, or other sensitive personal information.
- Languages other than English and Spanish. Full Spanish parity is required site-wide by D-010.
- Any new runtime dependency, icon set, image library, or animation library.

### 1.3 Relationship to the implemented landing page

Spec 002 (Main Portfolio Landing Page) is implemented and merged into `develop`; its section
composition, typed content records, approval-gated assets, language switching, design tokens,
quality scripts, and accessibility baseline are the starting point for this feature. Spec 002
explicitly excluded Life Outside Code and Zelda content (Spec 002 §1.2 and §10), so this section
requires an explicit, recorded addition to the landing-page composition — it cannot be assumed.

The implemented landing-page order (owner decision D-002, as amended by D-004 for video
introductions) is Header → Hero → Skills & Capabilities → About Me → Professional Experience → Wal
Ecosystem → Video Introductions (conditional) → Contact → Footer. `docs/product-overview.md` §7
proposes Life Outside Code **after Video Introductions and before Contact**. That position is now
recorded by D-008 and matches the product-overview proposal. The design documents record the section as
included, placed after Video Introductions and before Contact, with an approved Proposed layout
(D-007/D-008/D-009). See §2.

### 1.4 Current readiness summary

**Ready for planning; optional image pending.** As of 2026-12-01:

- OD-07 is resolved as include; the section is part of the main portfolio page with no navigation
  entry (D-007).
- The English and Spanish heading and note are approved (D-007).
- Placement is recorded after Video Introductions and before Contact (D-008).
- The compact split layout is approved as a Proposed extension, not Airfolio-verified (D-009).
- One photograph is optional and not yet selected; the section may publish without it. English and
  Spanish alternative text will follow the selected photograph.
- Full Spanish parity is required site-wide by D-010; this section's English and Spanish copy is
  approved (D-007).
- OD-06 is resolved site-wide as a WCAG 2.2 AA internal target (D-014); the E6 baseline applies and no public conformance is claimed.

This specification is decision-complete for planning. Implementation remains subject to the
publication gate; the placement and layout records are in place. It does not authorize implementation,
scaffolding, published placeholder content, or a "coming soon" variant. A clearly marked
development-only marker excluded from release is permitted only as described in §2.4.

### 1.5 Approved content (2026-12-01)

The owner approved the following copy; it is recorded in D-007 and MUST be externalized in the i18n
catalog, never hardcoded.

| Locale | Heading | Note | Words |
| --- | --- | --- | --- |
| EN | Life Outside Code | Meet Zelda, my little companion. I adopted her on September 19, when she was just three months old. Since then, she's become part of my everyday life, bringing curiosity, playful moments, and plenty of personality to my days. | 38 |
| ES | La vida fuera del código | Ella es Zelda, mi pequeña compañera. La adopté el 19 de septiembre, cuando tenía apenas tres meses. Desde entonces, se ha convertido en parte de mi día a día, llenándolo de curiosidad, momentos divertidos y mucha personalidad. | 37 |

- The approved personal facts are the adoption day (September 19, without a year) and the age at
  adoption (three months). No other personal fact is approved.
- The section has no CTA and no additional caption unless the approved layout requires one.
- A second image and any generated or stock substitute remain prohibited (FR-023, FR-025).

## Clarifications

### Session 2026-12-01

- Q: ¿Debe exigir el gate de publicación la copia aprobada en inglés Y en español, o puede publicarse la sección solo con inglés aprobado usando el respaldo de idioma? → A: Exigir EN y ES: la publicación requiere copia aprobada en ambos idiomas; el fallback al inglés es solo una salvaguarda ante defectos y nunca una vía de aprobación; OD-01 está resuelto como paridad total por D-010.
- Q: ¿Cuántas imágenes aprobadas puede mostrar la sección como máximo? → A: Una sola: cero o una imagen; una segunda imagen queda fuera de alcance y exige una enmienda de la especificación.
- Q: ¿Debe FR-008 tratar la posición "después de Video Introductions y antes de Contact" como requisito normativo por defecto, o solo como candidata hasta que exista una decisión registrada? → A: Solo decisión registrada: FR-008 exige la posición de una decisión del owner; la propuesta de §7 es candidata, no requisito, y sin decisión la sección no se renderiza.
- Q: ¿Deben las imágenes aprobadas evitar a terceros identificables salvo consentimiento documentado? → A: Terceros con consentimiento: solo pueden aparecer con consentimiento registrado por persona en el asset record, además de los derechos del asset.
- Q: ¿Qué mecanismo garantiza que una sección con aprobación incompleta no se publique: el estado de aprobación del content record la suprime automáticamente, o se elimina manualmente de la composición? → A: Estado autosuprime: un content record que no está en estado `published` no se renderiza aunque su entrada de composición permanezca; quitar la entrada sigue siendo la vía de retirada total.
- Q: ¿Qué tipo de placeholder se permite para Life Outside Code? → A: Solo desarrollo: un marcador claramente identificado como no-release, usado únicamente en desarrollo y pruebas para maquetar el layout; se excluye del build de publicación y el gate verifica 0 marcadores en el release. Ningún placeholder visible se publica.

## 2. Evidence, Authority, and Value Assessment

### 2.1 Authoritative sources

| Source | Governs | What this specification takes from it |
| --- | --- | --- |
| `.specify/memory/constitution.md` | Engineering standards and decision discipline | Principles I–XV; especially design fidelity and token governance, accessibility, i18n readiness, honest content, privacy/static boundary, dependency governance, performance/media, testing, and documentation |
| `docs/product-overview.md` | Product scope | §2 (interests and personality are confirmed content intent), §5 (peers audience, Proposed), §7 row 7 (Life Outside Code, content confirmed/included), §10 C2 (included by D-007), §14 OD-01/OD-05/OD-07 |
| `docs/decisions/D-010-full-bilingual-parity.md` | Owner decision | Full English/Spanish parity (OD-01 resolved); this section's approved copy remains in force |
| `docs/design/design-system.md` | Design tokens | Token names and statuses; no token values are redefined here |
| `docs/design/implementation-decisions.md` | Walfolio adaptation | §3 fixed order, §4 inclusion mapping, §6 responsive proposals, §9.3 image rules, §10 asset requirements, OI-12, OI-13, OI-19 |
| `docs/design/component-inventory.md` | Reusable components | Section headers, media/content split, tag pill, footer link groups; no personal-gallery component exists |
| `docs/design/design-reference.md` | Airfolio reference | Desktop band rhythm and diagonal transitions; no Life Outside Code reference exists |
| `specs/002-portfolio-landing-page/spec.md` and `plan.md` | Implemented landing page | Section composition, approval-gated assets, omission behavior, i18n, quality gates |
| `specs/004-bilingual-video-introductions/spec.md` | Conditional-section precedent | Conditional inclusion, omission instead of stubbing, publication gate, owner-input discipline |
| `docs/decisions/D-002-portfolio-landing-page.md` | Owner decisions | Confirmed landing-page section order and exclusions |
| `docs/decisions/D-004-video-section-placement.md` | Owner decisions | Video placement after Wal Ecosystem; placement precedent for a conditional section |
| `docs/decisions/D-007-life-outside-code.md` | Owner decisions | Inclusion in MVP, approved EN/ES copy, no navigation entry, optional image pending, approved personal facts |
| `docs/decisions/D-008-life-outside-code-placement.md` | Owner decisions | Placement after Video Introductions and before Contact |
| `docs/decisions/D-009-life-outside-code-layout.md` | Owner decisions | Approved Proposed compact split layout, responsive behavior, and no-image variant |

### 2.2 Value assessment

**The section's value is now an owner decision, not an engineering judgment.** The evidence is
deliberately separated from preference:

| Consideration | Evidence | Assessment |
| --- | --- | --- |
| Personality is in scope | `docs/product-overview.md` §2 lists "professional journey, interests, and personality" as confirmed presentation content | Supports *some* personal content |
| Audience value | §5 lists "Developers and peers" and places "Life Outside Code" as a content priority | Plausible; the owner has confirmed the section |
| Product goals | §9 lists seven goals; none mentions personal life or memorability | The section is not required by a product goal, but is an owner priority |
| MVP status | Included by D-007 (2026-12-01) | Confirmed by the owner |
| Existing coverage | About Me already carries background and approach | The approved note adds personal material About Me does not carry |
| Portfolio purpose | §2 describes a professional portfolio, not a lifestyle site | Professional focus remains the priority constraint |
| Design basis | No Airfolio reference; a Proposed layout was approved (D-009) | The layout is a Proposed extension, not Airfolio-verified |
| Content basis | English and Spanish copy approved (D-007); image optional and pending | Content can be written honestly today |

**Conclusion**: the owner decided to include the section and approved the content (D-007). Placement
(D-008) and layout (D-009) are recorded. The engineering obligation is to keep it honest, brief, and
visually secondary; the optional photograph can follow without blocking planning. No personal material
is invented: the approved note in §1.5 is the only personal content authorized.

### 2.3 Precondition audit (2026-12-01)

| Precondition | Required | Observed state | Result |
| --- | --- | --- | --- |
| OD-07 inclusion decision | Owner chooses in-MVP, deferred, or omitted | Decided: in MVP (D-007) | **Satisfied** |
| Approved section topic and copy (EN and ES) | Owner-written or owner-approved first-person text in both languages; the English fallback is not an approval path | Approved 2026-12-01 (D-007) | **Satisfied** |
| Approved image | Zero or one real, owner-supplied, owner-approved personal image with rights and alt text | No image selected; optional and non-blocking for content approval | **Pending with the image; blocks image use only** |
| Zelda content approval | Explicit approval of every mention and image of Zelda | Name, wording, and possible photograph approved (D-007) | **Satisfied** |
| Third-party consent (images) | Recorded consent for every identifiable person other than the owner | Not applicable until an image is selected | **Required only if the selected image shows an identifiable third party** |
| Placement decision | Recorded addition to the D-002 order and design-document order | Recorded: after Video Introductions and before Contact (D-008) | **Satisfied** |
| Navigation decision | Whether the section appears in header/footer navigation | Recorded: no entry (D-007) | **Satisfied** |
| Layout approval | Recorded approval of a Proposed extension layout | Approved as Proposed (D-009); not Airfolio-verified | **Satisfied** |
| Privacy boundary | Owner confirms what personal facts may be public | Approved facts recorded in D-007 (adoption day, age at adoption) | **Satisfied for the approved facts** |
| Spanish depth | OD-01 depth and section labels | ES copy for this section approved (D-007); OD-01 resolved to full parity (D-010) | **Satisfied for this section; full parity required site-wide** |
| Accessibility target | OD-06 | Resolved site-wide (D-014): WCAG 2.2 AA internal target; E6 baseline applies; no public conformance claim | **Internal target and E6 baseline required at release** |
| Spec 002 implemented and merged | Landing-page architecture present | Implemented on `develop` (commit `00459a8`, PR #7) | **Satisfied** |

The audit records the current state. Content, placement, and layout are resolved; the only remaining
open item is the optional image and its alternative text. No stock photo, generated image, invented
hobby list, "coming soon" panel, or generic copy may stand in for a missing image.

### 2.4 Decision for the missing-content case: omit, do not stub

The governing documents resolve the unavailable case:

- `docs/product-overview.md` §10 includes Life Outside Code by D-007; content is approved and the
  image is optional.
- `docs/product-overview.md` §14 OD-07 is resolved as in-MVP.
- `docs/design/implementation-decisions.md` §4 and OI-12 record the section as included with content
  approved, placement by D-008, and layout by D-009; only the optional image and its alternative text
  remain open. The constitution's DEF-13 row records the same resolution (version 1.0.3). OD-05 /
  DEF-09 is resolved for order and mapping by D-013 (2026-12-02), and this section's recorded
  placement is ratified; per-section visual fidelity remains Proposed pending visual validation.

**Decision**: if any required input is missing or unapproved at the publication gate, the section is
**not rendered in published output**. It is omitted, not stubbed. The published page shows the normal
professional landing page with no empty band, no placeholder heading, no disabled card, no broken
anchor, and no navigation entry pointing to it. A visible "coming soon" or "personal section"
placeholder is not authorized by the current product scope and would require a Product Overview
amendment and explicit owner approval.

**Development-only exception (owner decision, 2026-12-01)**: a clearly marked development marker, such
as the existing `PendingContent`/`AssetSlot` pattern, MAY be used in local development and tests to
exercise the section's layout before approval. It MUST be identifiable as non-release content, MUST
NOT carry invented copy, MUST be excluded from the publication build, and MUST NOT appear in any
published page. The publication gate verifies that the release output contains zero such markers for
this section.

Unlike an optional media player, this section has no runtime error state of its own: it is either
present with approved content or absent. A broken image after publication is a content defect
handled by the image rules in §Requirements, not a reason to keep a misleading empty surface.

### 2.5 Publication gate

Publication MUST NOT begin until all of the following are true:

1. OD-07 is decided as include, and the decision is recorded (D-007 satisfies this item).
2. The owner supplies and approves the final English and Spanish copy: section heading and body,
   with no invented facts. Both languages are required; the English fallback is not an approval path
   and cannot satisfy this gate. D-007 satisfies this item. OD-01 is resolved to full parity by
   D-010, so this gate remains required.
3. The owner explicitly approves every personal detail made public, including whether Zelda is named
   or shown, and confirms no sensitive or precise-location information is included. D-007 satisfies
   this item for the approved facts.
4. The owner supplies the approved image — zero or one — with rights, source, intrinsic dimensions,
   approved alternative text, and, where any identifiable person other than the owner appears,
   recorded per-person consent; no generated or stock image is used. If no image is approved, a
   recorded no-image decision satisfies this item and the section publishes without media. The
   production `absent` image record recorded alongside D-007 is that no-image decision. An `approved`
   record missing its source, dimensions, rights, alt text, or required consent is treated as not
   approved: the resolver drops the image and publishes text-only instead of omitting the section
   (contract §5).
5. The placement decision is recorded and the D-002 order and design documents are amended through
   the documented process (not silently). D-008 satisfies this item.
6. The layout is approved as a Walfolio Proposed extension and is not presented as Airfolio-verified.
   D-009 satisfies this item.
7. The header/footer navigation decision is recorded; D-007 records no entry, so the section MUST NOT
   appear in navigation.
8. English and Spanish labels are approved and complete in the message catalog, consistent with full
   parity (D-010). D-007 approves this section's copy; other sections remain content-gated.
9. Visual validation at desktop, tablet, and mobile widths is planned and records the section as
   secondary to professional content.
10. The section's omission path is verified: a content record that does not resolve to `published`
    (for example, `pending` or `withdrawn`) does not render even when its composition entry remains,
    the page builds and tests pass with the section absent, and the release build contains zero
    development-only markers for this section.

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 - Glimpse a human side without losing the professional thread (Priority: P1)

A visitor who has read the professional sections reaches a short, calm personal note, understands
that Waldir has a life outside software, and continues to Contact without the page feeling like a
different website.

**Why this priority**: This is the section's only reason to exist. If it distracts from the
professional narrative or reads as filler, it should not ship.

**Independent Test**: With approved copy and the approved image (or no image) available, read the section in context
at desktop and mobile and confirm it is brief, natural, and visually subordinate to the adjacent
professional sections; then remove the section's content record and confirm the page remains intact.

**Acceptance Scenarios**:

1. **Given** the published section, **When** the visitor scrolls from the preceding section to Contact,
   **Then** the section appears as a single compact band with one heading and a short note, and no
   competition with the surrounding professional sections.
2. **Given** the published copy, **When** it is reviewed against the approved content record,
   **Then** every personal fact in the section matches the approval and nothing is added.
3. **Given** a visitor using a screen reader, **When** the section is reached, **Then** the heading is
   announced at the section level and each meaningful image has approved alt text.
4. **Given** the owner decides not to include the section, **When** the page is built, **Then** the
   section is absent and the remaining page is unchanged.

### User Story 2 - See an appropriate personal photo at any device size (Priority: P2)

A visitor on a phone, tablet, or desktop sees the approved personal photo displayed crisply, without
layout shift, cropping that hides the subject, or oversized downloads. The section must remain
complete when no photograph has been approved.

**Why this priority**: The image is the section's main potential visual element and the main risk to
performance and layout stability.

**Independent Test**: Load the section with the single approved image at 375, 768, 1024, 1280, and
1440 px and confirm correct aspect ratio, reserved space, no horizontal overflow, and acceptable
download size; repeat with no image at all.

**Acceptance Scenarios**:

1. **Given** an approved image with declared dimensions, **When** it loads, **Then** the layout
   reserves its space and no content shifts.
2. **Given** a mobile width, **When** the section renders, **Then** the image scales within the
   gutters without overflow, distortion, or cropping that removes the subject.
3. **Given** the section is below the fold, **When** the page initially renders, **Then** the image
   is not downloaded until the section approaches the viewport.
4. **Given** the image fails to load after publication, **When** the visitor reaches the section,
   **Then** the layout does not collapse and no replacement or fabricated image is shown.

### User Story 3 - Use the section with assistive technology or in either site language (Priority: P3)

A keyboard or screen-reader visitor can read the section in a logical order, and an English or
Spanish visitor sees complete, natural, approved copy with no machine translation.

**Why this priority**: Accessibility and i18n are constitutional requirements; a personal aside is
not exempt from them.

**Independent Test**: Navigate the section with the keyboard only and with a screen reader in both
site languages; confirm reading order, heading level, alt text, absence of interactive traps, and
complete labels.

**Acceptance Scenarios**:

1. **Given** keyboard-only use, **When** the section is reached, **Then** no keyboard trap exists and
   any interactive element is reachable with a visible focus indicator.
2. **Given** an English or Spanish locale, **When** the section is rendered, **Then** all its copy,
   labels, and image alternatives come from the message catalog and no hardcoded text appears.
3. **Given** a Spanish translation key missing after publication (a defect), **When** the Spanish
   locale is active, **Then** the prescribed English fallback applies, the section does not break,
   and the defect fails the publication gate rather than being accepted as an approved state.
4. **Given** zoom, high contrast, or reduced motion, **When** the section is viewed, **Then** content
   remains readable and no information depends on color or animation.

### User Story 4 - Keep the section easy to remove (Priority: P4)

The owner can leave the section out now or remove it later without touching the header, navigation,
page layout, metadata, tests, or bundle structure.

**Why this priority**: The section is explicitly optional. Its removal cost determines whether it is
a safe addition.

**Independent Test**: Remove the section from the landing-page composition and delete its content
record; confirm the header, skip link, navigation, section order, anchors, metadata, build, and test
suite remain correct.

**Acceptance Scenarios**:

1. **Given** the section is removed, **When** the header and footer are inspected, **Then** no
   navigation entry, anchor, or label references it.
2. **Given** the section is removed, **When** the page is built, **Then** no gap, empty band, broken
   divider, or orphaned asset remains.
3. **Given** the section is removed, **When** the quality gates run, **Then** they pass without
   modifying unrelated sections.

### Edge Cases

- The owner approves a mention of Zelda but no photograph: the section ships without an image and
  does not show an empty media frame.
- The owner approves a photograph but not a name: no name is invented or implied.
- The owner approves the single image: the layout remains balanced at every width and does not reserve
  a second media slot; there is no two-image case.
- An approved image includes an identifiable person other than the owner: it must not publish without
  recorded per-person consent in the asset record.
- The owner approves no image at all: the section ships as a single compact column with no media slot
  and no empty frame.
- The approved copy is very short or very long within its limit: the layout must not create an
  awkward empty area, and the copy cap still applies.
- Spanish copy expands significantly: no clipping, truncation, or overflow; headings reflow.
- The image's intrinsic aspect ratio differs from the layout's ideal: preserve the real aspect ratio,
  do not stretch, and never crop in a way that misrepresents the subject.
- The section lands adjacent to a navy Contact band: it must not visually merge into the conversion
  band or pull attention from it.
- A visitor with images disabled or a failing image request: text remains complete and the band
  rhythm is preserved.
- The section is omitted: no conditional layout rule leaves a gap or breaks the diagonal transition.
- The owner later withdraws approval for a detail: the content record is updated and the section
  either ships without that detail or is omitted; stale approved-looking content is not left behind.
- The site language changes while the section is visible: copy switches without layout breakage; no
  reload requirement is introduced by this section.

## Requirements *(mandatory)*

### Functional Requirements

#### Availability and omission

- **FR-001**: The section MUST be treated as optional. It MUST render only when its content record is
  `approved` with a non-empty approval reference (resolving to the `published` availability state)
  and every publication-gate input in §2.5 is satisfied.
- **FR-002**: When any required input is missing, unapproved, or withdrawn, the section MUST be
  omitted entirely from published output. A content record that does not resolve to `published` (for
  example, `pending` or `withdrawn`) MUST NOT render even if its composition entry remains. Published
  output MUST NOT render a placeholder, empty band, disabled panel, "coming soon" copy, or fabricated
  content. A clearly marked development-only marker MAY render only outside the publication build,
  as defined in §2.4; it MUST NOT be presented as owner content or released.
- **FR-003**: Omission MUST NOT leave a broken anchor, empty heading, dead navigation link, visual
  gap, or altered band rhythm in the landing page.
- **FR-004**: The section MUST NOT be added to header or footer navigation unless the owner explicitly
  approves it; without that approval, no in-page navigation entry may reference it.
- **FR-005**: Removing the section entirely MUST be possible by removing its composition entry and its
  content record, without editing unrelated sections, the header, the footer, page metadata, or shared
  components. Setting the content record to `pending` or `withdrawn` is the lighter omission path and
  MUST NOT require removing the composition entry.
- **FR-006**: The section MUST NOT be required for any other section, link destination, test fixture,
  or build step.
- **FR-007**: The section MUST NOT be counted as published in release evidence unless its approved
  English and Spanish copy, its approved image (if any, with consent for any identifiable third
  party), and its approvals are present and verified.

#### Placement and visual subordination

- **FR-008**: The section MUST use the placement recorded in an owner decision record, applied through
  the documented process with the design documents amended. D-008 records the placement after Video
  Introductions and before Contact; if Video Introductions is omitted, the section remains after Wal
  Ecosystem and before Contact. A different position requires a new decision record; without a
  recorded placement, the section MUST NOT render.
- **FR-009**: The recorded placement MUST NOT put the section above the Hero, between professional
  sections in a way that interrupts their sequence, or inside the Contact band.
- **FR-010**: The section MUST remain visually secondary to the Hero, Professional Experience, About
  Me, Wal Ecosystem, and Contact. It MUST use a single compact band with no primary call to action
  and no filled primary button.
- **FR-011**: The section MUST NOT introduce a new visual identity, a full-bleed accent band, a
  testimonial-style layout, an image gallery, or a decorative hero treatment.
- **FR-012**: The section's content volume MUST stay within an owner-approved compact limit: one
  section heading and a short note, plus at most one optional image. The note MUST NOT exceed the
  approved word limit in either language (a maximum of 70 words per locale unless the owner approves
  more in writing).
- **FR-013**: The section MUST NOT outrank professional sections in heading hierarchy or visual weight,
  and it MUST NOT reduce the prominence of the Contact action.

#### Content and honesty

- **FR-014**: Only personal information explicitly approved by the owner MAY appear. No hobby, story,
  interest, trait, opinion, date, place, or biographical fact may be inferred, invented, or expanded.
- **FR-015**: Zelda MAY be mentioned or shown only after explicit owner approval of the final wording
  and the final image. Without that approval, neither the name nor the image may appear.
- **FR-016**: The section MUST NOT include sensitive personal information, precise location details,
  addresses, schedules, workplace details, family details, or medical information, and MUST NOT include
  personal information about any third party who has not consented.
- **FR-017**: The section MUST NOT include pet-care instructions, feeding or medical details, adoption
  narratives beyond the approved adoption facts in D-007, or veterinary content.
- **FR-018**: The copy MUST use a natural, first-person voice consistent with the portfolio, not
  marketing language, superlatives, or calls to engagement.
- **FR-019**: The section MUST NOT claim that the owner has interests, availability, or a lifestyle
  beyond what the owner approved.
- **FR-020**: The section MUST NOT duplicate the About Me section's professional narrative; if the
  approved content adds nothing beyond About Me, the section MUST be omitted.
- **FR-021**: A repository-maintained content record MUST declare the approval reference, the
  approval state, and the message keys for the approved heading and body; the approved copy itself
  MUST live in the English and Spanish message catalogs (FR-056–FR-058) and MUST NOT be duplicated in
  the record. The approval state MUST resolve to the Section Availability State: only `published`
  renders; `omitted` never renders. Unapproved content MUST NOT publish.
- **FR-022**: Content changes MUST require re-approval; stale or withdrawn content MUST NOT remain
  published.

#### Images and assets

- **FR-023**: Only real, owner-supplied, owner-approved photographs or approved visual assets MAY be
  used. Generated, synthetic, AI-produced, or stock images presented as personal are prohibited. An
  identifiable person other than the owner MAY appear only with recorded per-person consent in the
  asset record; otherwise the image MUST NOT be used.
- **FR-024**: The section MUST NOT generate fictional personal photographs or illustrative
  substitutes for missing images.
- **FR-025**: The image set MUST contain zero or one approved image; a second image is out of scope
  and requires a specification amendment. The section MUST NOT become a gallery.
- **FR-026**: Every meaningful image MUST have approved, descriptive alternative text in both site
  languages; an image that is purely decorative MUST be hidden from assistive technology and MUST
  still be an approved asset.
- **FR-027**: Alternative text MUST describe the image factually and MUST NOT invent context,
  relationship, location, or story.
- **FR-028**: Every image MUST declare intrinsic dimensions or an aspect ratio, and the layout MUST
  reserve its space so the image cannot cause layout shift.
- **FR-029**: Images MUST use efficient, modern formats with responsive sources appropriate to the
  delivery approach, and MUST NOT ship oversized files.
- **FR-030**: Images below the fold MUST be lazy-loaded; the section MUST NOT force eager loading of
  personal media.
- **FR-031**: An approved image MUST NOT contain text that requires translation; if it does, a
  localized, owner-approved alternative MUST be supplied per language.
- **FR-032**: Asset rights, source, approval state, alternative text, and any required third-party
  consent MUST be recorded in the repository-supported asset record; an asset without recorded
  approval or required consent MUST NOT publish.
- **FR-033**: If an approved image later fails to load, the section MUST preserve its layout, expose
  the image's alternative text or a neutral non-deceptive state, and MUST NOT substitute a fabricated
  or unrelated image.

#### Design-system consistency

- **FR-034**: The section MUST use existing semantic tokens from `docs/design/design-system.md` for
  color, typography, spacing, radii, borders, and layout. Arbitrary values that bypass the token
  system are prohibited.
- **FR-035**: The section MUST preserve the Airfolio visual language: section band rhythm, existing
  section-header pattern, typography scale, surfaces, and border/radius treatment.
- **FR-036**: Any new composition required by this section MUST be recorded as a Proposed Walfolio
  extension, justified, and approved before implementation; it MUST NOT be presented as
  Airfolio-verified.
- **FR-037**: The section MUST NOT introduce new colors, gradients, shadows, type styles, or
  decorative shapes beyond the approved token set.
- **FR-038**: The section MUST NOT introduce animations, parallax, carousels, hover galleries, or
  decorative effects; no motion is required by this feature.
- **FR-039**: If any non-essential transition is later introduced through an approved change, it MUST
  respect the visitor's reduced-motion preference.

#### Responsive presentation

- **FR-040**: The section MUST render correctly at the supported widths used by the landing page,
  including 375, 768, 1024, 1280, and 1440 px.
- **FR-041**: At desktop width, the section MUST use a compact composition consistent with the
  proposed media/content split or a single compact column, approved before implementation.
- **FR-042**: At tablet width, the section MUST remain compact, reducing to a stacked composition
  where the width requires it, without fixed heights.
- **FR-043**: At mobile width, the section MUST use a single column, full-width-within-gutters media,
  and text that wraps without clipping or horizontal overflow.
- **FR-044**: Images MUST preserve their intrinsic aspect ratio at every width and MUST NOT be
  stretched or distorted.
- **FR-045**: Spanish copy expansion MUST NOT cause clipping, truncation, or horizontal scrolling at
  any supported width.
- **FR-046**: The section MUST NOT be hidden at any supported width to make the layout fit, and its
  omission MUST NOT leave responsive gaps.

#### Accessibility and semantics

- **FR-047**: The section MUST be a semantic section with one section-level heading consistent with
  the page's existing heading hierarchy; it MUST NOT introduce a second H1.
- **FR-048**: The heading MUST expose a meaningful accessible name for the section; if the section has
  an in-page destination, the heading MUST remain the accessible target when the destination is
  focused.
- **FR-049**: All content MUST be reachable and readable with a keyboard and a screen reader in a
  logical reading order, with no keyboard trap.
- **FR-050**: Any interactive element introduced by this section MUST have a meaningful accessible
  name, a visible focus indicator, and an effective target of at least 44 × 44 px.
- **FR-051**: Personal images MUST follow FR-026 and FR-027; decorative elements MUST be ignored by
  assistive technology.
- **FR-052**: No meaning may depend on color alone, including any approved status or caption.
- **FR-053**: Text MUST remain readable at zoom and in high-contrast conditions, without loss of
  content or overlap.
- **FR-054**: The document language MUST continue to reflect the active locale; the section MUST NOT
  hardcode a language inconsistent with the page locale.
- **FR-055**: The project MUST NOT claim WCAG 2.2 AA or any conformance level because of this
  section; WCAG 2.2 AA is the internal target (D-014) and OI-15 remains unresolved.

#### Internationalization

- **FR-056**: All user-facing text in the section MUST be externalized into the structured translation
  resources; hardcoded copy inside the section is prohibited.
- **FR-057**: Approved English and Spanish keys MUST both exist for the heading, body copy, image
  alternative text, and any label before publication. The English fallback applies only to a missing
  Spanish key after publication (a defect); it MUST NOT be used to publish a section whose Spanish
  copy is unapproved, and a missing approved Spanish key MUST fail the publication gate. The runtime
  resolver resolves the active locale only; the both-language requirement is verified by the catalog
  contract tests (T026) rather than inferred from fallback output.
- **FR-058**: The Spanish version MUST be owner-approved; machine translation MUST NOT be published.
- **FR-059**: The section MUST present its approved English and Spanish copy under full parity (D-010)
  and MUST NOT imply parity for other sections whose content is not approved.
- **FR-060**: Switching the site language MUST update the section without requiring a full reload, in
  line with the existing language switcher behavior.

#### Performance, privacy, dependencies, and architecture

- **FR-061**: The feature MUST NOT introduce a new runtime dependency, icon library, image library,
  animation library, or third-party service.
- **FR-062**: The feature MUST rely on the platform's native media capabilities and Walfolio's
  existing shared components; it MUST NOT add a speculative abstraction or a library for a capability
  the platform already provides.
- **FR-063**: The feature MUST NOT add analytics, tracking, telemetry, advertising, profiling, or
  third-party requests.
- **FR-064**: The feature MUST NOT add a backend, CMS, database, upload flow, authentication, or
  content-editing interface.
- **FR-065**: Personal content and images MUST be authored in the repository and version-controlled.
- **FR-066**: The section MUST NOT degrade the landing page's measured loading behavior; its media
  MUST follow FR-028 through FR-030.
- **FR-067**: Tests MUST cover the published and omitted states, image alternatives, copy/asset
  approval gating (including that a non-`published` record does not render while its composition entry
  remains), third-party consent gating, locale fallback, and the absence of navigation references when
  omitted.
- **FR-068**: Test fixtures and any development-only marker used before approval exists MUST be
  clearly marked, excluded from published output, and never presented as owner content. The release
  build MUST contain zero development markers for this section.

### Key Entities *(include if feature involves data)*

- **Personal Content Record**: One locale-agnostic record for the section. Key attributes: message
  keys for the approved heading and body (the copy itself lives in the English and Spanish
  catalogs), approval state (resolves to the Section Availability State; only `published` renders),
  approval reference, the approved personal facts, and notes.
- **Personal Image Asset**: An approved photograph or asset; at most one personal image may be
  approved, and in this feature it is always meaningful (a decorative personal image is out of
  scope). Key attributes: source, intrinsic dimensions or aspect ratio, locale-specific alternative
  text, approval state, rights note, third-party consent record (if any identifiable person other
  than the owner appears), whether it contains text requiring translation, and the source format.
- **Section Availability State**: Derived from the content record's approval state and the publication
  gate. One of `omitted` (any precondition unmet, approval withdrawn, or owner declined) or `published`
  (copy in both languages, at most one image with any required consent, approvals, placement, and
  layout approval complete). Only `published` renders.
- **Placement Decision**: The recorded position in the landing-page order and the navigation decision
  (entry or no entry).
- **Approval Decision (OD-07)**: The owner's choice among in-MVP, deferred, or omitted.
- **Layout Approval Record**: The approved Proposed extension composition and any recorded deviation
  from the reference.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In 100% of published builds, the section contains exactly one section heading, one short
  approved note, and zero or one approved image; 0 sections exceed the approved word limit.
- **SC-002**: 100% of personal facts and images are traceable to a recorded owner approval; 0 invented
  hobbies, stories, traits, locations, or generated photographs are present; 100% of identifiable
  third parties in approved images have recorded per-person consent.
- **SC-003**: The section occupies at most one compact band at every supported width, contains at most
  one image, and contains 0 primary filled buttons, 0 accent conversion bands, and 0 gallery or
  carousel controls.
- **SC-004**: At 1440 px, the section's visual height does not exceed the height of a single standard
  section band and is visually subordinate to the Hero, Experience, and Wal Ecosystem sections in a
  side-by-side review by the owner.
- **SC-005**: 100% of section color, type, spacing, radius, and layout values resolve to existing
  semantic tokens; 0 unjustified arbitrary visual values are present.
- **SC-006**: At 375, 768, 1024, 1280, and 1440 px, there is 0 horizontal overflow, 0 clipped text, and
  0 distorted images; every image preserves its intrinsic aspect ratio.
- **SC-007**: 0 layout shifts are attributable to the section's images, and 0 images above the fold
  are lazy-only where eager loading is required; below-the-fold images are lazy-loaded.
- **SC-008**: 100% of meaningful images have approved, locale-appropriate alternative text; 100% of
  decorative elements are hidden from assistive technology; 0 images lack an accessible description.
- **SC-009**: Automated accessibility checks report 0 critical or serious violations for the section,
  and a manual keyboard/screen-reader pass verifies logical reading order and focus behavior with 0
  traps.
- **SC-010**: Omitting the section — by unsetting the content record's approval (`pending`/
  `withdrawn`) or by removing its composition entry — produces a build with 0 broken anchors, 0 dead
  navigation links, 0 empty bands, and an otherwise unchanged landing page. A record that does not
  resolve to `published` never renders.
- **SC-011**: All five canonical quality gates pass — `lint`, `format:check`, `typecheck`, `test`, and
  `build` — with 0 unexpected console warnings, 0 unhandled rejections, and coverage at or above the
  existing thresholds.
- **SC-012**: 0 new runtime dependencies, 0 third-party requests, and 0 analytics or tracking scripts
  are introduced by the section.
- **SC-013**: 100% of English and Spanish message keys required by the section exist and are approved
  before publication, and the section renders in both site languages without hardcoded copy; 0
  published sections rely on the English fallback for approved copy.
- **SC-014**: 0 WCAG conformance claims are made as a result of this section.

## Responsive Presentation

**Status: Approved as Proposed (D-009); not Airfolio-verified.** No reference layout exists for this
section. The compact split composition is approved for implementation; tablet and mobile behaviors
remain unverified and require visual validation (OI-19).

| Width band | Composition | Image presentation | Copy |
| --- | --- | --- | --- |
| Desktop (≥ 1280 px) | Compact media/content split within `layout.container`; single band with existing section padding. With no image, a single compact column | One approved image in the media column at `radius.media`, intrinsic aspect ratio preserved, restrained elevation consistent with existing media | Heading at `type.h2` (or approved section-heading token) and short body; no CTA |
| Tablet (768–1279 px) | Stacks when the split would compress the copy; no fixed heights | Image full content width within the media column; aspect ratio preserved | Heading and body remain readable; Spanish expansion accommodated |
| Mobile (< 768 px) | Single column; image and text stack in reading order | Image full width inside gutters; no horizontal scrolling; no crop that removes the subject | Text wraps without truncation; approved word limit still applies |

- Validation widths are 375, 768, 1024, 1280, and 1440 px; 1440 px is the verified landing-page
  reference width, but the section itself has no verified reference.
- The section MUST preserve the existing band rhythm and diagonal transitions and MUST NOT leave a gap
  when omitted.
- The approved image set contains zero or one image; there is no two-image composition. An approved
  one-image layout MUST NOT reserve an empty second media slot at any width.
- With no approved image, the section renders as a single compact column with no media slot and no
  empty frame.
- The section MUST NOT be visually adjacent to and visually indistinguishable from the navy Contact
  band; band boundaries and contrast must remain clear.

## Accessibility and Language Identification

- **Structure**: one semantic section with one section-level heading in the existing hierarchy; no
  second H1. See FR-047–FR-048.
- **Images**: approved descriptive alt text in both site languages for meaningful images; decorative
  elements hidden from assistive technology. See FR-026–FR-027, FR-051.
- **Keyboard**: any interactive element reachable and operable with a visible focus indicator and no
  trap; target size at least 44 × 44 px. See FR-049–FR-050.
- **No color-only meaning**: any status or label carries text or programmatic meaning. See FR-052.
- **Zoom and contrast**: content remains readable at zoom and in high contrast. See FR-053.
- **Language**: document language reflects the active locale; all copy is externalized; English
  fallback applies. See FR-054, FR-056–FR-060.
- **Motion**: the feature introduces no animation; any future non-essential transition must respect
  `prefers-reduced-motion`. See FR-038–FR-039.
- **Conformance**: WCAG 2.2 AA is the internal target (D-014); the E6 baseline applies and no public
  WCAG claim is permitted (FR-055, SC-014).

## Visual Presentation and Design Constraints

**Status: Approved as Proposed (D-009) — not Airfolio-verified.**

The section does not exist in the Airfolio reference. Every layout decision must be recorded as a
Walfolio Proposed extension before implementation and must be approved through a decision record.

- **Section structure**: reuse the existing section-header pattern; one section heading and short
  supporting copy. No sidebar, no full-bleed band, no decorative hero.
- **Tokens**: color from `color.white`/`color.surface-subtle`, text from `color.navy-800` and
  `color.navy-700`, secondary copy from `color.text-muted`; type from `type.h2`, `type.text-lg`, or
  `type.text-md`; spacing from the `space.*` scale; media radius from `radius.media`; card surfaces,
  if any, from `radius.card` and `color.border-subtle`. Values are not redefined here — the design
  system remains authoritative.
- **Media**: zero or one approved image, with `radius.media` and a stable aspect
  ratio. The image must not be presented as a testimonial, product screenshot, or portfolio evidence.
- **Prohibited**: invented statistics, decorative metrics, primary button fills, accent conversion
  bands, photo grids, captions styled as testimonials, and decorative shapes beyond the approved set.
- **Reference fidelity**: the page must still read as the Airfolio-based Walfolio design; the section
  must not introduce an alternative layout language.

## Open Questions and Blocking Dependencies

Owner inputs, not engineering choices. Resolved entries are retained for traceability; unresolved
entries are the remaining blockers.

| ID | Question / input | Blocks | Default until resolved | State |
| --- | --- | --- | --- | --- |
| OQ-01 | Is Life Outside Code included, deferred, or omitted? (OD-07) | Everything | — | **Resolved: in MVP (D-007)** |
| OQ-02 | Which personal topics may be published, and what is the approved final copy in English and Spanish? | Content model, copy | — | **Resolved: EN/ES copy approved (D-007)** |
| OQ-03 | Is Zelda approved for mention, image, both, or neither, and with which exact wording? | Content, images | — | **Resolved: name, wording, and possible photo approved (D-007)** |
| OQ-04 | Which personal image is approved (zero or one), with source, rights, dimensions, alternative text, and any required third-party consent? | Image presentation | No image; section publishes without media | **Open: image selection pending; non-blocking for content** |
| OQ-05 | What personal facts are off-limits (location, schedule, family, workplace)? | Privacy boundary | — | **Resolved for the approved facts (D-007)** |
| OQ-06 | Where in the landing-page order does the section go, and is it in navigation? | Placement, navigation | — | **Resolved: no navigation entry (D-007); after Video Introductions, before Contact (D-008)** |
| OQ-07 | Is a one-image compact split, a single column, or another composition approved? | Layout approval | — | **Resolved: compact split on desktop, stacked on tablet/mobile, single column without image (D-009)** |
| OQ-08 | What word limit is approved for the note? | Content volume | — | **Resolved: default 70; notes are 38 and 37 words** |
| OQ-09 | Does the video section ship first, and does its presence affect placement? | Order | — | **Resolved: after Video Introductions; if the video is omitted, after Wal Ecosystem (D-008)** |
| OQ-10 | Does the approved image show an identifiable person other than the owner, and is per-person consent recorded? | Image, privacy | No identifiable third party; any such image is excluded | **Open: applies only if the selected image shows a third party** |

## Out of Scope

- A pet profile page, pet gallery, photo album, or dedicated Zelda page.
- Any placeholder visible in published output, including "coming soon" or "personal section" copy. A
  clearly marked development-only marker excluded from release is permitted per §2.4.
- Pet-care, feeding, medical, or veterinary information, and adoption narratives beyond the approved
  adoption fact.
- Personal social media feeds, embedded posts, or third-party profile widgets.
- User-generated content, comments, reactions, or visitor submissions.
- A backend, CMS, database, upload interface, authentication, or content-management workflow.
- Analytics, tracking, telemetry, advertising, or measurement of this section.
- Generated, synthetic, or AI-produced personal images; stock imagery presented as personal.
- New hobbies, stories, interests, traits, or biography invented to fill the section.
- Precise location, address, schedule, family, workplace, or other sensitive details.
- Additional languages beyond English and Spanish. Full Spanish parity is required, not out of scope (D-010).
- New visual identity, decorative motion, galleries, carousels, or animation libraries.
- Changes to the Hero, About Me, Experience, Wal Ecosystem, Contact, header, footer, or navigation
  beyond an approved optional anchor decision.
- Any broader product-scope change (contact mechanism, analytics, hosting, routing).

## Assumptions

- OD-07 is decided as include (D-007), and the section is part of the main portfolio page with no
  navigation entry.
- The approved English and Spanish copy in §1.5 is owner-supplied and owner-approved; this feature
  team does not create, edit, or invent personal content.
- One photograph is optional and not yet selected; if none is supplied, the section publishes without
  media and without an empty frame.
- The section is a single band on the existing one-page landing surface; no new route is introduced.
- Availability is enforced by the content record's approval state: a record that does not resolve to
  `published` (for example, `pending` or `withdrawn`) is not rendered even when its composition entry
  remains, and removing the composition entry is the separate total-retirement path.
- The approved image set contains at most one image, and no identifiable third party appears without
  recorded per-person consent.
- Placement is recorded in D-008: after Video Introductions and before Contact. If Video Introductions
  is omitted, the section remains after Wal Ecosystem and before Contact.
- The layout is the compact split approved as Proposed in D-009; it is not a verified Airfolio design.
- The existing approval-gated content and asset patterns from Specs 002 and 004 are reused; no new
  content infrastructure is needed.
- The section does not participate in metadata, share previews, or structured data beyond the page's
  existing metadata.
- The existing language switcher and message catalog handle both locales; no new i18n mechanism is
  introduced.
- WCAG 2.2 AA is the internal target (D-014) and the E6 baseline is the working expectation; no
  public conformance is claimed.
- Full Spanish parity is required site-wide by D-010; the English and Spanish copy for this section is
  approved, and other sections remain content-gated.
- The section can be removed without a redirect, migration, or data cleanup because it owns no route
  or persistent state.
- If the optional photograph is never supplied, the section still publishes with approved copy; if the
  owner withdraws content approval, the section is omitted.

## Acceptance Criteria

The following criteria are measurable and map to the eight areas required for this feature. They are
additional release checks, not replacements for the Success Criteria.

| ID | Area | Criterion |
| --- | --- | --- |
| AC-001 | Visually secondary | The published section contains exactly one section heading, no primary filled button, no accent conversion band, no gallery controls, and zero or one image; in an owner side-by-side review at 1440 px it is judged subordinate to the Hero, Experience, and Wal Ecosystem sections. |
| AC-002 | Approved content only | Every heading, body sentence, name, and personal fact maps to a recorded approval; a content review finds 0 unapproved or inferred personal details, 0 references to Zelda without explicit approval, and 0 identifiable third parties without recorded consent. |
| AC-003 | Design-system consistency | A token audit of the section finds 100% of color, type, spacing, radius, and layout values mapped to `design-system.md` tokens; the section uses the existing section-header and band patterns; any new composition is recorded and approved as Proposed, not presented as Airfolio-verified. |
| AC-004 | Responsive images | At 375, 768, 1024, 1280, and 1440 px, images preserve intrinsic aspect ratio with 0 distortion, 0 horizontal overflow, and 0 clipping; dimensions or aspect ratio are declared; below-the-fold images are lazy-loaded; measured layout shift attributable to the section is 0. |
| AC-005 | Accessible images and structure | The section is a semantic section with one section-level heading and no second H1; 100% of meaningful images have approved locale-appropriate alt text; decorative elements are hidden from assistive technology; automated accessibility checks report 0 critical/serious violations; a manual keyboard and screen-reader pass records 0 traps and a logical reading order. |
| AC-006 | No unnecessary dependencies | The dependency manifest is unchanged; the visitor's browser makes 0 third-party requests because of the section; no new runtime library is attributable to the feature; 0 analytics or tracking requests occur. |
| AC-007 | Omittable | With the section omitted — by unsetting the content record's approval (`pending`/`withdrawn`) or by removing its composition entry — the page builds and passes `lint`, `format:check`, `typecheck`, `test`, and `build`; 0 broken anchors, 0 dead navigation links, 0 empty bands, and no change to other sections' tests or visual rhythm; a record that does not resolve to `published` never renders. |
| AC-008 | Tests and quality gates | Component and content tests cover the published state, the omitted state, approval gating (including a non-`published` record that does not render while its entry remains), third-party consent gating, alt text, locale fallback, and the no-navigation rule; all five canonical gates pass; unexpected warnings and unhandled rejections are 0; coverage stays at or above existing thresholds. |
| AC-009 | Language completeness | 100% of required English and Spanish keys exist and are approved before publication; the section renders correctly in both site languages; 0 hardcoded user-facing strings; 0 machine-translated published copy; 0 published sections rely on the fallback for approved copy. |
| AC-010 | Honest absence | When the publication gate is unmet, 100% of published builds omit the section with 0 placeholders, "coming soon" copy, empty media frames, or fabricated images, and the release build contains 0 development-only markers for the section; no WCAG conformance claim is made. |

## Dependencies

- **Owner decisions**: OD-07 is resolved as include (D-007); OD-01 is resolved to full parity (D-010);
  OD-06 is resolved site-wide as a WCAG 2.2 AA internal target (D-014), and this section makes no
  public conformance claim.
- **Owner inputs**: EN/ES copy is approved (D-007); navigation is decided as no entry; the privacy
  boundary is recorded for the approved facts; word limit 70 applies; placement (D-008) and layout
  (D-009) are resolved. Still pending: the optional image with rights, alt text, and any required
  third-party consent.
- **Design documents**: the design-system tokens; the implementation-decisions order and responsive
  proposals; any amendment recording the included section must be applied through the documented
  process rather than silently.
- **Implemented landing page**: Spec 002 section composition, typed content records, approval-gated
  assets, i18n catalog, and quality scripts; the conditional-section precedent from Spec 004.
- **Recorded decisions**: D-002 (landing-page order), D-004 (video placement), D-007 (inclusion and
  content approval), D-008 (Life Outside Code placement), and D-009 (layout) provide the process to
  follow for any future placement, layout, or content change.

## Release Readiness

| Item | State |
| --- | --- |
| OD-07 decided | **Yes — include in MVP (D-007)** |
| Approved copy (EN/ES) | **Approved 2026-12-01 (D-007); 38 EN / 37 ES words** |
| Approved image (zero or one) and rights | **Pending — no image selected; optional and non-blocking for content** |
| Third-party consent (if any identifiable person) | **Not applicable until an image is selected; required if applicable** |
| Privacy boundary | **Recorded for the approved facts (D-007)** |
| Placement recorded | **Yes — after Video Introductions, before Contact (D-008)** |
| Navigation decision | **Recorded: no entry (D-007)** |
| Layout approval | **Yes — compact split approved as Proposed (D-009); not Airfolio-verified** |
| Publication gate satisfied | **No — implementation and visual validation pending; decisions are complete** |
| Recommended next step | **Run `/speckit.plan`; implement and validate; the optional photograph and its alt text can follow without blocking content** |
