# D-013: Section Order and Composition

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-02 |
| Owner | Walfolio owner |
| Related | `docs/product-overview.md` §6, §7, §10 E2, §14 OD-05, §15; `docs/design/design-reference.md` §5, §7; `docs/design/implementation-decisions.md` §2, §3, §3.1, OI-02; `.specify/memory/constitution.md` DEF-09; `specs/001-portfolio-foundation/spec.md` D-009; `specs/002-portfolio-landing-page/spec.md` §2.3, OQ-01; `specs/004-bilingual-video-introductions/spec.md` VOQ-07; `specs/005-life-outside-code/spec.md` §2.4; D-002, D-004, D-008, D-009, D-010, D-011, D-012 |

## Context

OD-05 left the Airfolio section mapping and final section order open. The reference sequence and
composition were subsequently documented in `docs/design/design-reference.md` §5, and the Walfolio
mapping was recorded in `docs/design/implementation-decisions.md` §4. The landing-page order was
owner-confirmed by D-002 on 2026-11-28, then extended by D-004 (Video Introductions) and D-008/D-009
(Life Outside Code).

The governing documents were never synchronized with those decisions. The Product Overview still
called the order provisional and permitted consolidation. The design documents still labelled the
order Proposed, and OI-02 allowed it to change after content review. The constitution's DEF-09 row
and the OD-05 entry remained open.

On 2026-12-02 the owner resolved OD-05 for section order and mapping, and fixed the remaining
composition and fidelity rules below.

## Decisions

1. **Fixed section order** — The Walfolio landing page MUST present these sections in this order,
   subject to the approved conditional omission of Video Introductions:

   Header → Hero → Skills & Capabilities → About Me → Professional Experience → Wal Ecosystem →
   Video Introductions → Life Outside Code → Contact → Footer.

2. **Airfolio-derived order** — The retained Airfolio sections keep their relative reference order:
   Header → Hero → Services → About → Experience → Projects → Pre-footer CTA → Footer, adapted as
   Header → Hero → Skills & Capabilities → About Me → Professional Experience → Wal Ecosystem →
   Contact → Footer. The trust strip, testimonials, FAQs, blog/inspiration, newsletter, Shop, Cart,
   and Utility Pages remain omitted under D2, D4, D5, and D7.

3. **Approved extensions** — Video Introductions and Life Outside Code are previously approved
   extensions under D-004 and D-007/D-008/D-009. They are not unauthorized new sections. Video
   Introductions remains after Wal Ecosystem and before Contact (D-004). Life Outside Code remains
   after Video Introductions and before Contact (D-008), with its Proposed extension layout (D-009).
   Video Introductions remains conditional on the owner-approved English and Spanish videos. When
   Video Introductions is omitted under D-003 / OD-10, Life Outside Code follows Wal Ecosystem and
   precedes Contact, as recorded by D-008.

4. **Independent core sections** — Skills & Capabilities, About Me, and Professional Experience MUST
   remain independent sections. They MUST NOT be merged or consolidated, regardless of content
   volume.

5. **No unilateral change** — No further section may be added, removed, reordered, merged, or
   consolidated without a new explicit owner decision. Content validation may adjust content within
   a section; it may not change the section set or order.

6. **Fidelity scope** — Airfolio fidelity refers to visual structure and design language: section
   layout patterns, visual hierarchy, band rhythm, diagonal transitions, spacing, and composition.
   It does not require reproducing Airfolio's original commercial content, sections, or
   functionality. Walfolio's adapted content and approved extension layouts remain in scope.

7. **Reference of record** — The seven exported JPG references in `docs/design/references/airfolio/`
   are the reference of record. No accessible Figma source is assumed to exist. The Figma and token
   availability limitation in OI-01 remains open.

8. **Resolution status** — OD-05 is resolved for section order and mapping. Per-section visual
   fidelity remains Proposed until visual validation is completed. No visual composition is marked
   Verified by this decision, and no pixel-fidelity claim is authorized.

9. **Dependencies preserved** — D-010 full bilingual parity remains in force; both locales present
   the same sections in the same order. D-011 direct contact links and D-012 product availability
   statuses remain in force and do not alter the order. This decision approves no content, asset,
   product state, destination, or metric.

10. **Scope boundary** — This decision adds no section, feature, content, asset, backend, CMS,
    authentication, analytics, or third language. It changes documentation only.

## Superseded governing text

- Product Overview §6 no longer states that the reference section order and composition are
  undocumented; they are recorded in `design-reference.md`.
- Product Overview §7 no longer presents the order as provisional or permits consolidation of rows
  2–4. It records the fixed order and keeps per-section composition Proposed.
- Product Overview §10 E2 no longer defers final composition and merging to OD-05; it records the
  fixed order and the prohibition on merging.
- Product Overview §14 OD-05 is resolved as described above. Product Overview §15 identifies the
  JPG exports as the reference of record and does not assume a Figma source.
- Design implementation-decisions §1, §2 D1, §3, §3.1, OI-02, and the validation checklist no longer
  describe the order as provisional or changeable. OI-02 is narrowed to content validation only.
- Constitution DEF-09 records OD-05 as resolved for order and mapping, with per-section visual
  fidelity still Proposed pending visual validation.
- Spec 001 D-009, Spec 002 §2.3, OQ-01, and the requirements checklist no longer describe OD-05 as
  open. Spec 004 VOQ-07 and the Spec 005 references record the resolution.
- D-002, D-004, D-008, and D-009 remain in force. Their order and placement decisions are ratified,
  not replaced, by this decision.

## Consequences

- Section order and mapping no longer block implementation or documentation work. The order may not
  change without a new owner decision.
- Per-section visual fidelity remains a validation task. Visual composition is not Verified, and
  tablet/mobile behavior remains Proposed under D9/OI-19.
- Content validation under OI-02 can adjust content but cannot reorder or merge sections.
- OI-01 remains open for Figma and token availability; the JPG exports remain the only reference
  evidence.
- This decision changes documentation only. No application code, content record, asset, test, or
  implementation task is changed, and no commit is created.

## References

- `docs/product-overview.md` §6, §7, §10, §14, §15
- `docs/design/design-reference.md` §5, §7, §9
- `docs/design/implementation-decisions.md` §2, §3, §3.1, §4, OI-02
- `.specify/memory/constitution.md` DEF-09, DEF-13
- `specs/001-portfolio-foundation/spec.md` §9
- `specs/002-portfolio-landing-page/spec.md` §2.3, §9.1
- `specs/004-bilingual-video-introductions/spec.md` VOQ-07
- `specs/005-life-outside-code/spec.md` §2.4, `plan.md`, `tasks.md`
- `docs/decisions/D-002-portfolio-landing-page.md`
- `docs/decisions/D-004-video-section-placement.md`
- `docs/decisions/D-008-life-outside-code-placement.md`
- `docs/decisions/D-009-life-outside-code-layout.md`
