# Contract: SEO Records and Resolution

**Feature**: `021-seo-social-foundation`

This contract defines the record input and the resolved head output. It is consumed by the
prerender pipeline, the client metadata effect and the build verifier.

## 1. Record input

```ts
type Locale = 'en' | 'es';
type RobotsDirective = 'index' | 'noindex';

type UrlPair = {
  readonly id: UrlPairId;
  readonly enPath: string;
  readonly esPath: string;
  readonly preview: boolean;
};

type ShareImageRecord = {
  readonly src: string;                  // "/og/<file>"
  readonly width: 1200;
  readonly height: 630;
  readonly source: string;               // approved source asset
  readonly rights: string;               // non-empty
  readonly imageApprovalReference: string;
  readonly altKey: TranslationKey | null;
  readonly altApprovalReference: string | null;
};

type PageMetadataShare = {
  readonly titleKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
  readonly image: ShareImageRecord;
};

type PendingPageMetadata = {
  readonly status: 'pending';
  readonly pairId: UrlPairId;
  readonly path: string;
  readonly titleKey: TranslationKey;
  readonly descriptionKey: null;
  readonly share: null;
  readonly approvalReference: null;
};

type ApprovedPageMetadata = {
  readonly status: 'approved';
  readonly pairId: UrlPairId;
  readonly path: string;
  readonly titleKey: TranslationKey;
  readonly descriptionKey: TranslationKey;
  readonly share: PageMetadataShare | null;
  readonly approvalReference: string;
};

type PageMetadata = PendingPageMetadata | ApprovedPageMetadata;
```

## 2. Input invariants

- `path` equals `pathForLocale(getUrlPair(pairId), localeOfRecord)`.
- `pairId` is one of `home`, `walday`, `walplay`, `notFound`.
- An approved record has a non-empty `approvalReference`; `SEO-OD-01` for published pages.
- An approved record's title and description keys resolve to non-empty text in that locale.
- `share.image.width === 1200` and `share.image.height === 630`.
- A share image is emittable only when `altKey !== null` and `altApprovalReference` is non-empty.
- `siteConfig.baseUrl` is either `null` or an absolute `https://` origin without a trailing slash.

## 3. Indexability input

```ts
type IndexabilityApproval = {
  readonly approved: boolean;
  readonly approvalReference: 'SEO-OD-03' | null;
};

type IndexabilityInput = {
  readonly pair: UrlPair;
  readonly pairId: 'home' | 'walday' | 'walplay' | 'notFound';
  readonly approval: IndexabilityApproval;
  readonly records: readonly [PageMetadata, PageMetadata]; // en, es
  readonly productPublication: 'published' | 'unpublished' | null;
};
```

`resolveRobots(input): RobotsDirective` returns `index` only when every condition in
`data-model.md` §2 is true. It is the only producer of a robots directive.

## 4. Resolution contract

```ts
type ResolvePageSeoInput = {
  readonly record: PageMetadata;
  readonly locale: Locale;
  readonly messages: Messages;
  readonly origin: string | null;
  readonly alternatesForPair: (pairId: UrlPairId) => readonly AlternateLink[];
  readonly jsonLdForPage: (record: PageMetadata, locale: Locale) => readonly JsonLdRecord[];
};

type ResolvedPageSeo = {
  readonly lang: Locale;
  readonly title: string;
  readonly description: string | null;
  readonly robots: RobotsDirective;
  readonly canonical: string | null;
  readonly alternates: readonly AlternateLink[];
  readonly openGraph: OpenGraphRecord | null;
  readonly structuredData: readonly JsonLdRecord[];
};

resolvePageSeo(input): ResolvedPageSeo
```

Resolution rules:

1. `lang` is the supplied locale.
2. `title` is the resolved title key.
3. `description` is the resolved description key only for an approved record; otherwise `null`.
4. `robots` comes from `resolveRobots`; the record never supplies it.
5. `canonical` is:
   - `null` unless `robots === 'index'` and `origin !== null`;
   - otherwise `<origin><path>` with `/` preserved for the homepage and no trailing slash added to
     product paths.
6. `alternates` is:
   - `[]` unless `robots === 'index'` and `origin !== null`;
   - otherwise exactly three links in order `en`, `es`, `x-default`; `x-default` equals the English
     URL.
7. `openGraph` is `null` unless all are true: `robots === 'index'`, record is approved, description
   is present, share is present, share image alt is approved, origin is present. Otherwise the whole
   record is `null`; no partial object is returned.
8. `structuredData` is `[]` unless the page/type mapping is allowed and every required fact is
   approved and (for URL-bearing nodes) the origin is present.
9. Resolution is pure and performs no DOM access.

## 5. Failure behavior

- Unknown translation key, empty translation leaf or unresolved record throws a descriptive error.
- A record whose `pairId` and `path` disagree throws.
- A share image with wrong dimensions throws during validation, not emission.
- A missing origin never throws; it suppresses every absolute URL.
- A missing alt approval never throws; it suppresses `openGraph` and is reported by the release
  verifier.

## 6. Required record outcomes at release

| Pair | Locale | Robots | Canonical | Alternates | Open Graph | JSON-LD |
| --- | --- | --- | --- | --- | --- | --- |
| home | en | index | `<origin>/` | en/es/x-default | complete | WebSite, Person |
| home | es | index | `<origin>/es/` | en/es/x-default | complete | WebSite, Person |
| walday | en | index | `<origin>/products/walday` | en/es/x-default | complete | SoftwareApplication |
| walday | es | index | `<origin>/es/products/walday` | en/es/x-default | complete | SoftwareApplication |
| walplay | en | index | `<origin>/products/walplay` | en/es/x-default | complete | SoftwareApplication |
| walplay | es | index | `<origin>/es/products/walplay` | en/es/x-default | complete | SoftwareApplication |
| notFound | en | noindex | none | none | none | none |
| notFound | es | noindex | none | none | none | none |

If the owner withholds share-image alt approval, the Open Graph column becomes `none` for the
affected records, the release check fails, and the pages remain otherwise resolvable.
