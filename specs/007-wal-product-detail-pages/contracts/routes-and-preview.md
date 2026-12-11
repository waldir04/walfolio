# Contract: Routes, Navigation, and Preview Locations

**Feature**: `specs/007-wal-product-detail-pages/` | **Date**: 2026-12-03

## Production routes

| Page | Language | URL | Document | Entry |
| --- | --- | --- | --- | --- |
| Home | English | `/` | `index.html` | `src/main.tsx` |
| Home | Spanish | `/es/` | `es/index.html` | `src/entries/home-es.tsx` |
| Walday | English | `/products/walday` | `products/walday/index.html` | `src/entries/product-walday.tsx` |
| Walday | Spanish | `/es/products/walday` | `es/products/walday/index.html` | `src/entries/product-walday-es.tsx` |
| Walplay | English | `/products/walplay` | `products/walplay/index.html` | `src/entries/product-walplay.tsx` |
| Walplay | Spanish | `/es/products/walplay` | `es/products/walplay/index.html` | `src/entries/product-walplay-es.tsx` |
| Unknown | English | host 404 behavior | `404.html` | `src/entries/not-found.tsx` |
| Unknown | Spanish | host 404 behavior | `es/404.html` | `src/entries/not-found-es.tsx` |

Rules:
- Exactly one H1 containing the product name.
- Direct visit and reload render the correct page without a broken or unintended not-found state.
- The URL determines the locale; a stored preference never overrides it and no auto-redirect occurs.
- Any redirect or fallback (trailing slash, canonicalization, legacy path, not-found, deployment)
  preserves the requested language: Spanish redirects only to `/es/` URLs, English only to English
  URLs. Redirects never choose a language from storage, a cookie, or `Accept-Language`.
- The static MPA architecture and explicit Vite inputs from ADR 0002 are preserved; no router,
  pathname parsing, or SPA fallback is added.
- Published pages are prerendered with localized content and metadata (D-017).
- Unpublished products stay `noindex` and are not linked from the production Home Page.

## Preview locations

| Page | Language | Location | Document | Entry |
| --- | --- | --- | --- | --- |
| Home review | English | `/preview.html` | `preview.html` | `src/preview/main.tsx` |
| Home review | Spanish | `/es/preview.html` | `es/preview.html` | `src/preview/main-es.tsx` |
| Walday preview | English | `/preview/products/walday/` | `preview/products/walday/index.html` | `src/preview/entries/product-walday.tsx` |
| Walday preview | Spanish | `/es/preview/products/walday/` | `es/preview/products/walday/index.html` | `src/preview/entries/product-walday-es.tsx` |
| Walplay preview | English | `/preview/products/walplay/` | `preview/products/walplay/index.html` | `src/preview/entries/product-walplay.tsx` |
| Walplay preview | Spanish | `/es/preview/products/walplay/` | `es/preview/products/walplay/index.html` | `src/preview/entries/product-walplay-es.tsx` |

Rules:
- Preview documents are development-only; they are not listed in `build.rollupOptions.input` and
  must not appear in the production build output.
- Direct entry and browser reload of each English and Spanish preview location render the matching
  preview page.
- Direct entry does not require first visiting `/preview.html`.
- The existing activation/exit mechanism for Development Review Mode is unchanged.
- Preview pages use `noindex` and preview-only metadata; they emit no production canonical or
  `hreflang`.

## Navigation

Production:
- Home Wal Ecosystem cards remain non-link, `aria-disabled` actions while the product is
  unpublished. A published product links to `/products/{product}` in English or
  `/es/products/{product}` in Spanish.
- The project action is always internal to Walfolio; never a direct external product application,
  including for published products.
- Detail back link: `/#ecosystem` in English, `/es/#ecosystem` in Spanish.
- Sibling link: the other product's production detail page in the current language, only when that
  product is published.
- Header brand returns to the Home Page top in the current language.
- The language selector links to the equivalent URL in the other language and preserves the
  in-page fragment.

Preview:
- Home cards link to the current language's preview detail URLs (`/preview/products/...` or
  `/es/preview/products/...`) regardless of publication or external availability.
- Detail back link: `/preview.html#ecosystem` or `/es/preview.html#ecosystem`.
- Sibling link: the other product's preview detail page in the current language regardless of
  publication.
- Preview navigation never depends on GitHub, live application URLs, or deployment.

Browser Back/Forward must not leave the visitor or reviewer on a broken or mismatched page after
moving between Home/review Home, detail pages, and their English/Spanish counterparts.

## Unknown product route

An unknown product path renders the not-found experience with a route back to Walfolio. The static
`404.html` / `es/404.html` entries remain the mechanism (host permitting); no new client route
resolution is introduced.

## Acceptance evidence

Automated:
- English/Spanish production HTML/entry mapping, Vite input list, `noindex`, and no
  canonical/alternate metadata without an approved base URL.
- English/Spanish preview HTML existence, entry mapping, exclusion from Vite inputs, and `noindex`.
- Home card production pending state and preview linked state in the current language.
- Back and sibling link derivation in production and preview for each language.
- Per-URL self-canonical and reciprocal `hreflang` once the base URL is approved.
- Unknown-route document mapping for English and Spanish.
- Prerendered HTML contains each URL's locale content and metadata.

Manual:
- Direct entry and reload of all eight detail locations (four published + four preview).
- Home → Walday → Walplay → back to review Home in English and Spanish with pointer and keyboard.
- Browser Back/Forward across preview Home, both preview details, and their language counterparts.
- Redirect and fallback behavior: a Spanish URL never redirects to English, an English URL never
  redirects to Spanish, and stored preference/browser language never changes the redirected locale.
