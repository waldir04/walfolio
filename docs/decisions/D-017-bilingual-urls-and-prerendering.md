# D-017: Bilingual URLs and Prerendering

| Field | Value |
| --- | --- |
| Status | Accepted (owner decision) |
| Date | 2026-12-03 |
| Owner | Walfolio owner |
| Supersedes | D-016 (single-URL language switching) |
| Related | `docs/product-overview.md` §7, §10 E8; `specs/002-portfolio-landing-page/spec.md`; `specs/003-product-detail-pages/spec.md` FR-094, AC-052, SHR-03, A-009, D-006; `specs/007-wal-product-detail-pages/spec.md` FR-103, C-08, OQ-007; Constitution Principle X, Principle VII, DEF-01, DEF-04, DEF-16; D-010, D-014, D-016 |

## Context

D-016 approved one URL per page with in-place language switching and no `hreflang`. On 2026-12-03
the owner reversed that decision and chose to index English and Spanish through distinct URLs. The
owner also approved the `/es/` prefix and included the development preview pages in the URL scope.
The owner asked engineering to choose the rendering approach that best supports correct indexing.

## Decisions

1. **URL pairs** — English uses the root path and Spanish uses the `/es/` prefix:

   | Page | English | Spanish |
   | --- | --- | --- |
   | Home | `/` | `/es/` |
   | Walday detail | `/products/walday` | `/es/products/walday` |
   | Walplay detail | `/products/walplay` | `/es/products/walplay` |
   | Review Home | `/preview.html` | `/es/preview.html` |
   | Walday preview | `/preview/products/walday/` | `/es/preview/products/walday/` |
   | Walplay preview | `/preview/products/walplay/` | `/es/preview/products/walplay/` |
   | Not found | `/404.html` | `/es/404.html` (host permitting; otherwise the single `404.html`) |

2. **URL determines locale** — The page URL is the source of truth for the active language. No
   stored preference may override the language of a requested URL, and no automatic redirect based
   on browser language or storage is performed. A language preference may be stored only as a
   non-authoritative convenience; it MUST NOT change which URL is served or indexed.

3. **Language switcher is a link** — The switcher navigates to the equivalent URL in the other
   language and preserves the in-page fragment when present. It does not merely change React state
   on the same URL.

4. **Indexable metadata** — Every published English and Spanish page emits:
   - a self-referencing `canonical` once an approved absolute base URL exists;
   - reciprocal `hreflang` links for `en`, `es`, and `x-default` (x-default points to the English
     URL);
   - `<html lang="en">` or `<html lang="es">` matching the URL;
   - locale-specific title, description, and share metadata.
   No placeholder domain is emitted. Canonical and `hreflang` are blocked until the base URL is
   approved.

5. **Preview URLs** — Preview pages also have English and Spanish URL pairs for review parity, but
   they remain development-only and `noindex`. They do not emit production canonical or `hreflang`
   metadata and never enter the production build output.

6. **Rendering** — Production pages are prerendered at build time with the existing React/Vite
   stack using `react-dom/server`, then hydrated on the client. No SSG framework or new dependency is
   added. Each URL receives static HTML containing its localized content and metadata, so crawlers do
   not need to execute client JavaScript to see the page language. Preview pages may remain
   client-rendered because they are development-only and `noindex`.

7. **No auto-redirect** — Visiting `/` serves English and `/es/` serves Spanish. Optional language
   suggestions may be shown, but they MUST NOT redirect automatically based on browser language or
   a stored preference.

8. **Redirects preserve language** — Any site or host redirect (trailing-slash normalization,
   canonicalization, legacy path, not-found fallback, or deployment redirect) MUST preserve the
   requested language:
   - A Spanish URL MUST redirect only to another Spanish `/es/` URL, never to its English
     counterpart.
   - An English URL MUST redirect only to another English URL.
   - A redirect MUST NOT choose a language from storage, a cookie, or `Accept-Language`.
   - If a redirect target has no language counterpart, the fallback is the same language's Home or
     not-found page; if that is impossible, English is the last resort and the redirect is
     documented.
   The language selector and internal links are paired-URL navigation, not redirects.

9. **Content gates remain** — This decision does not approve any final English or Spanish copy,
   screenshots, status, links, base URL, share metadata, or publication. Spanish release pages
   require owner-approved Spanish content; provisional Spanish preview copy remains review-only
   under the 2026-12-03 authorization.

## Consequences

- D-016 is superseded; the Constitution Principle X single-URL exception is removed and the
  distinct-URL alternate requirement applies.
- Constitution DEF-01 (rendering strategy) and DEF-16 (SSG tool) record build-time prerendering with
  the existing stack; no SSG dependency is approved.
- Specs 002, 003, and 007, their plans, tasks, contracts, and quickstarts are updated for `/es/`
  URL pairs, `hreflang`/`canonical`, language-link navigation, and prerendering.
- Spec 007 preview documents gain `/es/preview/...` counterparts; preview isolation and `noindex`
  rules remain.
- The `SpanishUrlStrategy` model must represent per-page URL pairs, not a single `esPath`.
- Final Spanish copy is required before any Spanish release page is published or indexed.

## References

- `docs/decisions/D-010-full-bilingual-parity.md`
- `docs/decisions/D-016-single-url-language-switching.md` (superseded)
- `.specify/memory/constitution.md` Principle X, DEF-01, DEF-04, DEF-16
- `specs/002-portfolio-landing-page/spec.md`
- `specs/003-product-detail-pages/spec.md`
- `specs/007-wal-product-detail-pages/spec.md`
