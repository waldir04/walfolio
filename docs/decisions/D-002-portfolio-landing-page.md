# D-002: Portfolio Landing Page Owner Decisions

| Field | Value |
| --- | --- |
| Status | Accepted (implementation decisions); release items remain open |
| Date | 2026-11-28 |
| Owner | Walfolio owner |
| Related | `specs/002-portfolio-landing-page/spec.md` §9, OD-01, OD-05/OI-02, OI-15, DEF-01, OQ-24 |

## Context

Spec 002 left several owner questions open. Implementation could proceed only by choosing documented
defaults, which risked rework if the owner later chose otherwise. On 2026-11-28 the owner confirmed
the decisions below. This ADR records those decisions so later work does not re-litigate them by
convenience. It does not resolve content, assets, the production base URL, Spanish depth, or the
rendering strategy.

## Decisions

1. **Section order** — Header → Hero → Skills & Capabilities → About Me → Professional Experience →
   Wal Ecosystem → Contact → Footer. The order is owner-confirmed; per-section visual compositions
   remain `Proposed` and require visual validation against the reference.
2. **Header behavior** — the header is non-sticky for this release. No sticky behavior or
   scroll-margin work is required, and anchors must not be obscured.
3. **Experience depth** — every approved role (1–6) renders as a detailed card list. A summary-only
   narrative does not replace the role list.
4. **Language switcher** — ships in the header at every width, outside the primary `<nav>` and the
   collapsed mobile menu. It switches locale in memory without a reload, updates `lang` plus the
   active locale's approved title/description/share (approved localized copy or the approved English
   fallback, never machine translation), and changes no URL. It selects no router and emits no
   canonical/`hreflang`. Approved Spanish depth (OD-01) and approved Spanish copy still gate
   release; missing keys fall back to English, and no Spanish is invented.
5. **Primary button** — implement with the provisional `color.teal-primary-accessible` token
   (`#08837B`, white text ≈4.62:1). `color.teal-primary` remains unchanged. OQ-07 / OI-15 remains
   open for final visual sign-off; no WCAG conformance is claimed.
6. **Hero H1 while copy is pending** — use a provisional structural identity label permitted by
   A-010, never an invented headline claim, and replace it with OQ-09 copy before release.
7. **Incomplete experience dates** — a role with missing or unrepresentable dates is not approved;
   the page never guesses, rounds, or synthesizes dates.
8. **Base URL** — none is approved as of this decision. No canonical or `hreflang` is emitted; no
   placeholder, relative, or guessed domain is used. OQ-24 remains open.
9. **Placeholder content** — no lorem ipsum or invented filler enters the catalogue or components.
   Pending content renders through clearly marked `PendingContent`/`AssetSlot` records that block
   release until replaced.
10. **Rendering/indexability** — DEF-01 remains open; no rendering strategy is selected or implied,
    and no indexability claim is made.

## Consequences

- Implementation of Phases 1–8 is unblocked; the page remains not releasable.
- OQ-01, OQ-02, OQ-04, and OQ-08 are resolved. OQ-03, OQ-05, OQ-06, OQ-07 (final sign-off), and
  OQ-24 remain open, together with content OQ-09–OQ-16, assets OQ-17–OQ-23, Spanish depth (OD-01),
  and DEF-01.
- Release still requires zero pending records/assets, approved Spanish depth and copy, approved
  English and Spanish metadata for the switcher, an approved base URL before canonical/`hreflang`,
  a resolved rendering strategy for indexability evidence, and all five canonical quality gates
  passing.
- `docs/product-overview.md` and `docs/design/*` are not edited by this ADR. Updating the OD-05,
  OI-02, OI-15, and OD-01 statuses there is a separate owner-authorized documentation task.
- Task T076 extends this record with implementation-time durable decisions; it must not overwrite
  the owner decisions above.

## References

- `specs/002-portfolio-landing-page/spec.md` §2.3, §8, §9, §11, §12
- `specs/002-portfolio-landing-page/plan.md` Constitution Check and Phase 0 research
- `.specify/memory/constitution.md` Principles I, VI, VII, VIII, X, XI, XV
