# D-014: Accessibility Conformance Target

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-02 |
| Owner | Walfolio owner |
| Related | `docs/product-overview.md` §10 E6, §12 principle 3, §14 OD-06; `.specify/memory/constitution.md` Principle VI, DEF-05; `docs/design/implementation-decisions.md` §8, OI-14, OI-15; `docs/design/design-system.md` §11; `AGENTS.md`; `specs/001-portfolio-foundation/spec.md`, `specs/002-portfolio-landing-page/spec.md`, `specs/003-product-detail-pages/spec.md`, `specs/004-bilingual-video-introductions/spec.md`, `specs/005-life-outside-code/spec.md`; D-003, D-010 |

## Context

OD-06 left the accessibility conformance target open: whether a formal level is adopted and whether
it is externally audited. The governing documents required an E6 accessibility baseline but
confirmed no formal level, and every affected specification forbade a WCAG conformance claim while
OD-06 remained open.

Two existing decisions constrain the resolution:

- D-003 ships the bilingual video introductions without WebVTT captions or transcripts and records
  the absence as a known Level A limitation.
- OI-15 records the unresolved primary teal button contrast and has no approved color change or
  exception.

On 2026-12-02 the owner resolved OD-06 in favour of WCAG 2.2 AA as Walfolio's internal accessibility
target, without a public conformance claim.

## Decisions

1. **Internal target** — WCAG 2.2 AA is the internal accessibility target for design, development,
   and validation. It defines the expected quality bar; it is not a public conformance claim.
2. **Scope** — The target covers all published Walfolio pages and both site languages. It applies to
   navigation, structure, text, controls, media presentation, and all other published content.
3. **No public conformance claim** — Walfolio MUST NOT state or imply that it conforms to WCAG 2.2 AA
   or any other formal conformance level. Acceptance criteria and release evidence describe the
   implemented baseline only.
4. **D-003 preserved** — The video introductions continue to ship without WebVTT captions or
   transcripts, disclosed as a known audiovisual limitation. This is the documented exception to the
   internal target.
5. **Video section remains in scope** — The D-003 caption exception does not exclude the Video
   Introductions section from accessibility validation. Its controls, keyboard operation, focus,
   accessible names, language identification, text, structure, notices, and other elements remain
   subject to the internal target and the E6 baseline.
6. **OI-15 remains independent and open** — This decision approves no teal token, color change, text
   treatment, or accessibility exception for the primary button. OI-15 remains a separate open design
   decision, and no conformance is claimed for the affected button until it is resolved.
7. **No external audit for the MVP** — The MVP does not require an external accessibility audit. A
   future audit, and any future public conformance claim, requires a separate explicit owner decision
   covering scope, timing, and responsibility.
8. **Internal evidence** — Validation uses the approved `axe-core` assertions plus documented manual
   verification, including keyboard, focus, screen reader, contrast, text enlargement, and reduced
   motion checks where applicable. Automated checks do not replace manual verification, and no
   pending manual check is recorded as completed until it is actually performed.
9. **No new gates or tooling** — This decision adds no CI gate, dependency, testing framework, or
   infrastructure change. The existing quality gates and the `DEF-19` position on additional gates
   remain unchanged.
10. **Scope boundary** — This decision changes documentation only. It changes no application code,
    component, style, asset, content, or test, and it approves no other open decision.

## Superseded governing text

- Product Overview §10 E6 no longer states that no formal conformance level is confirmed. It records
  the WCAG 2.2 AA internal target and the continuing prohibition on a public claim.
- Product Overview §12 principle 3 no longer describes the target as undecided. It records the
  internal target, the D-003 limitation, and the no-public-claim rule.
- Product Overview §14 OD-06 is resolved as described above.
- Constitution Principle VI and `DEF-05` record the internal target, the no-public-claim rule, the
  D-003 limitation, and the separate status of OI-15 (constitution version 1.1.4).
- Design implementation-decisions §8.1, §8.2, OI-14, and OI-15 no longer describe the formal target as
  undecided. OI-14 is resolved; OI-15 remains open and independent.
- Design-system §11 records the internal target and no-public-claim rule while leaving the teal token
  provisional and OI-15 open.
- `AGENTS.md` no longer describes the formal target as undecided. It records the internal target, the
  no-public-claim rule, and the continuing OI-15 position.
- Specs 001–005 no longer describe OD-06 as open. Their accessibility requirements apply the internal
  target while preserving the no-public-claim rule and the D-003 caption limitation.
- D-007 and D-010 cross-references that described the accessibility target as open are amended to
  point to this decision. Their substantive decisions remain unchanged.
- D-003 remains in force and is not superseded. Its caption limitation is the documented exception to
  this internal target.

## Consequences

- Accessibility acceptance now has a named, testable target: WCAG 2.2 AA, applied internally across
  all published pages and both languages.
- The site still cannot claim WCAG 2.2 AA conformance. The uncaptioned video remains a known Level A
  limitation, and OI-15 remains unresolved.
- The Video Introductions section stays within accessibility validation; only the missing captions and
  transcripts are exempt under D-003.
- OI-15 continues to block final primary-button approval. This decision neither approves nor changes
  `color.teal-primary-accessible`.
- No external audit, additional CI gate, or new testing infrastructure is introduced.
- All pending manual verification remains pending until it is performed and recorded.

## References

- `docs/product-overview.md` §10, §12, §14
- `.specify/memory/constitution.md` Principle VI, DEF-05
- `docs/design/implementation-decisions.md` §8, OI-14, OI-15
- `docs/design/design-system.md` §11
- `AGENTS.md`
- `specs/001-portfolio-foundation/spec.md`
- `specs/002-portfolio-landing-page/spec.md`
- `specs/003-product-detail-pages/spec.md`
- `specs/004-bilingual-video-introductions/spec.md`
- `specs/005-life-outside-code/spec.md`
- `docs/decisions/D-003-video-captions-deferred.md`
- `docs/decisions/D-010-full-bilingual-parity.md`
