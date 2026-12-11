# D-008: Life Outside Code Placement

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-01 |
| Owner | Walfolio owner |
| Related | `specs/005-life-outside-code/spec.md`, D-002, D-004, D-007, OI-02, OI-12 |

## Context

D-002 fixed the landing-page order as Header → Hero → Skills & Capabilities → About Me →
Professional Experience → Wal Ecosystem → Contact → Footer. D-004 inserted Video Introductions after
Wal Ecosystem and before Contact. D-007 included Life Outside Code but left its exact position open;
Spec 005 FR-008 requires a recorded placement decision before planning or implementation.

## Decisions

1. **Placement** — Life Outside Code is placed after Video Introductions and before Contact. If the
   conditional Video Introductions section is omitted, Life Outside Code sits after Wal Ecosystem and
   before Contact. The relative order of Video Introductions and Life Outside Code does not change.
2. **Navigation** — no header or footer navigation entry is added; this restates D-007 and creates no
   anchor requirement.
3. **Documentation** — the D-002 order is extended by inserting Life Outside Code at position 8, after
   Video Introductions and before Contact. The design implementation-decisions section order is
   amended to match.

## Superseded governing text

- D-002, decision 1 (section order), is extended by inserting Life Outside Code after Video
  Introductions. D-002's other decisions are unchanged.
- D-004's order is extended without moving the video section.

## Consequences

- The page's existing band rhythm and diagonal transitions apply to the new position; no separate
  visual identity is introduced.
- The section remains visually secondary and must not merge into the navy Contact band.
- No new route, navigation item, or deep link is created.
- The section's layout is governed separately by D-009.
