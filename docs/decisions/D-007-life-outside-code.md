# D-007: Life Outside Code Inclusion and Content Approval

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-01 |
| Owner | Walfolio owner |
| Related | `specs/005-life-outside-code/spec.md`, OD-07, OD-01, OD-06, OI-12, OI-13, D-002, D-004, D-010 |

## Context

OD-07 left the inclusion of Life Outside Code open, and the Product Overview listed it as conditional
item C2: shipped only if the owner approved the personal content and imagery. Spec 005 was written as
a conditional contract and required an explicit inclusion decision, owner-approved English and Spanish
copy, a recorded placement, and an approved layout before planning or implementation.

On 2026-12-01 the owner decided to include the section and approved the content direction and the
English and Spanish copy recorded below.

## Decisions

1. **Inclusion** — Life Outside Code is included in the MVP as part of the main portfolio page. It is
   not a separate page. No header or footer navigation entry is added; the navigation decision is
   "no entry".
2. **Approved English copy** — Heading: `Life Outside Code`. Note: `Meet Zelda, my little companion. I
   adopted her on September 19, when she was just three months old. Since then, she's become part of
   my everyday life, bringing curiosity, playful moments, and plenty of personality to my days.`
3. **Approved Spanish copy** — Heading: `La vida fuera del código`. Note: `Ella es Zelda, mi pequeña
   compañera. La adopté el 19 de septiembre, cuando tenía apenas tres meses. Desde entonces, se ha
   convertido en parte de mi día a día, llenándolo de curiosidad, momentos divertidos y mucha
   personalidad.`
4. **Approved personal facts** — The adoption day (September 19, without a year) and the age at
   adoption (three months) are approved for publication. No other personal fact is approved by this
   decision.
5. **Zelda** — The name, the approved wording, and a possible photograph of Zelda are approved. The
   section remains a short personal note, not a pet profile, gallery, or standalone Zelda page.
6. **Image** — The section may include one photograph of Zelda. No image file has been selected yet.
   Generated, synthetic, AI-produced, or stock imagery presented as a real photograph of Zelda is
   prohibited. English and Spanish alternative text will be defined after the actual photograph is
   provided and reviewed. The image is optional; the section may publish without it.
7. **No CTA and no extra captions** — The section has no call to action. No additional caption is
   added unless the approved layout requires one.
8. **Internationalization** — The English and Spanish heading and note are externalized in the i18n
   catalog; neither version is hardcoded in the component.
9. **Word limit** — The approved notes comply with the spec's default maximum of 70 words per locale
   (EN: 38 words; ES: 37 words). No higher limit is approved.
10. **Layout and placement** — This decision approves inclusion and content only. The exact position
    in the landing-page order and the visual composition remain subject to the placement decision and
    layout approval required by Spec 005 FR-008 and FR-036.

## Consequences

- OD-07 is resolved as option (a): Life Outside Code is in the MVP. Product Overview §7, §10 C2, and
  §14 are amended accordingly.
- The design implementation-decisions section mapping, its out-of-scope list, OI-12, and OI-13 are
  amended; the section is no longer deferred for missing content.
- Content approval is complete for this section. Image selection is a separately tracked pending item
  and does not block content approval (Spec 005 OQ-04; OI-13).
- OD-01 (site-wide Spanish depth) was open when this decision was recorded. *Amended 2026-12-01 by
  D-010:* OD-01 is resolved to full bilingual parity. This decision's Spanish copy remains approved
  and forms part of that parity; it approves no other section's content.
- *Amended 2026-12-02 by D-014:* OD-06 is resolved as a WCAG 2.2 AA internal target; the E6
  baseline applies and no public WCAG conformance level is claimed.
- Planning and implementation remain gated until the placement decision and layout approval are
  recorded. Once they are, Spec 005's publication gate can be satisfied without an image.

## Superseded governing text

- Product Overview §10 C2 "shipped only if the personal content and imagery are approved" is
  superseded by the inclusion decision for content; the image remains optional and pending.
- Product Overview §14 OD-07 is resolved.
- OI-12's "defer/omit until approved content exists" is superseded for content; the image, placement,
  and layout items remain open.
