# D-018: Home Product Status and Publication

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-09 |
| Owner | Walfolio owner |
| Related | `docs/content/home-content-v1.md` §11; `specs/012-walfolio-home-updates/spec.md` OD-04, FR-100–FR-112, FR-223; D-012; D-015; `src/entities/product/model/catalog.ts` |

## Context

D-012 approved the three-state availability vocabulary but deliberately assigned no state to Walday
or Walplay and approved no public destination. Spec 012 records the owner decision OD-04 on
2026-12-09: both products are functional prototypes, Walplay is the first Home card and Walday the
second, and the existing detail pages are approved to be linked and published.

The existing `entities/product` catalog is the single source for the Home card status and links, the
detail-page status, and sibling navigation. The derived publication aggregate in
`pages/product/model/publication` is a separate readiness checklist that still includes deferred
metadata, hosting, and base-URL gates.

## Decisions

1. **Status** — Walplay and Walday both display **"Functional prototype" / "Prototipo funcional"**.
   Neither card may claim **"Available" / "Disponible"** until the owner approves a status change
   after a real public deployment. "In development" applies to neither. "Available" describes
   Walfolio as a published site, not a Wal product.
2. **Order** — The Home ecosystem cards render Walplay first and Walday second. Walfolio is not a
   product card.
3. **Publication** — The catalog `publication` flag for both products is `published`, and both
   product approvals are `approved` with reference `D-018`. This flag is the owner's publish action
   for the Home cards, the detail pages, and sibling navigation.
4. **Detail links** — The Home card links to the active language's detail page: `/products/{product}`
   in English and `/es/products/{product}` in Spanish.
5. **Derived aggregate boundary** — The derived `releaseReady`/publication aggregate remains the
   readiness checklist for the deferred metadata, canonical, `hreflang`, hosting, and base-URL work.
   Setting the catalog publication flag MUST NOT be used to force that aggregate to true, and no base
   URL may be fabricated.
6. **Metadata** — Product metadata, canonical links, `hreflang`, and `noindex` remain unchanged and
   pending under FR-226.
7. **Supersession** — Decisions 5–7 of D-012 are superseded for Walplay and Walday only. The
   three-state vocabulary and all other D-012 rules remain in force.

## Consequences

- The Home cards render the approved summaries, the shared functional-prototype status, one
  locale-specific real screenshot, and a working current-language detail link.
- The detail pages read the same catalog, so their status and sibling navigation cannot drift.
- Product SEO/metadata readiness remains deferred; publication activation is not a full indexability
  claim.
- No token, page, slice, backend, form, or analytics change is introduced.

## References

- `docs/content/home-content-v1.md` §11
- `specs/012-walfolio-home-updates/spec.md` §8 OD-04, §4.6
- `docs/decisions/D-012-product-availability-statuses.md`
- `docs/decisions/D-015-home-page-refinement.md`
