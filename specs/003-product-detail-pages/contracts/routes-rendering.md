# Contract: Routes and Rendering

**Feature**: `003-product-detail-pages` | **Type**: Build, URL, and indexability contract

Two product pages must be reachable by direct URL on a static build, without requiring prior
navigation from the landing page (FR-011). The contract uses static Vite multi-page entries and no
client router. It does not resolve DEF-01 (rendering/indexability) or DEF-14 (router).

## URL map

| URL | Entry | Page | Publication rule |
| --- | --- | --- | --- |
| `/` | `index.html` → `/src/main.tsx` | Home | Existing Spec 002 behavior |
| `/products/walday` | `products/walday/index.html` → `/src/entries/product-walday.tsx` | Walday detail | Publishes only when Walday is `published` |
| `/products/walplay` | `products/walplay/index.html` → `/src/entries/product-walplay.tsx` | Walplay detail | Publishes only when Walplay is `published` |
| unknown path | `404.html` → `/src/entries/not-found.tsx` | Not found | Renders a real page with a link to `/` |
| `/products/{unknown}` | `404.html` | Not found | Never renders a product shell or blank page |

- Paths are exact, lowercase, and match `entities/product/model/catalog.ts` (FR-001).
- No query string, hash, or locale prefix changes the route. The active locale is in memory and does
  not alter the URL (DEF-15/DEF-14 untouched). Consequently, `hreflang` must not point at a
  constructed `/es` path; alternates wait for an approved distinct-Spanish-URL strategy.
- No client code reads `window.location.pathname` to choose a page.
- Each product entry renders exactly one product; no entry can render the sibling.

## Vite configuration

- `appType: 'mpa'` so nested paths resolve to their HTML entry instead of an SPA fallback.
- Explicit `build.rollupOptions.input` listing `index.html`, both product HTML files, and
  `404.html`. No file is auto-discovered by accident.
- Each HTML file loads exactly one entry module with a root-relative path.
- The shared React runtime may be emitted as a shared chunk; each entry still imports only its page
  composition (route-level splitting, Principle IX).
- No new dependency, build plugin, or script is added. `vite build` remains the canonical command.

## Static head per page

Every page HTML contains:

| Element | Rule |
| --- | --- |
| `<html lang="en">` | Default document language; updated at runtime by the active locale |
| viewport | Present; no zoom prevention |
| `<title>` | Exactly one. Product pages use the approved brand fallback while the product title record is `pending`, and the approved product title once approved |
| description | Omitted while the product description record is pending; exactly one when approved |
| share tags | Omitted until approved share metadata exists |
| canonical | Omitted while `siteConfig.baseUrl` is `null`; never a placeholder or `window.location` |
| `hreflang` | Omitted unless Spanish is approved for release, an approved absolute base URL exists, and an approved distinct-Spanish-URL strategy exists; never a constructed `/es` path |
| robots | Unpublished product HTML contains `<meta name="robots" content="noindex">`; a published page must not |
| analytics / structured data | Never added |

The runtime metadata application and the static head resolve from the same `PageMetadata` keys; no
second copy source is introduced.

## Unpublished guard

While a product is unpublished:

- its HTML is `noindex`;
- no landing card links to it (FR-062);
- no sibling navigation links to it (FR-060);
- its entry is not promoted in `robots.txt` or a sitemap (no sitemap is introduced).

Publishing is a deliberate content task that flips the catalog state, removes `noindex`, and enables
links. The routing contract test compares the static HTML with the catalog so the guard cannot drift.

## Direct-visit behavior

- Loading a published product URL directly renders the page with its own H1 and metadata.
- Loading the URL of an unpublished product is allowed in development but is not a published state;
  it must not be linked or indexed and, if a review build renders it, it must offer a route back to
  the portfolio and remain `noindex`.
- An unknown product URL renders the not-found page; it does not render a product shell (FR-012/FR-065,
  AC-009). Host delivery of unknown paths remains a DEF-03 manual release check, not a claim of this
  static contract.
- The not-found page offers a link back to the portfolio (FR-065).

## Indexability boundary

Static HTML entry points provide crawlable titles and metadata, but the page body is
client-rendered. This is **not** evidence that AC-049 is satisfied. The indexability gate remains
blocked by DEF-01 and must be demonstrated under an approved approach before release. No sitemap,
`robots.txt` content, structured data, or prerendering change is introduced here.

## Verification obligations

Automated:

- Exactly one HTML entry per URL and exactly one entry module per HTML.
- Vite inputs include all four documents.
- Each product HTML maps to the matching product id and path.
- Unpublished pages contain `noindex`; no landing/sibling link exists to them.
- No client `pathname` router and no new dependency.
- Static head rules (one title, no pending description/share/canonical/hreflang).

Manual:

- `npm run dev` direct visits to all URLs; unknown path shows the not-found page.
- `npm run build` and inspect `dist/` for the four documents and correct asset paths.
- Confirm host 404 delivery when hosting is selected (DEF-03); record the host behavior before
  claiming AC-009 at release.
