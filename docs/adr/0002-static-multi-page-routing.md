# ADR 0002: Static Multi-Page Routing

| Field   | Value                                                                   |
| ------- | ----------------------------------------------------------------------- |
| Status  | Accepted (implementation authorized 2026-11-30)                         |
| Date    | 2026-11-30                                                              |
| Feature | `specs/003-product-detail-pages/`                                       |
| Related | Constitution Principles IX, X, XIII, XV; DEF-01, DEF-03, DEF-14, DEF-16 |

## Context

Walday and Walplay need direct, shareable URLs (`/products/walday`, `/products/walplay`) on a
static build. The existing application is a single static entry (`index.html` → `/src/main.tsx`)
with no router, and hosting is not yet selected (DEF-03). Router (DEF-14), rendering strategy and
indexability evidence (DEF-01), and SSG (DEF-16) remain deferred owner decisions.

A single-page client application would need a host rewrite for every nested path. A hand-written
path parser would be a router in all but name and would silently resolve DEF-14.

## Decision

Serve the product URLs from a static Vite multi-page build:

- `index.html` remains the home entry.
- `products/walday/index.html` and `products/walplay/index.html` are new static entries, each
  loading exactly one thin React entry module from `src/entries/`.
- `404.html` is a static not-found entry loading `src/entries/not-found.tsx`.
- `vite.config.ts` sets `appType: 'mpa'` and an explicit `build.rollupOptions.input` listing every
  document. No file is auto-discovered.
- No router library, no `history` API, no `window.location.pathname` page selection.

The owner authorized implementation of the approved feature plan on 2026-11-30 through the
`/speckit.implement` workflow. That authorization permits the route wiring in the approved task
list; it is not a publication decision and does not resolve DEF-01.

## Rejected alternatives

- **Client path router** — unapproved routing behavior, dependent on SPA host rewrites, and a
  hand-written router.
- **Hash routes** — different URLs than the approved pattern and worse sharing semantics.
- **React Router / TanStack Router** — new dependency; DEF-14 remains open.
- **SSG or prerender plugin** — DEF-01/DEF-16 unresolved; build contract change without approval.
- **One HTML file with a host catch-all rewrite** — host-specific and unavailable while hosting is
  deferred.

## Consequences

- Direct visits work without SPA rewrites and each page declares its own static head.
- Route-level code splitting is provided by the MPA entries.
- The body remains client-rendered. This is **not** evidence that AC-049 is satisfied; DEF-01
  indexability remains unresolved and must be demonstrated under an approved approach before
  release.
- Static Host delivery of unknown paths through `404.html` differs by host and remains a DEF-03
  release concern, not a verified behavior.
- Unpublished product documents carry `robots noindex` and receive no landing or sibling link.
