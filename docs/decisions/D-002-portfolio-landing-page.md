# D-002: Portfolio Landing Page Owner Decisions

| Field | Value |
| --- | --- |
| Status | Accepted (implementation decisions); release items remain open |
| Date | 2026-11-28 |
| Owner | Walfolio owner |
| Related | `specs/002-portfolio-landing-page/spec.md` §9, OD-01, OD-05/OI-02, OI-15, DEF-01, OQ-24, D-010 |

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
   *Amended 2026-11-30 by D-004:* the bilingual video introductions section is inserted after Wal
   Ecosystem and before Contact; it has no header or footer navigation entry.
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
   *Amended 2026-12-01 by D-010:* OD-01 is resolved to full bilingual parity. Approved English and
   Spanish copy still gate release; the English fallback is a defect safeguard only.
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
  OQ-24 remain open, together with content OQ-09–OQ-16, assets OQ-17–OQ-23, full bilingual parity
  content (D-010), and DEF-01.
- Release still requires zero pending records/assets, approved English and Spanish content, approved
  metadata and share records for both locales, an approved base URL before canonical/`hreflang`,
  a resolved rendering strategy for indexability evidence, and all five canonical quality gates
  passing.
- `docs/product-overview.md` and `docs/design/*` are not edited by this ADR. Updating the OD-05,
  OI-02, OI-15, and OD-01 statuses there is a separate owner-authorized documentation task.
- Task T076 extends this record with implementation-time durable decisions; it must not overwrite
  the owner decisions above.

## Implementation-time decisions (2026-11-30)

Added during implementation. These refine how the owner decisions above are realized; they do not
replace or reinterpret them.

1. **Approval-gated content is structural.** `pages/home/model/content.ts` holds pending records
   with nullable owner fields (copy keys, organization, dates, destinations). Pending content and
   assets render only through `PendingContent`/`AssetSlot` markers, and `releaseReady` is a derived
   aggregate that stays `false` while anything is pending or the base URL is unapproved
   (Principles XI, XII; FR-071–FR-076, AC-059).
2. **Anchor focus without a router.** Native `href="#…"` links stay links; a click/hash-change
   handler moves focus to the destination heading with `preventScroll`. Modified, middle, and
   non-primary clicks are left to the browser, and focus is not stolen on initial load
   (Principle VI; FR-011, FR-012).
3. **Library-free i18n.** A typed English catalogue and a Spanish catalogue requiring full parity
   (D-010) resolve per key through a deep-merge fallback; a missing English key throws in
   development/tests and a raw key or blank is never rendered (Principle VII; FR-105, FR-108,
   FR-109).
4. **In-memory language switcher.** `shared/i18n/locale.tsx` holds the active locale in React state,
   defaulting to `en`. The header switcher changes no URL, persists nothing, selects no router, and
   updates `lang` plus the active locale's approved metadata or approved English fallback
   (Principles VII, X; FR-016, FR-110, AC-050).
5. **Metadata guard.** `shared/config/site.ts` has `baseUrl: null` and pending description/share;
   canonical and `hreflang` are never emitted, no placeholder domain is shipped, and an approved
   fixture is the only path that produces a canonical/alternates (Principle X; FR-117, FR-119,
   AC-051–AC-053; DEF-01).
6. **Token prerequisites landed.** `layout.target-min` (44 px) and
   `color.teal-primary-accessible` (`#08837B`) were recorded in `design-system.md` before
   `tokens.css`. `color.teal-primary` is unchanged, and the accessible teal is consumed only by the
   text-bearing primary button variant (Principle III; FR-084, FR-090, AC-040, AC-060).
7. **Decoration as an asset.** Diagonal boundaries are one decorative inline SVG with token-driven
   fill and `aria-hidden`; no arbitrary CSS geometry or global overflow masking is used
   (Principles III, VI; FR-004, FR-086).
8. **DEF-01 boundary respected.** No rendering strategy is selected and no indexability evidence is
   claimed; that remains a release blocker.

Still blocking release: OQ-03, OQ-05, OQ-06, OQ-07 final sign-off, OQ-24, content OQ-09–OQ-16,
assets OQ-17–OQ-23, approved full-parity English and Spanish content (D-010), DEF-01, and the manual/visual evidence rows in
`specs/002-portfolio-landing-page/validation.md`.

## References

- `specs/002-portfolio-landing-page/spec.md` §2.3, §8, §9, §11, §12
- `specs/002-portfolio-landing-page/plan.md` Constitution Check and Phase 0 research
- `.specify/memory/constitution.md` Principles I, VI, VII, VIII, X, XI, XV
