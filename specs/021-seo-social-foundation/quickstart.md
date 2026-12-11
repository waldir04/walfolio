# Quickstart: SEO and Social-Sharing Validation

**Feature**: `021-seo-social-foundation`

This guide validates the built site, not the design. It assumes the available owner approvals:
SEO-OD-01 (copy source), SEO-OD-02 (origin), SEO-OD-03 (indexability), SEO-OD-04 (share-asset
reuse) and SEO-OD-05 (per-page/locale share-image alt text). Open Graph is emitted and the release
verification passes; withdrawing an approval re-blocks it.

## 1. Prerequisites

- Node.js 26 LTS (`cat .nvmrc`, `node --version`).
- Dependencies installed with `npm ci`.
- No uncommitted unrelated changes; the release check reads the real records.

## 2. Quality gates

Run from the repository root:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected:

- All commands exit `0` with no warnings.
- `npm run build` runs Vite, prerendering, SEO verification and the post-build check.
- The build fails if a record is pending, duplicated, missing an approval, missing a share asset, or
  missing per-page/locale alt approval. That failure is the intended release gate, not a test
  failure to bypass.

## 3. Unit and contract checks

```bash
npx vitest run src/test/seo-records.contract.test.ts
npx vitest run src/test/seo-head.contract.test.ts
npx vitest run src/test/seo-structured-data.contract.test.ts
npx vitest run src/test/seo-site-files.contract.test.ts
npx vitest run src/test/seo-semantics.contract.test.ts
```

Expected outcomes:

| Suite | Proves |
| --- | --- |
| `seo-records` | Six approved records, unique titles/descriptions, EN/ES parity, valid approval references. |
| `seo-head` | Guard behavior, canonical/alternate generation, OG atomicity, prerender/client equality, idempotency. |
| `seo-structured-data` | Allowed types only, valid JSON, required facts, forbidden claims absent. |
| `seo-site-files` | Exact sitemap set, deterministic order, robots policy, exclusion of preview/not-found/noindex. |
| `seo-semantics` | One `h1`, ordered headings, one main, labelled nav/footer, descriptive links, URL-matching `lang`. |

## 4. Inspect the built head

After a successful build:

```bash
rg -n 'canonical|hreflang|og:|ld\+json|name="robots"|name="description"' dist/index.html
rg -n 'canonical|hreflang|og:|ld\+json|name="robots"|name="description"' dist/es/index.html
rg -n 'canonical|hreflang|og:|ld\+json|name="robots"|name="description"' dist/products/walday/index.html
```

For each published document, confirm:

- exactly one `<title>`, one description, one robots meta, one canonical, three `hreflang` links,
  the complete Open Graph set and the allowed JSON-LD;
- `lang` matches the URL locale;
- canonical equals the Open Graph URL and is absolute;
- the Spanish page's `og:locale`/`og:locale:alternate` are reversed from English;
- no duplicate managed tags.

Also confirm the not-found documents:

```bash
rg -n 'name="robots"|canonical|hreflang|og:|ld\+json' dist/404.html dist/es/404.html
```

Expected: exactly `noindex`, no canonical, no alternates, no Open Graph, no JSON-LD.

## 5. Inspect the generated site files

```bash
cat dist/robots.txt
cat dist/sitemap.xml
```

Expected `robots.txt`:

- `User-agent: *`, `Allow: /`;
- `Disallow: /preview` and `Disallow: /es/preview`;
- one `Sitemap:` line with the approved absolute origin.

Expected `sitemap.xml`:

- exactly six `<url>` entries in the documented order;
- absolute `<loc>` values for `/`, `/es/`, both Walday URLs and both Walplay URLs;
- alternates identical to each page's `hreflang`;
- no preview, not-found, noindex, unpublished or duplicate URL;
- no `lastmod`, `changefreq` or `priority`.

## 6. Fetch without JavaScript

Serve the build and request documents with a plain HTTP client:

```bash
npx vite preview --port 4173
curl -s http://localhost:4173/products/walday | rg -n 'title|description|robots|canonical|hreflang|og:|ld\+json'
curl -s http://localhost:4173/es/products/walday | rg -n 'title|description|robots|canonical|hreflang|og:|ld\+json'
```

Expected: the complete metadata for each locale is in the initial response. No script execution is
needed. The values match the built files inspected in step 4.

## 7. Share-image checks

List and measure the committed files:

```bash
ls -l public/og
```

For each file:

- exists at the path referenced by the share record;
- is a valid JPEG/PNG readable by the build verifier;
- reports `1200×630`;
- has a recorded source, rights statement and image approval;
- has an approved locale alt string before the release build can pass.

Do not substitute a generated, placeholder or unapproved image to make the build pass.

## 8. Semantic and accessibility checks

```bash
npx vitest run src/test/seo-semantics.contract.test.ts
npx vitest run src/test/accessibility.test.tsx
```

Expected: one visible `h1` per page, no skipped heading levels, one `main`, labelled `nav` and
`footer` landmarks, descriptive link names, and `lang` matching the URL. Automated checks do not
replace manual keyboard and focus verification for affected journeys.

## 9. Negative checks (must fail)

Temporarily, in an isolated branch or test fixture only, verify the gate rejects:

- an origin set to `null` while a canonical is expected;
- a pending description on an indexable pair;
- the same title on two pages;
- an English-only approved pair;
- a share record without alt approval;
- a preview URL in the sitemap;
- a canonical on a `noindex` page;
- a `rating`, `offers` or `availability` property in JSON-LD;
- a relative `og:image` or sitemap location.

Restore the record immediately; do not commit the modified fixtures as a workaround.

## 10. Release report

The release check must report:

- zero unresolved blockers for titles, descriptions, parity, robots, canonical/alternates, Open
  Graph, sitemap, robots.txt, JSON-LD and semantic structure;
- the per-page/locale alt approval status;
- the exact checks that ran, not inferred results.

If an alt approval is later withdrawn, the feature remains implemented but the release is blocked.
Report that state explicitly rather than weakening the check or publishing without Open Graph.
