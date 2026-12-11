# D-011: Direct Contact Links

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-01 |
| Owner | Walfolio owner |
| Related | `docs/product-overview.md` §10 E4, §11, §13 A3, §14 OD-02; `specs/002-portfolio-landing-page/spec.md` A-005, FR-058, OQ-06, OQ-13, OQ-14; `specs/003-product-detail-pages/spec.md` A-010, OQ-05, SHR-06; `docs/design/implementation-decisions.md` §5.7, §9.7, OI-09; `docs/design/component-inventory.md` §8.1; Constitution Principle XII and DEF-07; D-010 |

## Context

OD-02 left the contact mechanism open between direct links only and links plus a third-party hosted
form. The Product Overview, design documentation, and Specs 002 and 003 treated link-based contact as
a default while keeping both the mechanism and the individual destinations unapproved. That left the
Contact section, the shared footer, and the contact release gate in an ambiguous state.

On 2026-12-01 the owner resolved OD-02 in favour of direct contact links only.

## Decisions

1. **Direct links only** — The initial release uses direct contact links only: email (`mailto:`),
   LinkedIn, and GitHub. No other channel is included unless the owner explicitly approves it.
2. **No forms or message handling** — Walfolio MUST NOT implement a contact form, backend message
   handling, an external form service, or message storage.
3. **No destination is approved by this decision** — This decision approves the mechanism only. It
   approves no email address, profile URL, handle, link label, invitation copy, or footer short line.
   Every destination and label requires owner approval and a content approval record under the
   governing specification (OQ-06 / OQ-13 / OQ-14; OQ-05; OI-09; SHR-06).
4. **Link targets** — Email uses a `mailto:` destination. LinkedIn and GitHub use approved absolute
   `https:` profile URLs. External destinations and new-context behavior remain governed by the
   existing accessibility and link-integrity requirements in Specs 002 and 003.
5. **Full bilingual parity preserved** — D-010 remains in force. Contact and footer content must be
   complete in both English and Spanish. This decision approves no content in either language.
6. **Scope boundary** — This decision adds no backend, form service, message storage, CMS,
   authentication, analytics, or third language. Those remain outside the MVP unless a later
   owner-approved scope decision changes it.

## Superseded governing text

- Product Overview §14 OD-02 is resolved as option (a), narrowed to direct links only: email,
  LinkedIn, GitHub, or another channel explicitly approved by the owner. A hosted form is no longer
  an option.
- Product Overview §10 E4 no longer describes the mechanism as open; §11 no longer treats contact
  forms as a valid unexcluded option; §13 A3 is no longer a proposed default.
- Design implementation-decisions §5.7, §9.7, and OI-09 no longer describe the mechanism as open;
  component-inventory §8.1 no longer describes a form as merely unassumed.
- Spec 002 A-005, OQ-06, FR-058, and the ContactDestination data model no longer treat the mechanism
  as an open default. Spec 003 A-010, OQ-05, and SHR-06 are synchronized; the SHR-06 reference to
  OQ-06 is corrected to OQ-05.
- Constitution Principle XII, the Privacy and Contact Defaults section, and DEF-07 record the
  direct-links-only rule and the resolution (constitution version 1.1.1).
- D-010 decision 7 is amended in place to note that OD-02 is resolved by this decision. All other
  provisions of D-010, including full bilingual parity and the rule that it approves no content, are
  preserved.

## Consequences

- The contact mechanism no longer blocks implementation or release. The individual destination URLs,
  labels, contact invitation, and footer short line remain owner-approved content and still block the
  Contact and Footer acceptance criteria until supplied.
- No contact destination may be invented, and no destination is marked approved by this decision.
- Implementing a contact form, backend message handling, an external form service, or message storage
  now requires a new owner-approved product scope change, not an implementation choice.
- This decision changes documentation only. No application code, content record, asset, or test is
  changed, and implementation remains subject to review.

## References

- `docs/product-overview.md` §7, §10, §11, §13, §14
- `docs/design/implementation-decisions.md` §5.7, §5.8, §9.7, OI-09
- `docs/design/component-inventory.md` §8.1, §8.2
- `specs/002-portfolio-landing-page/spec.md` §4.8, §4.9, §8, §9, `data-model.md` §6
- `specs/003-product-detail-pages/spec.md` §8, §10.1, §11.1, `contracts/navigation-links.md`
- `.specify/memory/constitution.md` Principle XII, DEF-07
