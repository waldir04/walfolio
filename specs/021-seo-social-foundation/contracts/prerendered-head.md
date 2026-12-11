# Contract: Prerendered and Hydrated Document Head

**Feature**: `021-seo-social-foundation`

## 1. Managed tags

Only these tags are managed by this feature. They are removed before each emission so hydration and
repeated application are idempotent:

- `<meta name="description">`
- `<meta name="robots">`
- `<link rel="canonical">`
- `<link rel="alternate" hreflang="...">`
- `<meta property="og:*">`
- `<script type="application/ld+json">`

Unmanaged tags (`charset`, `viewport`, favicon, `theme-color`, asset tags) are preserved exactly
once.

## 2. Emission order

For an indexable page with all approvals:

```html
<meta name="robots" content="index, follow" />
<meta name="description" content="<approved description>" />
<link rel="canonical" href="<absolute canonical>" />
<link rel="alternate" hreflang="en" href="<absolute English URL>" />
<link rel="alternate" hreflang="es" href="<absolute Spanish URL>" />
<link rel="alternate" hreflang="x-default" href="<absolute English URL>" />
<meta property="og:title" content="<approved title>" />
<meta property="og:description" content="<approved description>" />
<meta property="og:type" content="website" />
<meta property="og:url" content="<absolute canonical>" />
<meta property="og:image" content="<absolute image URL>" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="<approved alt>" />
<meta property="og:locale" content="en_US" />
<meta property="og:locale:alternate" content="es_ES" />
<script type="application/ld+json">{...}</script>
```

The Spanish page uses `og:locale="es_ES"` and `og:locale:alternate="en_US"`. Order within the head
is deterministic but not semantically significant; the verifier compares values, not order.

## 3. Non-indexable and pending pages

- `robots` is always present and is `noindex`.
- No canonical, alternate, Open Graph or URL-bearing JSON-LD.
- A description is emitted only when an approved record exists; a pending record emits none.
- The document title remains present: the approved title or the explicit pending fallback.
- Preview documents receive no production metadata injection at all and never enter `dist/`.

## 4. Initial HTML and hydration parity

Given the same record, locale and origin:

```text
managedMetadata(prerenderedHead) === managedMetadata(hydratedHead)
```

- The prerender script resolves through the same `resolvePageSeo` function as the client.
- Hydration removes managed tags and re-inserts the resolved values.
- Strict Mode double effects must not duplicate tags.
- The prerendered body remains inside `<div id="root" data-prerendered="true">` and is not replaced.

## 5. Escaping

- Text and attribute values escape `&`, `<`, `>`, `"`.
- JSON-LD uses `JSON.stringify` and replaces `<` with `\u003c` so `</script>` cannot terminate the
  script element.
- JSON-LD must parse with `JSON.parse` after extraction.
- No user-supplied or runtime data is injected into the head.

## 6. Locale rules

| URL | `lang` | `og:locale` | `og:locale:alternate` |
| --- | --- | --- | --- |
| `/`, `/products/*` | `en` | `en_US` | `es_ES` |
| `/es/`, `/es/products/*` | `es` | `es_ES` | `en_US` |
| `/404.html` | `en` | not emitted | not emitted |
| `/es/404.html` | `es` | not emitted | not emitted |

The URL, never a stored preference, determines the locale.

## 7. Guards

| Condition | Required output |
| --- | --- |
| Origin `null` | Zero canonical and zero alternates; no absolute OG/JSON-LD URL. |
| Record pending | No description, no Open Graph, no URL-bearing JSON-LD. |
| Share image or alt not approved | No Open Graph tags at all. |
| Robots `noindex` | No canonical, alternates, Open Graph or URL-bearing JSON-LD. |
| Preview page | No production injection; not built. |
| Both locales must agree | Pair-level robots; a one-sided pair is `noindex` in both locales. |
