# Feature Specification: Bilingual Video Introductions

**Feature Branch**: `feat/004-bilingual-video-introductions`

**Created**: 2026-11-30

**Status**: Draft — planning and implementation may proceed; publication is blocked on owner-approved video assets, posters, approved copy, and visual/manual evidence. Placement (D-004), layout (D-005), rights (D-006), media format (ADR 0003), and full bilingual parity (D-010) are decided; captions and transcripts are deferred future enhancements (D-003).

**Input**: User description: "Create a specification for a bilingual video introduction section in Walfolio: an accessible, responsive, and visually consistent section presenting an English and a Spanish introduction supplied by the owner, without autoplay, invented content, analytics, a backend, or an unapproved third-party video service."

## 1. Purpose and Scope

This specification defines a **conditional** landing-page section that lets a visitor watch a short
professional introduction from Waldir in English or Spanish. It covers placement, language
selection, media presentation, future captions and transcripts, responsive behavior, loading and error
behavior, asset maintenance, accessibility, and the evidence required before release.

The section must help a visitor understand Waldir's professional profile and communication style
without turning Walfolio into a video-hosting platform. It is a presentation surface, not a media
library: no upload, management, recommendation, comments, analytics, or account features exist.

### 1.1 What this feature delivers when its preconditions are met

- One section on the implemented main landing page.
- Two owner-supplied introduction versions, English and Spanish, with a clear way to choose
  between them.
- A keyboard-operable player that never plays automatically and does not claim captions it does not
  have.
- An explicit, localized disclosure that captions are not yet available, with room to add
  owner-approved WebVTT tracks later.
- Honest behavior when media is missing or fails.
- Reuse of Walfolio's existing design tokens, section rhythm, and accessibility behavior.

### 1.2 What this feature does not deliver

- Recording, editing, producing, or approving the videos.
- Generated or synthetic video, voice-over, captions, subtitles, transcripts, or biography.
- Captions and transcripts in the MVP; both are deferred future enhancements, and when added they
  must be owner-supplied or owner-approved (D-003).
- A video management system, upload workflow, CMS, backend, database, or authentication.
- Analytics, tracking, profiling, or advertising.
- Autoplay, background video, looping ambience, or muted autoplay.
- A third-party video platform, player, or embed.
- Languages other than English and Spanish.
- Playlists, recommendations, comments, chapters, downloads, or social video features.

### 1.3 Relationship to the implemented landing page

Spec 002 (Main Portfolio Landing Page) is implemented and merged into `develop`; its architecture,
design tokens, language switcher, section composition, quality scripts, and accessibility baseline
are the starting point for this feature. Spec 002 deliberately excluded video introductions
(Spec 002 §1.2 and §10).

Spec 002's owner-confirmed section order (D-002) is Header → Hero → Skills & Capabilities → About Me
→ Professional Experience → Wal Ecosystem → Contact → Footer. Owner decision D-004 (2026-11-30)
amends that order to insert the bilingual video introductions after Wal Ecosystem and before
Contact. The change is recorded explicitly, not inserted silently. See §2 and §10.

### 1.4 Current readiness summary

**Not ready for publication.** As of 2026-11-30, no introduction videos or posters exist in the
repository; the owner has committed to supply both videos (see Clarifications), and has committed to
supply one text-free, aspect-matched poster per language. The video-hosting strategy is decided as
self-hosted static media (2026-11-30, OD-03). The video layout is approved as a Walfolio Proposed
extension (D-005) and has no Airfolio reference; approved labels remain open. Placement is decided
by D-004 (after Wal Ecosystem, before Contact, no navigation entry). **Planning and implementation
may proceed**, including with clearly marked test fixtures, but **publication is blocked** until
the owner-approved videos and posters exist and the English and Spanish labels are approved.

Captions and transcripts are **not** MVP requirements (D-003). Their absence is disclosed as a
known accessibility limitation, no conformance claim is made, and the implementation keeps room for
owner-approved WebVTT tracks later. The specification exists so the owner can close the remaining
decisions and so publication can start only against approved assets.

## Clarifications

### Session 2026-11-30

- Q: When a visitor manually picks a video language and then reloads the page or changes the site's interface language, which language should the video section show? → A: Initialize from the active site locale on page load; a manual choice holds for the current page view only, is not overridden by a later site-language change, is not stored, and a reload re-initializes from the locale.
- Q: When a visitor switches to the other language and later switches back, or reselects the language already active, where should playback be positioned? → A: Each presentation after a language change starts at the beginning, paused; reselecting the active language is a no-op that neither restarts nor stops playback.
- Q: In which language should runtime error messages appear when the interface language and the affected video's language differ? → A: In the page's interface language, naming the affected version with its own-language label; no bilingual duplication is required.
- Q: Does "downloads are out of scope" mean the section must prevent saving self-hosted media, or only that no download feature is offered? → A: No download control, link, or feature is offered; browser-level saving of a self-hosted file cannot be prevented and is not a feature violation.
- Q: Must the section display each video's length, as User Story 1 states? → A: No; measured duration is asset metadata only and is not displayed.
- Q: Which video-hosting strategy should the feature use? (OD-03) → A: Self-hosted media files served from the site's own static hosting; no external platform embed.
- Q: Will both the English and the Spanish introduction videos be produced and supplied for this feature? (OD-10) → A: Both will be produced, supplied, and approved; implementation remains gated on delivery of the approved files.
- Q: Should missing captions block MVP publication? (D-003) → A: No. Both videos ship in the initial release without captions; WebVTT captions and transcripts are future enhancements, disclosed as a known accessibility limitation, with no WCAG conformance claim, and the player stays extensible for caption tracks added later.
- Q: How will the two poster images be produced for the English and Spanish videos? (VOQ-06) → A: The owner supplies one approved poster per language, matching the video's aspect ratio, with no text that needs translation.
- Q: Where should the video introductions appear in the landing-page order, and should the section be added to the site navigation? (VOQ-07) → A: After Wal Ecosystem and before Contact, with no header or footer navigation entry; D-002 is amended by decision record D-004.
- Q: Which layout should the video section use on desktop, given that no reference design exists for it? (VOQ-08 / OI-11) → A: Single column: section heading and short intro copy, language choices above the player, player in the primary content column, limitation notice below; stacks on mobile; approved as a Proposed extension, not Airfolio-verified.
- Q: Who owns the introduction videos and posters, and is any third-party credit required? (VOQ-10 / OI-13) → A: The owner produced and owns all videos and posters; no third-party credit is required; the asset record states owner-produced, all rights reserved.
- Q: Should the video section wait for the site-wide Spanish-depth decision (OD-01), or ship in both site languages using approved labels and the existing English fallback? (VOQ-09) → A: Ship in both site languages with approved labels and the existing English fallback. Spanish depth was site-wide and open at this session; it is now resolved to full parity by D-010, so all section labels require approved Spanish and fallback is defect-only.
- Q: Should this feature adopt a formal WCAG conformance target, given that captions are deferred and the teal contrast issue (OI-15) is still open? (VOQ-12 / OD-06) → A: No formal target for this feature; work to the E6 baseline and make no WCAG conformance claim; OD-06 was then a site-wide open decision. *Amended 2026-12-02 by D-014:* OD-06 is resolved site-wide as a WCAG 2.2 AA internal target with no public conformance claim; this feature applies it while the D-003 caption limitation remains the documented exception.
- Q: Which media format should the self-hosted videos use? → A: One MP4 per language using H.264/AAC, with no fallback source required while MP4 remains supported (ADR 0003).

### Session 2026-12-01

