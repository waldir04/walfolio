# Contract: Published Document Head (favicon and browser identity)

Scope: every published Walfolio document in both locales, including the not-found documents. This
contract covers only the favicon and theme color; existing title, description, canonical, hreflang,
share, and robots behavior is unchanged.

## Required head tags

Each document MUST contain exactly one of each:

```html
<link rel="icon" href="/logo.svg" type="image/svg+xml" />
<meta name="theme-color" content="#0B1215" />
```

Rules:

- `href` is root-absolute (`/logo.svg`) so it resolves from `/`, `/es/`, nested product URLs, and
  the 404 document served for unknown paths.
- The `type` is `image/svg+xml`; no alternate format is required.
- The theme color is exactly `#0B1215` in both locales and on the not-found document.
- No `apple-touch-icon`, `mask-icon`, manifest, or raster icon is added; no such asset is approved.
- No new logo, wordmark, favicon variant, or brand identity is introduced.
- Preview and development shells are not part of this contract and remain non-public.

## Documents in scope

| Document | Locale | Prerendered | Robots |
| --- | --- | --- | --- |
| `index.html` | en | yes | index |
| `es/index.html` | es | yes | index |
| `products/walday/index.html` | en | yes | per page metadata |
| `es/products/walday/index.html` | es | yes | per page metadata |
| `products/walplay/index.html` | en | yes | per page metadata |
| `es/products/walplay/index.html` | es | yes | per page metadata |
| `404.html` | en | no | noindex |
| `es/404.html` | es | no | noindex |

## Asset contract

| Check | Requirement |
| --- | --- |
| Source | `public/logo.svg` exists and is unchanged from the owner-supplied mark. |
| Identity | 32 × 32 SVG, `#0B1215` background, `#34D399` W mark, `aria-label="Walfolio"`. |
| Build output | `dist/logo.svg` exists after `vite build`. |
| No failed request | Every required document references the asset with the root-absolute URL. |

## Build verification

`scripts/check-dist.mjs` MUST fail the build when:

- `dist/logo.svg` is missing.
- A required document is missing exactly one approved icon link.
- A required document is missing exactly one theme-color meta with `#0B1215`.
- A required document contains an unapproved icon variant (for example an apple-touch or mask icon).

This is verification of the published artifact, not a new CI gate. The existing published-document,
prerender, language, and preview-exclusion checks remain in force.

## Unchanged metadata

- Title and description resolution and localization are unchanged.
- Canonical and `hreflang` emission rules and the base-URL gate are unchanged.
- Share metadata behavior is unchanged.
- The not-found document remains `noindex`.
- No canonical, hreflang, description, share, structured-data, analytics, or tracking tag is added
  by this feature.
