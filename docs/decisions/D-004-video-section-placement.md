# D-004: Video Section Placement

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-11-30 |
| Owner | Walfolio owner |
| Related | `specs/004-bilingual-video-introductions/spec.md`, D-002, OD-05, OI-02, OI-11 |

## Context

D-002 fixed the landing-page section order as Header → Hero → Skills & Capabilities → About Me →
Professional Experience → Wal Ecosystem → Contact → Footer, with no video section. The Product
Overview lists Bilingual Video Introductions as provisional row 6 between Wal Ecosystem and Contact
(C1). Adding the section changes the owner-confirmed D-002 order, so it required an explicit owner
decision rather than an implementation insertion.

## Decisions

1. **Placement** — the bilingual video introductions section is placed after Wal Ecosystem and
   before Contact.
2. **Navigation** — the section is not added to the header or footer navigation for this release.
   The five-item primary navigation is unchanged. Any future navigation entry requires a separate
   owner decision.
3. **Documentation** — D-002, the Product Overview notes, and the design implementation-decisions
   section order are amended to reflect this placement.

## Superseded governing text

- D-002, decision 1 (section order), is extended by inserting the video section after Wal Ecosystem.
  D-002's other decisions are unchanged.
- The design implementation-decisions "Final Proposed Section Order" gains the video section at
  position 7; its layout remains a `Proposed` extension under OI-11.

## Consequences

- The section's visual composition remains Proposed and requires the OI-11 layout approval.
- The section does not appear in the primary navigation, so no navigation item, deep-link
  requirement, or anchor is created by this decision.
- The page's existing band rhythm and diagonal transitions apply to the new position; no separate
  visual identity is introduced.