- Q: What depth of Spanish does the video section require? → A: Full bilingual parity (OD-01 resolved by D-010). All section copy, labels, accessible names, error messages, and the caption-limitation notice must be owner-approved in both site languages, alongside the already-required English and Spanish videos and posters. Per-key English fallback is a defect safeguard only and does not satisfy publication. No third language, i18n library, router, or URL change is introduced.

## 2. Evidence, Authority, and Precondition Audit

### 2.1 Authoritative sources

| Source | Governs | What this specification takes from it |
| --- | --- | --- |
| `.specify/memory/constitution.md` | Engineering standards and decision discipline | Principles I–XV; especially accessibility, i18n readiness, performance/media, honest content, static boundary, dependency governance, and visual validation |
| `docs/product-overview.md` | Product scope and business rules | Section 6 Video Introductions (Proposed / Conditional), C1, E6, A4/A6, OD-01, OD-03, OD-05, OD-06, OD-09, OD-10 |
| `docs/design/design-system.md` | Design tokens | Token names and statuses; no values are redefined here |
| `docs/design/implementation-decisions.md` | Walfolio adaptation | OI-11 defer/omit rule, resolved section order, responsive proposals, accessibility baseline |
| `docs/design/component-inventory.md` | Reusable components | Section header, buttons, tags, cards, language switcher pattern, asset rules |
| `docs/design/design-reference.md` | Airfolio reference | Desktop band rhythm and diagonal transitions; no video reference exists |
| `specs/002-portfolio-landing-page/spec.md` and `plan.md` | Implemented landing page | Section composition, header navigation, in-memory language switcher, metadata guard, quality gates |
| `docs/decisions/D-002-portfolio-landing-page.md` | Owner decisions | Owner-confirmed section order, language-switcher behavior, placeholder policy |
| `docs/decisions/D-003-video-captions-deferred.md` | Owner decisions | Video publication without captions; future WebVTT captions/transcripts; known limitation and no conformance claim |
| `docs/decisions/D-004-video-section-placement.md` | Owner decisions | Video section after Wal Ecosystem and before Contact; no header or footer navigation entry |
| `docs/decisions/D-005-video-section-layout.md` | Owner decisions | Single-column Proposed layout; language choices above the player; limitation notice below; not Airfolio-verified |
| `docs/decisions/D-006-video-media-rights.md` | Owner decisions | Owner-produced videos and posters; all rights reserved; no third-party credit |
| `docs/decisions/D-010-full-bilingual-parity.md` | Owner decision | Full English/Spanish parity for all section copy and labels (OD-01 resolved) |
| `docs/adr/0003-video-media-format.md` | Media format | One MP4 per language, H.264/AAC; no fallback source required while supported |
| `docs/adr/0002-static-multi-page-routing.md` | Routing/static architecture | Static build context; no router implication for a same-page section |

### 2.2 Precondition audit (2026-11-30)

