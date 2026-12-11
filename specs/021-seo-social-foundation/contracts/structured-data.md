# Contract: Structured Data (JSON-LD)

**Feature**: `021-seo-social-foundation`

JSON-LD is limited to the three approved types and to facts present in approved visible content or
approved identity records. Every node is a standalone `<script type="application/ld+json">` in the
prerendered head and in the hydrated head.

## 1. Allowed mapping

| Page | Nodes |
| --- | --- |
| Home, both locales | one `WebSite`, one `Person` |
| Each published product page, both locales | one `SoftwareApplication` |
| Not-found, preview, noindex or pending pages | none |

No other page or locale emits JSON-LD.

## 2. `WebSite`

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Walfolio",
  "url": "https://walfolio.waldir04.workers.dev/",
  "inLanguage": "en"
}
```

Rules:

- `name` is the approved brand (`header.brand`).
- `url` is the absolute approved page origin, emitted only when the origin is approved.
- `inLanguage` is `en` or `es` matching the page.
- No `description`, `publisher`, `potentialAction`, `SearchAction` or other property is added.

## 3. `Person`

```json
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Waldir",
  "jobTitle": "Frontend Developer",
  "url": "https://walfolio.waldir04.workers.dev/",
  "sameAs": [
    "https://www.linkedin.com/in/waldirmartinez",
    "https://github.com/waldir04"
  ]
}
```

Rules:

- `name` and `jobTitle` come from approved visible content/catalogue records.
- `url` is the approved personal site origin, emitted only with an approved origin.
- `sameAs` contains only `contactDestinations` profile URLs with `kind === 'profile'`, in approved
  order (LinkedIn, GitHub).
- Email, telephone, address, image, alumni, award and employer properties are omitted.
- Contact details are not published in structured data even though direct contact links are
  visible on the page (FR-053).

## 4. `SoftwareApplication`

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Walday",
  "description": "<approved product summary>",
  "url": "https://walfolio.waldir04.workers.dev/products/walday",
  "inLanguage": "en"
}
```

Rules:

- Emitted only for a published product with an approved name and description.
- `description` is the approved summary/introduction for that locale.
- `url` is the approved absolute product URL, emitted only with an approved origin.
- `applicationCategory`, `operatingSystem`, `browserRequirements`, `softwareVersion`, `offers`,
  `price`, `availability`, `aggregateRating`, `review`, `rating` and download/install properties are
  omitted.
- The node must not imply a release, installation, download, price or availability state.

## 5. Validation

`verify-seo.ts` and the structured-data contract test must:

1. Parse every emitted script with `JSON.parse`.
2. Confirm `@context === "https://schema.org"`.
3. Confirm the `@type` set equals the mapping for that page.
4. Reject any forbidden property at any depth:
   `aggregateRating`, `review`, `rating`, `offers`, `price`, `availability`, `priceCurrency`,
   `installUrl`, `downloadUrl`.
5. Confirm every URL is absolute and starts with the approved origin.
6. Confirm `inLanguage` matches the page locale.
7. Confirm the visible name/description/jobTitle values match the approved catalogue values.

Any mismatch fails the build with the page, locale and property named.
