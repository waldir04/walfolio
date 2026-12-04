# ADR 0004: Preview Detail Routes and Bilingual URLs

- **Status**: Accepted
- **Date**: 2026-12-03
- **Deciders**: Owner
- **Supersedes**: D-016 (single-URL locale toggle)
- **Related**: D-017, Spec 003, Spec 007, Constitution Principle X

## Context

Spec 003 shipped a single-language static product-detail implementation with an in-memory language
toggle. Spec 007 requires bilingual English/Spanish product pages, a full-fidelity Development
Review Mode that can be reviewed before approved assets exist, and crawler-visible localized HTML
without adding a router, i18n library, SSG framework, or backend.

Two architecture questions must be recorded:

1. How do development preview detail pages exist without entering the production build?
2. How are English and Spanish URLs paired, and which input determines the locale?

## Decision

### Preview detail documents

Development Review Mode detail pages are separate static HTML documents:

- `preview/products/walday/index.html` and `preview/products/walplay/index.html`
- `es/preview/products/walday/index.html` and `es/preview/products/walplay/index.html`

They load preview-only entry modules, carry `noindex` metadata, and are **not** listed in
`vite.config.ts` `build.rollupOptions.input`. Preview modules never enter the production import
graph. Direct entry and reload work because each location is a real document, matching the existing
static MPA architecture (ADR 0002).

### Bilingual production URLs

English uses root paths and Spanish uses the `/es/` prefix:

| Page      | English             | Spanish                |
| --------- | ------------------- | ---------------------- |
| Home      | `/`                 | `/es/`                 |
| Walday    | `/products/walday`  | `/es/products/walday`  |
| Walplay   | `/products/walplay` | `/es/products/walplay` |
| Not found | `404.html`          | `es/404.html`          |

Each pair is defined once in `src/shared/config/site.ts`. No `/es` path is constructed ad hoc, and
no language query parameter or hash is used.

### URL-derived locale

The requested URL is authoritative for the rendered locale. A stored preference, if any, is
non-authoritative and MUST NOT override the URL or trigger an automatic redirect. The language
selector is a real link to the paired URL and preserves the in-page fragment.

Canonical and reciprocal `hreflang` (`en`, `es`, `x-default` → English) are computed per pair only
when an approved absolute base URL exists. Without it, canonical and alternates are suppressed.

### Prerendering

Published English and Spanish pages are prerendered at build time with the existing React/Vite
stack and `react-dom/server`, then hydrated on the client. No SSG framework or dependency is added.

## Consequences

- Direct entry, reload, and crawler access work without pathname parsing or SPA fallback.
- Preview content and assets cannot leak into production through the build graph.
- Spanish pages stay `noindex` and unpublished until owner copy, status, and metadata are approved.
- Every new page route must add a document, a Vite input (production) or explicit exclusion
  (preview), and a URL pair entry.
- The owner remains responsible for approved base URL, share metadata, screenshots, and copy.