| Precondition | Required for this feature | Observed state | Result |
| --- | --- | --- | --- |
| English introduction video | Owner-supplied, owner-approved final media | No files yet; owner commits to supply both videos (2026-11-30); OD-10 delivery pending | **Committed — file delivery blocks publication; implementation may proceed with fixtures** |
| Spanish introduction video | Owner-supplied, owner-approved final media | No files yet; owner commits to supply both videos (2026-11-30); OD-10 delivery pending | **Committed — file delivery blocks publication; implementation may proceed with fixtures** |
| English captions | Future enhancement; not required for MVP publication (D-003) | None supplied; deferred | **Deferred — not a blocker** |
| Spanish captions | Future enhancement; not required for MVP publication (D-003) | None supplied; deferred | **Deferred — not a blocker** |
| English and Spanish posters | Owner-supplied, non-deceptive, text-free poster per version, aspect-matched | Committed 2026-11-30; no files delivered | **Committed — delivery blocks publication** |
| Transcripts (optional) | Future enhancement; not required in the MVP (D-003) | None supplied; deferred | **Deferred — not a blocker** |
| Caption-limitation disclosure | Visible, localized notice plus documented known limitation (D-003) | To be implemented with the section | **Required at release** |
| Video hosting strategy | Owner decision OD-03: external embed, self-hosted files, or no video | **Decided 2026-11-30: self-hosted static files**; `docs/product-overview.md` amendment drafted in the working tree | **Resolved — decision recorded; commit/approval of the amendment remains a release item** |
| Media format and browser support | Approved formats supported by the published player | **Decided 2026-11-30 (ADR 0003): one MP4 per language, H.264/AAC**; supported by target browsers | **Resolved** |
| Section placement and order | Owner decision on adding a section to the D-002 order | **Decided 2026-11-30 (D-004): after Wal Ecosystem, before Contact; no navigation entry**; D-002/design amendments drafted in the working tree | **Resolved — decision recorded; commit/approval of the amendments remains a release item** |
| Approved visual layout | Approved Proposed extension pattern | **Approved 2026-11-30 (D-005): single-column Proposed layout**; no Airfolio reference | **Resolved — approved as Proposed; not Airfolio-verified** |
| Asset rights and credits | Recorded rights position and any required credit | **Decided 2026-11-30 (D-006): owner-produced; all rights reserved; no third-party credit** | **Resolved** |
| Site Spanish depth and media language default | OD-01 decision | **Resolved 2026-12-01 (D-010): full bilingual parity**; all section copy and labels approved in both languages; English fallback is defect-only | **Resolved — video dependency unchanged** |
| Accessibility target | OD-06 decision | **Resolved 2026-12-02 site-wide (D-014)**: WCAG 2.2 AA is the internal target; no public conformance claim; this feature applies it while D-003 captions remain a documented audiovisual exception | **Resolved — internal target applied; no public claim** |
| Spec 002 implemented and merged | Presence of the landing-page architecture | Present on `develop` (implementation commit `00459a8`, PR #7; specification commit `544e04e`, PR #6); Spec 002 release items remain open | **Satisfied structurally** |

The audit is evidence of absence, not permission to invent substitutes. No placeholder video,
stock thumbnail, generated transcript, or "coming soon" panel may stand in for these assets.

### 2.3 Decision for the missing-media case: wait and omit, do not stub

The governing documents resolve what happens when the media is unavailable:

- `docs/product-overview.md` §7, as amended by D-003, states that Video Introductions is conditional
  on the owner-approved video content: it ships only if the videos exist at build time, and it is
  dropped rather than stubbed if they do not (OD-10). Captions and transcripts are future
  enhancements.
- `docs/product-overview.md` §10 lists bilingual video introductions as conditional item C1;
  captions and transcripts are future enhancements (D-003).
- `docs/design/implementation-decisions.md` §4 and OI-11 say "Defer / omit" until videos exist,
  with no reference layout; captions and transcripts are deferred (D-003).

**Decision**: publication waits for the owner-approved videos and posters. If those assets are
missing or unapproved at the publication gate, the video section is **not rendered**; it is dropped
rather than stubbed. Implementation may proceed before the assets exist using clearly marked test fixtures that
never appear in published output (D-003). Captions and transcripts are not preconditions. The
honest unavailable state is absence from the page, not a fake player, a disabled control, a
fabricated thumbnail, a "coming soon" label, or an invented transcript. The visitor sees the normal
landing page without a broken or misleading video area.

A visible "video unavailable" or "coming soon" section is **not authorized** by the current product
scope. Adopting one would change the confirmed conditional behavior and would require an explicit
Product Overview amendment and owner approval.

At runtime, once a video has been published, a genuine load or playback failure is different from
missing assets: the section remains present and shows a truthful error with a recovery path (§4.6).

### 2.4 Publication gate

Publication of the section MUST NOT begin until all of the following are true:

1. OD-03 is resolved: the hosting strategy is self-hosted static media, with its privacy and
   performance constraints recorded (2026-11-30).
2. OD-10 confirms that both English and Spanish videos exist and are approved; captions and
   transcripts are not required (D-003).
3. The owner supplies or approves both videos and both posters; the posters are text-free and match
   each video's aspect ratio. Captions and transcripts are not required for the MVP.
4. Asset rights are recorded (D-006): the videos and posters are owner-produced, all rights
   reserved, with no third-party credit.
5. The placement decision D-004 is recorded and the D-002/design-document amendment is applied
   in the working tree and committed/approved through the documented process.
6. The approved Proposed layout (D-005) is recorded and is not presented as Airfolio-verified.
7. The media is one MP4 per language using H.264/AAC (ADR 0003), supported by the target browsers
   and the self-hosted player.
8. The section's English and Spanish labels, error messages, accessible names, and the
   caption-limitation notice copy are approved.
9. The known caption limitation is recorded in release documentation, and no WCAG conformance is
   claimed for the video experience (D-003).

## 3. User Scenarios & Testing *(mandatory)*

### User Story 1 - Watch the introduction in the preferred language (Priority: P1)

A visitor reaches the video section, immediately sees that two language versions exist, chooses
English or Spanish, and watches the chosen introduction only after pressing play.

**Why this priority**: This is the feature's purpose. If a visitor cannot find both versions, cannot
tell which one is selected, or is forced into automatic playback, the section fails its product and
accessibility goals.

**Independent Test**: With an approved English/Spanish media set available, reach the section,
confirm both language choices, select each in turn, and confirm that the matching version,
language label, and poster are shown at the beginning and paused, with no automatic playback.

**Acceptance Scenarios**:

1. **Given** the section is published with both versions, **When** the visitor reaches it, **Then**
   both "English" and "Español" choices are visible, keyboard reachable, and neither video has
   started.
2. **Given** English is selected, **When** the visitor activates play, **Then** only the English
   video plays, the player's accessible name identifies English, and no caption control or caption
   claim is shown.
3. **Given** a version is playing, **When** the visitor selects the other language, **Then** the
   playing version stops, no audio continues, and the other version is presented paused.
4. **Given** the visitor never presses play, **When** the page is left open or scrolled, **Then** no
   audio or video plays automatically.

### User Story 2 - Operate the introduction with keyboard or screen reader (Priority: P2)

A keyboard-only visitor or a screen-reader user can reach the language control, play and control the
introduction, understand which language is active and that captions are not yet available, and leave
the player without becoming trapped. A visitor who cannot hear the audio does not get captions in the
MVP; the limitation is disclosed, and captions are a future enhancement (D-003).

**Why this priority**: Accessibility is a constitutional requirement and a release gate, not a
polish pass. A video section that only works with a mouse is not acceptable, and an undisclosed
accessibility gap would be dishonest.

**Independent Test**: Complete the full journey with the keyboard only at every supported width;
repeat with a screen reader. No pointer is required to operate the section, and the caption
limitation is announced.

**Acceptance Scenarios**:

1. **Given** keyboard-only use, **When** the visitor tabs through the section, **Then** the language
   choices and player controls are reachable in a logical order with visible focus, and focus can
   leave the player.
2. **Given** a screen reader, **When** the section is reached, **Then** the section heading, the
   language-choice group, each choice, the selected state, the player name and language, and the
   caption-limitation notice have meaningful names.
3. **Given** the MVP section has no captions, **When** the visitor reaches the player, **Then** no
   caption control or caption claim is presented, and the section states that captions are not
   currently available.
4. **Given** a future caption track or transcript is added, **When** it is published, **Then** it is
   owner-approved, correctly language-identified, keyboard reachable, and readable without playing
   the video (transcript).

### User Story 3 - Load the landing page efficiently and privately (Priority: P3)

A visitor on a slow connection or a privacy-conscious visitor loads the landing page without
downloading the videos, without contacting an unapproved third party, and without motion that
ignores their preferences.

**Why this priority**: The section is conditional and secondary to the landing page. It must not
turn the portfolio into a heavy media page or introduce tracking.

**Independent Test**: Load the page with the section below the fold, leave it untouched, and inspect
downloaded media and third-party requests. Repeat with reduced motion enabled and with the visitor
never interacting.

**Acceptance Scenarios**:

1. **Given** a fresh page load, **When** the visitor does not interact with the section, **Then** no
   video media or caption file is downloaded.
2. **Given** the section is below the fold, **When** the page initially renders, **Then** only the
   approved poster may be requested, and only when the section approaches the viewport.
3. **Given** reduced motion is requested, **When** the visitor uses the section, **Then** no
   non-essential animation runs and the content remains fully usable.
4. **Given** the page is inspected for network requests, **When** the self-hosted section is used,
   **Then** the section makes no third-party request and no tracking request; all media is served
   first-party.

### User Story 4 - Encounter honest absence or failure (Priority: P4)

A visitor either does not see the section because the media is not available, or sees a truthful,
recoverable error if a published video fails to load.

**Why this priority**: The product forbids pretending that unavailable content exists. An honest
absence is acceptable; a fake player is not.

**Independent Test**: Run the publication gate with one required asset missing and confirm the
section is absent. Then simulate a published-media failure and confirm a truthful error with an
alternative.

**Acceptance Scenarios**:

1. **Given** any required video or poster is missing or unapproved at the publication gate, **When**
   the landing page is built, **Then** the section is absent with no heading, placeholder, empty
   band, broken anchor, or navigation entry.
2. **Given** a published video fails to load or play, **When** the failure is detected, **Then** the
   visitor sees a message in the interface language naming the affected version, the message is
   announced to assistive technology, and a retry or alternative is offered.
3. **Given** a future caption track is added and fails to load, **When** playback would begin,
   **Then** the video does not silently play without captions; the visitor is told and offered a
   recovery path while the MVP limitation notice remains accurate.
4. **Given** only one language is available, **When** the section is evaluated, **Then** the
   feature is not published as complete and no "other language coming soon" claim is shown.

### Edge Cases

- The English and Spanish recordings have different durations, aspect ratios, or file sizes. The
  interface must not assume synchronized progress, equal length, or a shared timeline.
- One language's file fails while the other works. The working version remains usable; the failure
  is localized to the affected version and described truthfully.
- A visitor switches language while the video is playing. Playback stops and the new version is
  presented paused at its beginning. Reselecting the already-active language does not restart or
  stop playback.
- The visitor changes the site interface language after manually choosing a video language. The
  video choice is not overridden; a reload initializes the video language from the new site locale.
- The visitor saves a self-hosted file through the browser's own saving facility. The section offers
  no download control and does not attempt to prevent browser-level saving.
- The visitor reloads the page. No language or caption preference is persisted; the video language
  re-initializes from the site locale.
- Captions are absent in the MVP. The section must not present a caption control or caption claim,
  and must disclose the limitation. If a future caption track fails to load, that version must not
  silently play without it.
- A future transcript is supplied for one language only. Only the supplied transcript is shown; no
  translation, generated text, or placeholder is created for the other.
- A poster is missing, unapproved, or fails. Publication is blocked if missing or unapproved at build
  time; at runtime a neutral, non-deceptive surface with the language label is shown, never a
  fabricated thumbnail.
- The visitor uses a screen reader, zoom, high contrast, or reduced motion. All content and controls
  remain operable and no information depends on color or animation.
- The visitor's browser blocks autoplay or blocks the site's own media requests. The section still
  presents the poster, language choices, and an honest explanation rather than a blank frame.
- Spanish labels expand and wrap. Controls do not clip, truncate, or overflow at any supported
  width.
- The site language and the video language differ. The section states that its control changes the
  video language only, so the visitor is not misled about the page language.

## Requirements *(mandatory)*

### Functional Requirements

#### Placement and availability

- **FR-001**: The feature MUST NOT be published until every publication-gate item in §2.4 is
  satisfied. Implementation MAY proceed with clearly marked test fixtures (FR-066).
- **FR-002**: The section MUST be placed after Wal Ecosystem and before Contact (owner decision
  D-004, 2026-11-30), unless the owner approves a different position through an updated
  specification, decision record, and design documentation.
- **FR-003**: The section MUST contain one section heading and only the two approved language
  versions. It MUST NOT introduce additional videos, playlists, or recommended media.
- **FR-004**: Both the English and Spanish versions MUST exist and be owner-approved before the
  section ships. A one-language-only section does not satisfy this specification.
- **FR-005**: If any required asset, decision, or approval is missing at the publication gate,
  the section MUST be omitted entirely. It MUST NOT render a placeholder, disabled player, fake
  poster, "coming soon" copy, lorem ipsum, or invented transcript.
- **FR-006**: Omission MUST NOT leave a broken anchor, empty heading, dead navigation link, empty
  section band, or a gap in the page's visual rhythm.
- **FR-007**: The section MUST NOT be added to the header or footer navigation for this release
  (D-004). Any future navigation entry requires explicit owner approval and MUST NOT be added by
  implementation convenience.
- **FR-008**: The section MUST NOT be counted as published in release evidence unless both language
  versions and their posters are present and verified. Captions and transcripts are not required for
  that count (D-003).

#### Language selection and identification

- **FR-009**: The section MUST present exactly two language choices labeled in their own language,
  "English" and "Español", with a visible indication of the active choice.
- **FR-010**: The language choices MUST be keyboard operable, expose the selected state
  programmatically, and indicate selection by more than color alone.
- **FR-011**: On page load, the initially selected version MUST match the site's active locale when
  that locale is English or Spanish; otherwise English is the default, and no alternative default is
  approved. A manual language choice MUST hold for the current page view only,
  MUST NOT be persisted in browser storage, MUST NOT be overridden by a later site-language change,
  and MUST be re-initialized from the active locale on reload.
- **FR-012**: Changing the language MUST present the matching version at its beginning, paused, MUST
  NOT start playback, and MUST stop any version that is currently playing before the other is
  presented. Reselecting the already-active language MUST be a no-op that neither restarts nor stops
  playback.
- **FR-013**: The selected language MUST be identifiable from visible text associated with the
  player, not only from the selector's state.
- **FR-014**: The player's accessible name MUST identify the section purpose and the selected
  language.
- **FR-015**: The language-choice group MUST have a meaningful accessible group label, and each
  choice MUST have a meaningful accessible name.
- **FR-016**: When the visitor changes language with the keyboard, focus MUST remain on the chosen
  language control or move to an equivalent, clearly announced position; focus MUST NOT be lost.
- **FR-017**: The interface MUST treat the two versions as independent media. It MUST NOT assume
  equal duration, synchronized progress, or a shared timeline, and MUST NOT display a shared
  progress indicator.
- **FR-018**: When one version fails at runtime, the other MUST remain selectable and usable. The
  failure MUST NOT be described as "not recorded" or "not available" unless that is factually true.

#### Playback and controls

- **FR-019**: No video or audio may play automatically on page load, scroll, focus, language change,
  viewport entry, or any other automatic event. Playback MUST require an explicit visitor action.
- **FR-020**: Background, looping, ambient, and muted-autoplay video are prohibited.
- **FR-021**: Playback controls MUST be keyboard operable, have visible focus, and expose meaningful
  accessible names for play, pause, mute, volume, and progress/seek where those controls exist.
- **FR-022**: The player MUST NOT trap keyboard focus. A keyboard user MUST be able to enter, use,
  and leave the player in a logical order.
- **FR-023**: Playback MUST provide at least play/pause, volume or mute, and progress/seek through
  the platform's native player controls. Where a target platform exposes volume only through
  hardware (for example mobile Safari), that platform behavior MUST be recorded in manual release
  evidence; it MUST NOT be patched with an unreviewed custom player. A target browser that omits
  play/pause or progress/seek is a release defect. Full screen MAY be provided where the approved
  player supports it, but is not required by this specification.
- **FR-024**: Playback and language states MUST NOT rely on color alone.
- **FR-025**: The section's focus order MUST be logical and stable: section heading, language
  choices, then player controls. Any future caption or transcript control follows the player
  controls; the MVP has neither.
- **FR-026**: Player state and controls MUST be exposed to assistive technology, including whether
  the video is playing or paused.
- **FR-027**: Non-essential animation in the section MUST respect the visitor's reduced-motion
  preference. Video content itself is user-initiated and is not exempted from the no-autoplay rule.
- **FR-028**: When reduced motion is requested, changing language and revealing any future transcript
  MUST remain immediate or use no non-essential animated transition.

#### Caption limitation, future captions, and future transcripts

- **FR-029**: Captions are **not** required for MVP publication (owner decision D-003, 2026-11-30),
  superseding the caption precondition in Product Overview E6, C1, and OD-10. In production the MVP
  MUST NOT render a caption control, caption track, or any claim that captions exist; a fixture-only
  future-path test may render a track to prove extensibility (FR-031, SC-015).
- **FR-030**: The section MUST display a visible, localized notice that the introduction videos do
  not currently include captions, MUST expose the same limitation to assistive technology, and MUST
  NOT imply a delivery date or future-availability claim.
- **FR-031**: The player integration MUST be extensible so an owner-approved WebVTT caption track
  per language can be added later without restructuring the section, changing its layout, or
  replacing the player.
- **FR-032**: When a caption track is later added, it MUST be WebVTT, complete, accurate,
  owner-approved, never machine-generated or machine-translated, and correctly language-identified.
- **FR-033**: When captions are added, they MUST be enabled by default when playback starts unless
  the visitor turned them off during the current page view, MUST remain toggleable, and MUST NOT be
  persisted across reloads.
- **FR-034**: If a future caption track cannot be loaded, playback MUST NOT proceed silently without
  it; the visitor MUST receive an honest message while the limitation notice remains available.
- **FR-035**: Transcripts are not part of the MVP (D-003). If a transcript is later supplied, it MUST
  be complete, owner-approved, readable without playing the video, and correctly language-identified.
- **FR-036**: A future transcript MUST be keyboard reachable, have a meaningful heading or control
  label, and, if collapsible, expose its expanded or collapsed state.
- **FR-037**: Caption and transcript text and labels MUST match the actual language of their content;
  no generated, machine-translated, or invented text may be published.
- **FR-038**: The absence of captions is a documented known accessibility limitation and future
  improvement. This is the documented audiovisual exception to the site-wide WCAG 2.2 AA internal
  target (D-014); it does not exclude the section's controls, navigation, text, structure, notices,
  or other elements from validation. While captions are unavailable, the project MUST NOT claim
  WCAG 2.2 AA or equivalent conformance for the video experience, and the limitation MUST be recorded
  in release evidence.

#### Posters and loading behavior

- **FR-039**: Each version MUST use an owner-supplied, owner-approved poster. The poster MUST NOT be
  a fabricated thumbnail, an unrelated stock image, or a synthetic scene presented as the video.
- **FR-040**: A poster MUST NOT contain text that requires translation unless a localized poster is
  supplied for each language.
- **FR-041**: Every poster MUST declare its intrinsic dimensions or aspect ratio, and the layout MUST
  reserve space so that loading the poster does not shift the page.
- **FR-042**: The initial page load MUST NOT download video media or caption files before the
  visitor activates playback. At most an approved poster may be loaded. (The MVP has no caption
  files.)
- **FR-043**: Below-the-fold posters MUST be lazy-loaded when the section approaches the viewport.
  Video media MUST NOT be preloaded ahead of activation.
- **FR-044**: Rendering the section MUST NOT fetch full video media. Media is requested only after
  an explicit visitor action.
- **FR-045**: Posters and media MUST use efficient formats and responsive sizing appropriate to the
  approved delivery approach. Oversized files are prohibited.
- **FR-046**: No third-party player, embed, platform, or media service may be introduced. The
  2026-11-30 owner decision (OD-03) selects self-hosted media; changing it requires a new owner
  decision and a specification update. No new dependency may be added without the constitution's
  dependency governance.
- **FR-047**: The section's loading behavior MUST be measured and reported. No numeric performance
  budget may be invented; the measurement supports the release review.

#### Error and unavailable states

- **FR-048**: A runtime media failure MUST show a clear, non-technical message in the page's
  interface language. It MUST NOT show a fake player, an infinite spinner, or a silent blank area.
- **FR-049**: The error message MUST be announced programmatically and remain reachable by keyboard
  and assistive technology.
- **FR-050**: The error state MUST offer a retry and the other language version, plus a transcript
  when one is available in a future iteration. It MUST NOT be a dead end.
- **FR-051**: If a poster fails at runtime, the section MUST show a neutral, non-deceptive surface
  with the language label and status. It MUST NOT fabricate a replacement image.
- **FR-052**: Missing assets at build time MUST result in omission (FR-005). A runtime failure of an
  already-published asset MUST result in an honest error state, not in removal of the section.
- **FR-053**: No error state may claim that a video is "coming soon" or imply future availability
  unless the owner has approved that exact product statement.
- **FR-054**: Error messages and recovery labels MUST be written in the page's interface language.
  The affected version MUST be identified using its own-language label (for example, "Español");
  bilingual duplication of the message is not required. Labels MUST be approved before release.

#### Asset governance, hosting, and privacy

- **FR-055**: The media hosting strategy is an owner decision dated 2026-11-30 under OD-03:
  self-hosted media files served from the site's own static hosting. An external platform embed, or
  dropping the video entirely, requires a new owner decision and a specification update.
- **FR-056**: External platform embeds are not permitted under the current decision. If OD-03 is
  later reopened and an external embed approved, it MUST avoid tracking, advertising, recommendation
  feeds, autoplay, and cookies before interaction; it MUST meet the same caption, transcript,
  keyboard, language, and no-autoplay requirements as a self-hosted player.
- **FR-057**: Media files MUST live in the repository or as approved static build assets and be
  version-controlled, subject to the hosting selection under DEF-03. No backend upload, CMS, or
  media-management API is permitted.
- **FR-058**: A repository-maintained asset record MUST declare, for each version: language, visible
  label, media source, poster, approval status, and any required credit or rights note. Caption and
  transcript fields MUST be reserved for the future enhancements and may be empty in the MVP.
- **FR-059**: A validation check MUST verify the required asset set per language (video and poster).
  A missing required asset MUST fail the check or force omission according to the publication gate;
  it MUST NOT silently render an incomplete player. Captions and transcripts are optional future
  fields and MUST NOT be treated as required by the check.
- **FR-060**: Replacing a video MUST require re-approval of its poster, its asset record, and, when
  present, its captions and transcript. Stale assets MUST NOT remain attached to a replaced video.
- **FR-061**: The videos MUST be delivered as one MP4 file per language using H.264 video and AAC
  audio (ADR 0003), supported by the target browsers and the published player. If a future
  browser-support requirement cannot be met by this format, a supported fallback MUST be added
  through a new decision rather than silently failing.
- **FR-062**: The section MUST NOT include analytics, tracking, telemetry, advertising, or user
  profiling.
- **FR-063**: No generated or synthetic video, voice, biography, subtitle, or transcript may be
  created for this feature. Only owner-supplied or owner-approved content may be published.
- **FR-064**: The section MUST NOT introduce a video management interface, upload flow, backend,
  CMS, database, authentication, or user accounts.
- **FR-065**: The section MUST NOT provide a download control, link, or download feature. A visitor
  saving a self-hosted media file through the browser's own facility is outside the section's
  control and MUST NOT be treated as a feature violation; "downloads" in Out of Scope means no
  download feature, not a promise that saving can be prevented.
- **FR-066**: Test fixtures used before the approved videos exist MUST be clearly marked, MUST be
  excluded from published output, and MUST NOT be presented as owner content. Publication still
  requires the approved video assets (FR-004).

### Key Entities *(include if feature involves data)*

- **Introduction Video**: One owner-approved recording for one language. Key attributes: language
  (`en` or `es`), visible label, media source, measured duration recorded as metadata only (never
  assumed, never displayed as a shared length), approval state, and rights/credit note.
- **Language Version Pair**: The required English/Spanish pair that makes the section publishable.
  The pair is valid when both videos and both posters are approved. Caption sets and transcripts are
  future optional fields and are not part of MVP validity (D-003).
- **Poster Asset**: The approved still image shown before playback. Key attributes: language,
  source, intrinsic dimensions/aspect ratio, approval state, and whether it contains localized text.
- **Caption Track**: A future, optional WebVTT caption file for one video (not part of the MVP). Key
  attributes: language, source, completeness, owner approval, and load status.
- **Transcript**: A future, optional owner-approved text alternative for one version (not part of
  the MVP). Key attributes: language, content, format, approval state, and whether it is published.
- **Asset Record**: The repository-maintained declaration that ties a language version to its video,
  poster, reserved future caption/transcript fields, and approval metadata.
- **Media Hosting Decision (OD-03)**: Self-hosted static delivery (owner decision 2026-11-30) and
  its privacy, performance, and origin constraints.
- **Section Availability State**: One of `omitted` (preconditions unmet) or `published` (both
  versions complete). A runtime media failure is component state inside a published section, not a
  build availability state (FR-052); it shows the recovery path without removing the section.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor can reach the section, identify both language options, and select either
  version in at most two actions from the section's first interactive element, at every supported
  width.
- **SC-002**: In 100% of acceptance runs, the selected language is identifiable both by visible text
  and by its programmatic state; no run relies on color alone.
- **SC-003**: Across page load, scroll, focus, and language switching, 0 automatic playback events
  occur. Every playback requires an explicit visitor action.
- **SC-004**: On a fresh load with no interaction, 0 bytes of video or caption media are
  downloaded, and 0 third-party requests occur.
- **SC-005**: 100% of keyboard-only journeys reach the language choices, play/pause, progress/seek,
  and the caption-limitation notice, and leave the player without a focus trap, at 375, 768, 1024,
  1280, and 1440 px. Volume/mute is verified where the native platform exposes it; hardware-volume
  behavior is recorded where it does not.
- **SC-006**: 100% of published video sections show the localized caption-limitation notice, and 0
  present a caption control or claim that captions exist.
- **SC-007**: 0 fabricated or machine-translated captions or transcripts are published; the MVP
  presents no transcript, and any future transcript is owner-approved and correctly
  language-identified.
- **SC-008**: When a required asset is missing or unapproved at the publication gate, 100% of builds
  omit the section with 0 placeholders, empty headings, broken anchors, or fake thumbnails.
- **SC-009**: 100% of simulated runtime failures show an announced message in the interface language
  naming the affected version, with a retry and a truthful alternative; 0 infinite spinners or
  silent blank states remain.
- **SC-010**: 0 horizontal overflow and 0 clipped or truncated controls at 375, 768, 1024, 1280, and
  1440 px; every authored control or standalone link meets the 44 × 44 px effective target
  baseline. Native media-control targets are manually verified and recorded; a native target gap is
  a release defect requiring an owner-approved decision, not a waiver.
- **SC-011**: All five canonical project quality gates pass: linting, formatting, type checking,
  tests, and build; automated accessibility checks report no critical or serious violations; and the
  test run emits 0 unexpected console warnings or unhandled rejections.
- **SC-012**: 100% of published media, posters, and any future captions or transcripts are
  owner-approved, and 0 invented biographies, claims, captions, transcript text, or subtitles are
  present.
- **SC-013**: In 100% of runs, a manual video-language choice is not overridden by a site-language
  change, is not stored in browser storage, and a reload initializes the video language from the
  active locale; 0 runs display a shared or assumed video length.
- **SC-014**: The known caption limitation is recorded in release evidence with 0 WCAG 2.2 AA or
  equivalent conformance claims for the video experience.
- **SC-015**: A fixture WebVTT track can be attached to each language and toggled in a test without
  changing the section layout or replacing the player, proving the future caption path.

## Responsive Presentation

**Status: Proposed.** No tablet or mobile reference exists, and no Airfolio video reference exists.
These behaviors are Walfolio proposals for validation, not verified designs.

| Width band | Player and poster | Language choices | Limitation notice and errors |
| --- | --- | --- | --- |
| Desktop (≥ 1280 px) | Player occupies the section's primary content column and preserves the approved aspect ratio; poster and frame use existing media radius and restrained elevation | Two clearly labeled choices visible in one row; selected state visible | Notice below the player or in an approved disclosure; errors replace only the player area |
| Tablet (768–1279 px) | Player uses the available content width; no fixed height; aspect ratio preserved | Choices remain visible and may wrap to two rows | Notice stacks below; error message uses the full content width |
| Mobile (< 768 px) | Single column; player full width within the gutters; poster and controls remain legible; no horizontal scrolling | Choices remain visible, may stack, and retain at least the 44 px target | Notice stacks below; errors wrap and remain announced |

- Validation widths are 375, 768, 1024, 1280, and 1440 px. 1440 px is the verified landing-page
  reference width; the section itself has no verified reference.
- Spanish labels and error messages MUST be validated for wrapping and expansion. Controls MUST NOT
  clip, truncate, or overlap.
- Focus rings MUST remain visible and MUST NOT be clipped by the media frame or decorative
  boundaries.
- The section MUST preserve the landing page's band rhythm and MUST NOT be hidden at any supported
  width to make the layout fit.

## Accessibility and Language Identification

- **Keyboard**: every language choice and playback control is reachable and operable with a visible
  focus indicator and no trap. See FR-010, FR-021–FR-026, AC-005.
- **Screen reader**: the section heading, language group label, each language choice, the selected
  state, the player name with language, and the caption-limitation notice are announced
  meaningfully. See FR-014, FR-015, FR-026, FR-030.
- **Captions**: not available in the MVP. Their absence is visibly disclosed and recorded as a known
  limitation; no caption control or conformance claim is presented. See FR-029–FR-034, FR-038.
- **Transcript**: not part of the MVP; a future transcript must be owner-approved and readable
  without playback. See FR-035–FR-037.
- **No autoplay**: no video or audio starts without an explicit visitor action. See FR-019–FR-020.
- **Reduced motion**: non-essential animation respects the preference; the video itself is
  user-initiated. See FR-027–FR-028.
- **Language identification**: the document language belongs to the landing page; the media
  selection does not change it. Any future caption track or transcript carries the correct language
  identification for its own content, and the limitation notice is written in the interface language.
  See FR-031, FR-035, FR-037.
- **No color-only meaning**: selected language and errors carry text or programmatic meaning. See
  FR-010, FR-024, FR-049.
- **Target size**: authored controls and standalone links meet the existing 44 × 44 px effective
  target baseline; native media-control targets are manually verified and recorded, and any gap is
  a release defect. See AC-010.
- **Conformance**: WCAG 2.2 AA is the site-wide internal accessibility target (OD-06 / D-014), and
  this feature applies it together with the E6 baseline. No public conformance is claimed. The
  missing captions remain a known Level A limitation, disclosed and documented (D-003); the
  limitation does not exclude the section's controls, navigation, text, structure, or other elements
  from validation.

## Visual Presentation and Design Constraints

**Status: Proposed — approved 2026-11-30 (D-005); no Airfolio reference exists for a video section.**

The layout is a Walfolio Proposed extension of the existing design system, not verified Airfolio
material. OI-11 still requires visual validation at the supported widths and forbids presenting the
section as a reference design.

- **Layout**: single content column. The order is section heading, short supporting copy, language
  choices, player, then the caption-limitation notice. There is no sidebar and no full-bleed band.
  Language choices sit above the player at every width.

- **Section structure**: reuse the existing section-header and container patterns. The section
  heading uses `type.h2`; supporting copy uses `type.text-lg` or `type.text-md`; the media frame
  uses `radius.media`; surfaces use `color.white` or `color.surface-subtle`; borders use
  `color.border-subtle`; restrained elevation uses the existing shadow scale.
- **Section rhythm**: the section MUST preserve the landing page's alternating light/white/navy
  bands and diagonal transitions where the approved placement requires them. It MUST NOT create a
  separate video-oriented visual identity or a dark cinema-style band that conflicts with the
  reference rhythm.
- **Player frame**: the player and poster sit inside the existing media treatment. The frame MUST
  NOT introduce new colors, gradients, or decorative video-reel motifs. No custom controls may be
  added unless the approved player provides accessible behavior equivalent to the requirements. The
  MVP MUST NOT render a caption control or a caption claim; the limitation notice is the only
  caption-related UI.
- **Language control**: the control reuses the existing button/tag/language-switcher vocabulary.
  It is marked as a Proposed addition and requires layout approval; it is not a verified reference
  element.
- **Posters**: approved owner-supplied posters only. No fabricated thumbnails, unrelated stock
  imagery, or generated scenes. A poster may carry a localized title only when each language has a
  matching poster.
- **No invention**: no background video, floating video previews, hover autoplay, animated
  thumbnails, or decorative playback that is not required by this specification.
- **Validation evidence**: screenshots or recordings from the running implementation, at the
  supported widths, MUST be labeled as Proposed section evidence. They MUST NOT be compared to a
  non-existent Airfolio video reference or presented as verified design.

Relevant tokens (names only; values and statuses live in `design-system.md`): `type.h2`,
`type.text-lg`, `type.text-md`, `type.text-sm`, `color.white`, `color.surface-subtle`,
`color.navy-800`, `color.navy-700`, `color.text-muted`, `color.border-subtle`, `radius.media`,
`radius.button`, `shadow.small`, `layout.container`, `layout.section-padding-y`,
`layout.target-min`, and the `space.*` scale.

## Open Questions and Blocking Dependencies

| ID | Decision or dependency | Current state (2026-11-30) | Blocks |
| --- | --- | --- | --- |
| VOQ-01 | Approve video hosting strategy (OD-03) | **Decided 2026-11-30: self-hosted static files**; `docs/product-overview.md` amendment drafted in the working tree | No longer blocks; amendment commit/approval pending |
| VOQ-02 | Confirm and supply the English introduction video (OD-10) | **Committed 2026-11-30**; file not yet delivered | English version; feature publication |
| VOQ-03 | Confirm and supply the Spanish introduction video (OD-10) | **Committed 2026-11-30**; file not yet delivered | Spanish version; feature publication |
| VOQ-04 | Supply English and Spanish captions and approve their format (OD-10) | **Decided 2026-11-30: deferred**; WebVTT is a future enhancement, not an MVP requirement (D-003) | No longer blocks publication |
| VOQ-05 | Decide whether transcripts are supplied and approved for either language | **Decided 2026-11-30: deferred** to a future iteration (D-003) | No longer blocks publication |
| VOQ-06 | Supply and approve one poster per language, with rights and any credit | **Committed 2026-11-30**: owner-supplied, text-free, aspect-matched; files not yet delivered | Publication until delivered; visual evidence |
| VOQ-07 | Approve adding the section to the D-002 landing-page order and update the ADR/design documents (OD-05 / OI-02) | **Decided 2026-11-30 (D-004): after Wal Ecosystem and before Contact, no navigation entry**; the fixed order and mapping are resolved by D-013 (2026-12-02), and OI-02 is narrowed to content validation | No longer blocks |
| VOQ-08 | Approve the Proposed video-section layout and responsive behavior (OI-11) | **Decided 2026-11-30 (D-005): single-column Proposed layout**; not Airfolio-verified; visual validation pending | No longer blocks; validation at supported widths remains release evidence |
| VOQ-09 | Resolve Spanish depth and the relationship between site locale and media default (OD-01) | **Decided 2026-12-01 (D-010): full bilingual parity**; all section copy and labels approved in both site languages; English fallback is defect-only | No longer blocks the decision; approved EN/ES copy still gates publication |
| VOQ-10 | Confirm asset rights, credits, and publication approval (OI-13) | **Decided 2026-11-30 (D-006): owner-produced, all rights reserved, no third-party credit** | No longer blocks publication |
| VOQ-11 | External-host privacy, security-header, and consent implications (DEF-03) | **Not applicable**: self-hosted decision; relevant only if OD-03 is reopened | Nothing in the current path |
| VOQ-12 | Decide the formal accessibility target (OD-06) | **Resolved 2026-12-02 site-wide (D-014)**: WCAG 2.2 AA internal target; no public conformance claim; this feature applies it with the D-003 caption limitation | No longer blocks; no public claim is permitted |
| VOQ-13 | Approve or reject a visible "video unavailable" state | **Not authorized** by current product scope; omission is required | Future scope only |

**Gate result**: VOQ-02, VOQ-03, and VOQ-06 block publication until the videos and posters are
delivered. VOQ-01, VOQ-07, VOQ-08, VOQ-09, VOQ-10, and VOQ-12 are decided and await the relevant
governing-document and design updates. VOQ-04 and VOQ-05 are decided as future enhancements and no
longer block publication (D-003). VOQ-13 is not authorized and remains future scope; VOQ-11 is not
applicable under the self-hosted decision. No open item may be closed by implementation assumption;
each requires owner approval or an updated decision record.

## Out of Scope

- Recording, editing, producing, captioning, or approving the videos as a production service.
- Generating synthetic video, voice, biography, captions, subtitles, or transcripts.
- A video management system, upload interface, backend, CMS, database, or authentication.
- Analytics, tracking, telemetry, advertising, or user profiling.
- Autoplay, background video, ambient loops, or muted autoplay.
- A third-party video service, player, or embed (self-hosted delivery is fixed).
- Languages beyond English and Spanish.
- Captions and transcripts in the MVP; both are deferred future enhancements (D-003) and their
  absence is disclosed as a known accessibility limitation.
- Multiple videos per language, playlists, recommendations, comments, chapters, or social
  features; no download control, link, or download feature is offered, and browser-level saving of
  self-hosted files is outside the section's control.
- Fabricated thumbnails, posters, transcripts, or availability claims.
- Changes to the constitution, Product Overview, design documents, or existing quality gates as a
  side effect of implementing this feature.

## Assumptions

- The owner supplies both introduction videos and both posters with the necessary rights and
  approval. Posters are text-free and match each video's aspect ratio. Captions and transcripts are
  future enhancements (D-003).
- Both language versions are required for this feature. One version alone does not satisfy it.
- The implemented landing page from Spec 002 provides the section shell, tokens, language context,
  focus behavior, reduced-motion behavior, and quality gates used here.
- The site language selector remains the interface-language control. The video language control is
  a separate, clearly labeled media control; it does not change page language or URL.
- The video language is initialized from the active site locale on load; the manual choice lasts
  for the current page view only, is not stored, and a reload re-initializes it. A site-language
  change does not override the manual video choice.
- Runtime error messages are written in the page's interface language and identify the affected
  version by its own-language label.
- The section offers no download feature; browser-level saving of self-hosted files cannot be
  prevented and is not treated as a feature violation.
- Video length is not displayed; measured duration is metadata only.
- The video section ships in both site interface languages with complete, owner-approved labels as
  required by full bilingual parity (D-010); missing Spanish labels fall back to English only as a
  runtime defect safeguard, and no Spanish text is invented.
- The media is delivered as one MP4 per language using H.264/AAC (ADR 0003), and the target browsers
  and player support it.
- The videos and posters are owner-produced with all rights reserved and no third-party credit
  (D-006); the asset record carries that rights note.
- The MVP has no caption preference; any future caption toggle is not persisted across reloads,
  consistent with the no-storage state model.
- The section's layout is the single-column Proposed extension approved by D-005 (2026-11-30); it is
  not a verified Airfolio layout.
- Captions and transcripts are not MVP requirements (owner decision D-003). Their absence is
  disclosed as a known accessibility limitation and a future improvement; any future caption track
  must be owner-approved WebVTT with the correct language identification.
- The self-hosted media delivery and player can accept future WebVTT tracks and support the
  supported browsers.
- No analytics or third-party tracking is present.
- WCAG 2.2 AA is the site-wide internal target (D-014); the E6 baseline remains the working
  requirement and no public conformance claim is made.
- The placement after Wal Ecosystem and before Contact is owner-confirmed by D-004 (2026-11-30);
  it is not a verified Airfolio layout, and the section has no navigation entry.
- If the videos or posters are unavailable at the publication gate, the section is omitted and is
  not stubbed. Implementation may proceed with clearly marked test fixtures (D-003). A missing
  caption or transcript does not cause omission.

## Acceptance Criteria

These criteria are the release evidence for the implemented section. They are technology-agnostic
and apply at the supported widths.

- **AC-001 (Access both versions)**: Both "English" and "Español" choices are visible and reachable
  at 375, 768, 1024, 1280, and 1440 px; each can be selected with keyboard and pointer.
- **AC-002 (Language identification)**: The selected language is stated in visible text and exposed
  programmatically; a test confirms that selection is not communicated by color alone.
- **AC-003 (No autoplay)**: Loading, scrolling, focusing, and switching language produce zero
  automatic playback events in the automated and manual acceptance runs.
- **AC-004 (Independent media)**: English and Spanish durations and progress are independent; no
  shared timeline or equal-duration assumption is displayed.
- **AC-005 (Keyboard controls)**: A keyboard-only visitor can reach and operate the language
  choices, play/pause, and progress/seek, then leave the player with no focus trap and visible
  focus. Volume/mute is operated where the native platform exposes it; hardware-volume behavior is
  recorded otherwise.
- **AC-006 (Screen reader)**: Automated and manual checks confirm meaningful names for the section
  heading, language group, language choices, selected state, the player and its language, and the
  caption-limitation notice.
- **AC-007 (Caption limitation disclosure)**: Every published video section shows a visible,
  localized notice that captions are not currently available, the same limitation is exposed to
  assistive technology, and no caption control or caption claim is presented.
- **AC-008 (No false caption state)**: In production the MVP renders no caption track, caption
  toggle, or caption status; a test confirms that the limitation is announced rather than omitted.
  A fixture-only future-path test may render a track to prove extensibility. Future caption behavior
  remains specified in FR-032–FR-034.
- **AC-009 (No transcript claim)**: The MVP presents no transcript and makes no transcript
  availability claim; a future transcript, if added, is owner-approved, readable without playback,
  keyboard reachable, and correctly language-identified.
- **AC-010 (Responsive and targets)**: No horizontal overflow, clipping, or truncated controls at
  the five validation widths; authored controls and standalone links meet the 44 × 44 px effective
  target. Native media-control target size is manually verified and recorded; any gap is a release
  defect requiring an owner-approved decision.
- **AC-011 (Poster)**: Each version shows an approved poster with declared aspect ratio, no layout
  shift, and no fabricated or unrelated thumbnail; posters are lazy-loaded below the fold.
- **AC-012 (Efficient loading)**: A fresh page load with no interaction downloads zero video and
  caption bytes; posters load only when the section approaches the viewport.
- **AC-013 (Honest absence)**: With any required asset (video or poster) missing or unapproved at
  the publication gate, the section is absent with no heading, placeholder, fake player, broken
  anchor, or empty band.
- **AC-014 (Runtime error)**: A simulated failure produces an announced message in the interface
  language, names the affected version in its own language, and offers a retry plus the other
  language (and a transcript when one exists in a future iteration); no infinite spinner or silent
  blank area remains.
- **AC-015 (Third-party and analytics)**: Network inspection shows no third-party media, player, or
  tracking requests; all media is first-party and documented in the asset record.
- **AC-016 (Reduced motion)**: With reduced motion requested, no non-essential animation runs and
  the section remains fully usable; user-initiated playback still works.
- **AC-017 (Language metadata)**: Any future caption track or transcript carries the correct
  language identification for its content; changing the video language does not change the page's
  document language. The MVP presents neither track nor transcript.
- **AC-018 (Content honesty)**: Any future captions or transcripts and all posters match
  owner-approved material; no generated biography, voice, caption, subtitle, transcript, or
  availability claim is present.
- **AC-019 (Quality gates)**: `lint`, `format:check`, `typecheck`, `test`, and `build` pass;
  automated accessibility checks report no critical or serious violations; zero unexpected console
  warnings or unhandled rejections occur.
- **AC-020 (Visual evidence)**: Screenshots or recordings from the running implementation are
  captured at the supported widths and labeled as Proposed section evidence, with any deviation
  documented; no Airfolio reference is claimed for the video layout.
- **AC-021 (Language state and playback position)**: On load the video language matches the active
  site locale, or English when the locale is neither English nor Spanish; a manual choice holds for
  the current page view, is not overridden by a site-language change, is not stored, and is
  re-initialized on reload; switching languages presents the other version at its beginning, paused;
  reselecting the active language neither restarts nor stops playback.
- **AC-022 (No download feature)**: The section authors no download control, link, or feature, and
  any save or download affordance supplied by the browser's native media controls is documented as
  browser behavior outside the section's control.
- **AC-023 (Known limitation)**: Release evidence records the missing captions as a known
  accessibility limitation and future improvement, and no WCAG 2.2 AA or equivalent conformance is
  claimed for the video experience (D-003).
- **AC-024 (Future caption path)**: A fixture WebVTT track can be attached to each language and
  toggled in a test without restructuring the section, changing its layout, or replacing the player.

### Requirement-to-acceptance traceability

| Requirement group | Acceptance criteria |
| --- | --- |
| Placement and availability (FR-001–FR-008) | AC-001, AC-013, AC-020 |
| Language selection and identification (FR-009–FR-018) | AC-001, AC-002, AC-004, AC-017, AC-021 |
| Playback and controls (FR-019–FR-028) | AC-003, AC-005, AC-006, AC-016, AC-021 |
| Caption limitation and future captions (FR-029–FR-038) | AC-007, AC-008, AC-009, AC-017, AC-018, AC-023, AC-024 |
| Posters and loading (FR-039–FR-047) | AC-011, AC-012, AC-015, AC-019 |
| Error and unavailable states (FR-048–FR-054) | AC-013, AC-014 |
| Asset governance, hosting, privacy (FR-055–FR-066) | AC-015, AC-018, AC-019, AC-022, AC-024 |

## Dependencies

- OD-03 media hosting decision (resolved 2026-11-30 as self-hosted static files), including privacy
  and performance constraints, and the `docs/product-overview.md` amendment drafted in the working
  tree, which still requires commit/approval.
- OD-10 confirmation and delivery of both videos and both posters. Captions and transcripts are
  future enhancements (D-003), not dependencies for publication.
- Owner approval of asset rights and any required credits (OI-13).
- OD-06 is resolved site-wide by D-014: WCAG 2.2 AA is the internal target and no public conformance
  claim is made. This feature applies it with the D-003 caption limitation.
- Placement decision D-004 (2026-11-30) and the corresponding D-002/design-document amendment
  drafted in the working tree, which still requires commit/approval.
- Layout decision D-005 (2026-11-30); OI-11 visual validation at the supported widths remains
  release evidence.
- OD-01 is resolved to full bilingual parity by D-010. The section requires complete, owner-approved
  copy, labels, error messages, and accessible names in both site languages; English fallback is
  defect-only.
- Approved English and Spanish labels, error messages, and accessible names.
- The implemented Spec 002 landing page, including its language context, tokens, focus behavior,
  reduced-motion behavior, and quality scripts.
- Media formats are resolved by ADR 0003 (MP4 H.264/AAC, one file per language); the player meets
  the MVP accessibility requirements and can accept future WebVTT tracks.
- External-host privacy, security-header, and consent approval (DEF-03) applies only if the
  self-hosted decision is reopened.

## Release Readiness

The section is release-ready only when:

- Every publication-gate item in §2.4 is satisfied.
- Every open question in §10 that blocks publication is closed with owner approval.
- Both language versions and both posters are approved and present. Captions and transcripts are not
  required (D-003).
- All acceptance criteria in this specification pass.
- The automated accessibility checks pass and manual keyboard, screen-reader, reduced-motion, and
  responsive checks are recorded.
- The caption-limitation notice is present, the known limitation is documented, and no WCAG 2.2 AA
  or equivalent conformance is claimed for the video experience.
- The five canonical quality gates pass with zero unexpected warnings.
- Visual evidence from the running implementation exists at the supported widths and is labeled
  Proposed; no non-existent Airfolio video reference is claimed.
- No placeholder, fake thumbnail, uninspected fixture, invented transcript, caption control, or
  availability claim remains.
- The Product Overview, design documents, and ADR are updated through the approved documentation
  process to reflect the owner-approved section, hosting, and caption decisions.

**Current status (2026-11-30)**: not implemented; planning and implementation may proceed. Publication
is blocked by the not-yet-delivered videos and posters, and by the approval of the English and
Spanish labels.
Placement is decided (D-004), the layout is approved as Proposed (D-005), rights are recorded (D-006),
the media format is fixed (ADR 0003), and captions are no longer a blocker (D-003). No application
code was produced by this specification stage.
