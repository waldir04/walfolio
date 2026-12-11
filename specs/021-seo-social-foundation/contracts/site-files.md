# Contract: `robots.txt` and `sitemap.xml`

**Feature**: `021-seo-social-foundation`

Both files are generated at build time from the same resolved records as the page metadata. They are
written to the output root and served as static assets. No manual copy exists.

## 1. `robots.txt`

When the origin is approved:

```text
User-agent: *
Allow: /
Disallow: /preview
Disallow: /es/preview

Sitemap: https://walfolio.waldir04.workers.dev/sitemap.xml
```

Rules:

- `Disallow: /preview` covers `/preview.html` and `/preview/products/...`.
- `Disallow: /es/preview` covers the Spanish preview prefix.
- The `Sitemap` line is present only when `baseUrl` is approved and uses the absolute origin.
- No other `Disallow`, `Allow`, `Crawl-delay` or user-agent group is emitted.
- No preview, not-found, noindex or unpublished URL is presented as indexable.
- Trailing newline is present.

If the origin is withdrawn, the file is `User-agent: *\nAllow: /\nDisallow: /preview\nDisallow: /es/preview\n`
without a `Sitemap` line, and the release check fails.

## 2. `sitemap.xml`

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>https://walfolio.waldir04.workers.dev/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="https://walfolio.waldir04.workers.dev/"/>
    <xhtml:link rel="alternate" hreflang="es" href="https://walfolio.waldir04.workers.dev/es/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://walfolio.waldir04.workers.dev/"/>
  </url>
  <!-- one <url> per indexable page/locale -->
</urlset>
```

Required entry set and order:

1. `/`
2. `/es/`
3. `/products/walday`
4. `/es/products/walday`
5. `/products/walplay`
6. `/es/products/walplay`

Entry rules:

- Exactly one `<loc>` per entry.
- Every `<loc>` is absolute and matches the page canonical exactly.
- Every alternate set matches the page's `hreflang` links exactly; `x-default` is the English URL.
- No `<lastmod>`, `<changefreq>` or `<priority>`.
- No duplicate, preview, not-found, noindex, unpublished or trailing-slash variant of a product URL.
- XML escapes `&`, `<`, `>` and `"` in attribute values.
- Deterministic order and formatting; a stable diff reflects only real record changes.

If the origin is unapproved, generation fails loudly and writes no sitemap. A relative, placeholder
or guessed location is never emitted.

## 3. Build sequence

```text
vite build
node scripts/prerender.ts        # pages + robots.txt + sitemap.xml
node scripts/verify-seo.ts       # consistency, approval and artifact checks
node scripts/check-dist.mjs      # structural document and preview-isolation checks
```

`verify-seo.ts` fails when:

- the sitemap or robots file is absent;
- an entry does not match a resolved indexable record;
- a preview, not-found, noindex or unpublished route appears;
- an alternate set disagrees with the page `hreflang`;
- the robots sitemap reference is absent while the origin is approved;
- a share asset is missing or not 1200×630;
- a per-page/locale alt approval is missing.

The failure message names the record and the missing approval; it never invents a replacement value.
