# D-025: Live Demo Links and Availability Status

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-15 |
| Owner | Walfolio owner |
| Related | D-012; D-018; `docs/content/walday-content-v1.md`; `docs/content/walplay-content-en-v1.md`; `docs/content/walplay-content-es-v1.md`; `specs/022-live-demo-links/spec.md`; `src/entities/product/model/catalog.ts`; `src/pages/product/model/content.ts` |

## Context

D-012 approved Walfolio's three-state availability vocabulary but assigned no state to either Wal product and approved no public destination. Under D-018 the owner assigned the Functional prototype status to both products and kept the live demos pending and their catalog approval reference as `D-018`. On 2026-12-15 the owner approved definitive public deployments for Walplay and Walday, confirmed as publicly accessible and functional on that date.

## Decisions

1. **Live demo destinations** — The definitive Walplay live demo is exactly
   `https://walplay.waldir04.workers.dev/`. The definitive Walday live demo is exactly
   `https://walday.waldir04.workers.dev/`. Both URLs were verified publicly accessible and
   functional on `2026-12-15` and remain the approved destinations until further notice.
2. **Same URL for English and Spanish** — Both Walfolio locales use the same URL for each product.
   Walfolio MUST NOT append locale parameters or localized paths to either destination. The
   external application selects its own language internally; Walfolio does not control and must not
   claim to control the external application's language.
3. **Availability status** — Both Walplay and Walday move to **Available** / **Disponible** under
   D-012's three-state vocabulary. Available means the product has a publicly accessible version.
   It does not claim feature completeness, production readiness, or that planned capabilities are
   implemented.
4. **Supersession** — D-018 decision 1 (the Functional prototype status) and its `D-018` catalog
   approval reference are superseded for Walplay and Walday. D-018's product order and publication
   decisions remain in force. D-012 remains the governing three-state vocabulary; no fourth
   availability state is introduced.
5. **Scope boundary** — This decision makes no feature-completeness claim, no production-launch
   claim, and introduces no new availability state, SEO change, hosting change, backend, CMS, or
   dependency. `docs/product-overview.md`, `docs/design/*`, and `.specify/memory/constitution.md`
   remain unmodified.

## Consequences

- Each product detail page renders the approved Live Demo card alongside the unchanged GitHub source
  card, and the Live Demo card does not appear on Home cards, in the footer, or on other pages. The
  demo card reuses the existing Project Link Card layout and styling with the owner-approved inline
  `GlobeIcon` destination icon from the shared icon set.
- Home ecosystem cards, product detail pages, and sibling navigation read the same catalog status,
  so both products display **Available** in English and **Disponible** in Spanish without drift.
- The three product content documents record the approved destinations, verification date, shared
  URL language behavior, and Available status while preserving the evolving-product narrative and
  the distinction between implemented and planned capabilities.

## References

- `docs/decisions/D-012-product-availability-statuses.md`
- `docs/decisions/D-018-home-product-status-and-publication.md`
- `docs/content/walday-content-v1.md`
- `docs/content/walplay-content-en-v1.md`
- `docs/content/walplay-content-es-v1.md`
- `specs/022-live-demo-links/spec.md`
- `src/entities/product/model/catalog.ts`
- `src/pages/product/model/content.ts`
- `src/pages/product/model/presenters.ts`
- `src/pages/product/ui/sections/ProductLinkCard.tsx`
- `src/shared/ui/icons.tsx`
