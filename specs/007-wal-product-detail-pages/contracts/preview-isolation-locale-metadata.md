# Contract: Preview Isolation, Bilingual URLs, and Metadata

**Feature**: `specs/007-wal-product-detail-pages/` | **Date**: 2026-12-03

## Preview/production separation

Build graph:
- Production build inputs include the English and Spanish published documents: `index.html`,
  `es/index.html`, `products/walday/index.html`, `es/products/walday/index.html`,
  `products/walplay/index.html`, `es/products/walplay/index.html`, `404.html`, and `es/404.html`.
- Preview documents (`preview.html`, `es/preview.html`, `preview/products/walday/index.html`,
  `es/preview/products/walday/index.html`, `preview/products/walplay/index.html`,
  `es/preview/products/walplay/index.html`) and `src/preview/**` are not production inputs and do not
  appear in `dist/`.
- No production module imports `@/preview`, `src/preview`, `/preview/`, preview assets, preview
  content, review overrides, or test fixtures.
- Production components must not contain preview-only text, placeholder images, review markers,
  provisional labels, or mock content.
- A provisional placeholder fails closed in production: it renders nothing visible (or no region),
  never a mock image or provisional copy.

Preview graph:
- Preview may import production public APIs (page foundation, section components, tokens,
  presenters) so review matches the intended production composition.
- Preview content carries no `approval` or `approvalReference` fields and no `source: 'approved'`.
- Preview assets use `source: 'preview'` and are rendered only under `import.meta.env.DEV`.
- Preview metadata is pending, preview-labelled, and `noindex`.
- Preview content is never evidence of finished product functionality or owner approval.

Contract enforcement:
- Source import tests over production modules.
- Vite input tests.
- Rendered production output tests: zero preview assets, markers, banners, and provisional strings.
- Rendered preview tests: banner present, preview assets present, every section present, both
  locales complete.
- Build-output check that preview assets/documents are absent from `dist/`.

## Bilingual URLs and locale

- English uses root paths; Spanish uses the `/es/` prefix:
  - `/` ↔ `/es/`
  - `/products/{product}` ↔ `/es/products/{product}`
  - `/preview.html` ↔ `/es/preview.html`
  - `/preview/products/{product}/` ↔ `/es/preview/products/{product}/`
- The URL determines the rendered locale. A stored preference, if any, is not authoritative and
  MUST NOT override the requested URL.
- The language selector is a real link to the paired URL and preserves the in-page fragment.
- No auto-redirect based on storage or browser language is performed.
- The English and Spanish documents are separate static entries; production pages are prerendered
  with their locale content and metadata.
- No `/es` path is constructed outside the approved URL pairs; no language query parameter or hash
  is used.
- No cookie, server, account, or backend persistence is required.

## Metadata

Production:
- Each approved published English and Spanish URL has a unique, meaningful title and description
  for its locale; the copy matches visible page content.
- Pending pages remain `noindex`, emit no fabricated description, and are not treated as satisfying
  the unique-metadata requirement. Unpublished product pages are not linked from the production Home
  Page.
- Once an approved absolute base URL exists, each URL emits one self-referencing canonical and
  reciprocal `hreflang` links for `en`, `es`, and `x-default` (English). No placeholder domain is
  emitted; canonical/`hreflang` stay suppressed without the base URL.
- Document language, title, description, share metadata, canonical, and `hreflang` follow the URL's
  locale and do not leak or remain stale from the other locale.

Preview:
- Metadata is pending, preview-labelled, `noindex`, and excluded from production. Preview documents
  do not emit production canonical or `hreflang`.
- Preview metadata is not treated as approved or publishable.

## Acceptance evidence

- `bilingual-routing.test.tsx`: `/` is English, `/es/` is Spanish, language links reach the paired
  URL and preserve the fragment, no stored preference overrides the URL, and no auto-redirect occurs.
- `prerender.contract.test.ts`: published English/Spanish documents contain locale content and
  metadata in the prerendered HTML and hydrate without a locale mismatch.
- `preview-isolation.contract.test.ts`: production import graph, Vite inputs, preview metadata,
  no approval state in preview models, no fixture imports, preview stored asset guarded by `DEV`,
  and both English/`/es/` preview documents excluded from production.
- `production-gating.contract.test.tsx`: no preview assets/markers/copy in production rendering.
- `routing.contract.test.ts`: English/Spanish production and preview documents exist, map to their
  entries, and preview documents are absent from production build inputs.
- `document.test.ts` / metadata tests: per-URL title/description/language, `noindex`, no
  canonical/`hreflang` without a base URL, and reciprocal `en`/`es`/`x-default` with an approved base
  URL.
- Build check: `dist/` contains the prerendered published English/Spanish documents and no preview
  documents or preview-named assets.
