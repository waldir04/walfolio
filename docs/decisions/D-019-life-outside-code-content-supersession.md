# D-019: Life Outside Code Content Supersession

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-09 |
| Owner | Walfolio owner |
| Related | `docs/content/home-content-v1.md` §13; `specs/012-walfolio-home-updates/spec.md` OD-03, FR-130–FR-134; D-007; D-008; D-009 |

## Context

D-007 approved the Life Outside Code heading, a single-paragraph note, and the personal facts
"September 19 (no year)" and "three months old at adoption", under a 70-word limit. The canonical
2026-12-09 Home content document now supplies the approved v1 three-paragraph bilingual copy, the
Spanish heading `Mi vida fuera del código`, the adoption date September 19, 2026, the three-month age
at adoption, the personal photograph, and its alternative text. Spec 012 records the owner decision
OD-03 approving that supersession.

## Decisions

1. **Copy** — The v1 three-paragraph English and Spanish copy in `docs/content/home-content-v1.md`
   §13.4 supersedes the D-007 note copy. The section renders the approved body as paragraph blocks.
2. **Heading** — The visible headings are `Life Outside Code` in English and `Mi vida fuera del
   código` in Spanish. The Spanish value supersedes `La vida fuera del código`.
3. **Facts** — The adoption date September 19, 2026 and the age at adoption (three months) are the
   approved personal facts. They supersede the D-007 "September 19 (no year)" record.
4. **Image** — The approved personal photograph is
   `public/images/home/life-outside-code.jpeg` (2316×3088, 3 / 4, owner-supplied, all rights
   reserved). The file is used through its canonical path; the double-dot file is renamed, not
   substituted. Localized alternative text is approved.
5. **Word limit** — The D-007 70-word limit is superseded by the approved v1 copy. It does not apply
   to this section any more.
6. **Preserved implementation** — The section order, composition, component, interaction, and
   accessibility behavior remain preserved. Only the approved image, copy, facts, and paragraph
   rendering change. No caption, call to action, or navigation is added.
7. **Deviation record (not adopted)** — The canonical document describes a text-left/photo-right
   direction. FR-130/FR-134 preserve the existing composition, so the existing layout is retained and
   the direction difference remains a documented observation for owner review, not a silent redesign.

## Consequences

- The section publishes the approved image and three-paragraph copy in both locales.
- D-007's copy and facts are superseded for this section only; its inclusion and no-CTA decisions
  remain in force.
- No section, component, token, or navigation change is introduced.

## References

- `docs/content/home-content-v1.md` §13
- `specs/012-walfolio-home-updates/spec.md` §8 OD-03, §4.8
- `docs/decisions/D-007-life-outside-code.md`
- `docs/decisions/D-008-life-outside-code-placement.md`
- `docs/decisions/D-009-life-outside-code-layout.md`
