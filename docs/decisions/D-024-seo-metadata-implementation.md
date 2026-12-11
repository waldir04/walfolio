# D-024: SEO and Social-Sharing Metadata Implementation

| Field | Value |
| --- | --- |
| Status | Implemented (SEO-OD-01–SEO-OD-05 recorded) |
| Date | 2026-12-11 |
| Owner | Walfolio owner (approval references SEO-OD-01–SEO-OD-05) |
| Related | D-010; D-017; D-018; `src/shared/config/site.ts`; `src/shared/seo/` |

## Context

D-017 approved the bilingual URL pairs, the static prerender strategy, and the requirement that
published pages expose reciprocal `hreflang` with English as `x-default`. The implementation still
carried pending metadata records, a hand-written `robots` field, no absolute origin, no share
records, and a client-only head applier that could diverge from the prerendered head.

Spec 021 records the owner decisions: SEO-OD-01 (condense approved visible copy), SEO-OD-02
(approved origin `https://walfolio.waldir04.workers.dev`), SEO-OD-03 (indexability of the published
pairs), and SEO-OD-04 (reuse of approved assets for 1200×630 share images). Per-page/locale
share-image alt approval was kept as a separate owner input and was subsequently approved as
SEO-OD-05 on 2026-12-11 (see Approval Update).

This record documents how those decisions are implemented. No product scope, visual design,
dependency, route, or hosting configuration changes. Spec 021's planning artifacts are retained
under `specs/021-seo-social-foundation/` as the feature record; this ADR is the durable architecture
record.

## Decisions

1. **One record source** — `src/shared/config/site.ts` remains the authoritative metadata record and
   URL-pair module. Each published page/locale record carries `pairId`, `path`, an approved
   `titleKey`/`descriptionKey`, an optional share record, and an approval reference. The record no
   longer stores a `robots` field.
2. **Derived pair-level indexability** — `resolveRobots` in `src/shared/seo/model/indexability.ts`
   returns one directive for both locales. Preview pairs, the not-found pair, an unpublished
   product, a missing SEO-OD-03 approval, a pending record, or an unresolved title/description on
   either locale produce `noindex`.
3. **One pure resolver** — `resolvePageSeo` returns `lang`, `title`, `description`, `robots`,
   `canonical`, `alternates`, `openGraph`, and `structuredData`. Guards are atomic: no approved
   origin suppresses every absolute URL; a missing share image or missing alt approval suppresses
   the whole Open Graph record; `noindex` suppresses canonical, alternates, Open Graph and
   URL-bearing JSON-LD.
4. **One head emission path** — `scripts/prerender.ts` and the client applier
   `src/shared/seo/ui/documentHead.ts` both consume `resolvePageSeo`. Both remove every managed tag
   before re-adding it, so initial and hydrated heads are identical and repeated application is
   idempotent. JSON-LD is serialized with `JSON.stringify` and `<` escaped to `\u003c`.
5. **Minimal structured data** — Home emits one `WebSite` and one `Person`; each published product
   emits one `SoftwareApplication`. Allowed properties are limited to approved facts. Email, offers,
   price, availability, rating, review, category and operating system are omitted.
6. **Generated site files** — `src/shared/seo/model/siteFiles.ts` builds `robots.txt` and
   `sitemap.xml` from the same resolved indexable records. The sitemap contains exactly the six
   published URLs in D-017 pair order with reciprocal `xhtml:link` alternates and no fabricated
   metadata. `robots.txt` allows crawling, disallows `/preview` and `/es/preview`, and references
   the sitemap only under the approved origin.
7. **Build-time release gate** — `scripts/verify-seo.ts` runs after prerender in the canonical
   `build` script. It fails on any pending, duplicated, contradictory, preview-leaking or fabricated
   value, on a missing/incorrectly sized share asset, and on a missing per-page/locale alt approval.
   `scripts/check-dist.mjs` adds structural presence checks for the two site files.
8. **Share assets** — Five committed 1200×630 JPEG derivatives under `public/og/` reuse approved
   assets per SEO-OD-04. SEO-OD-05 records the owner's 2026-12-11 approval of the final
   per-page/locale share-image alt text in both catalogues. Open Graph is emitted only when the
   image, its dimensions, its alt key and that alt approval are all present.

## Consequences

- Titles, descriptions, robots, canonical, `hreflang`, Open Graph and JSON-LD all derive from one
  record set; there is no second route or metadata list to drift.
- `npm run build` includes SEO generation and verification. With SEO-OD-05 recorded it passes;
  withdrawal of any alt approval suppresses the affected Open Graph record and fails the build with
  a named release blocker. That failure is the intended release gate, not a test to bypass.
- Withholding a pair makes both locales `noindex`, removes its canonical and Open Graph, and drops
  it from the sitemap without any code change.
- The semantic audit over all six published documents passes; no visual, token or content change
  was required.
- No dependency, router, SSG tool, i18n library, backend, analytics or tracking is added.

## References

- `specs/021-seo-social-foundation/` specification, plan, tasks, and contracts
- `README.md` canonical build and verification flow
- `docs/decisions/D-010-full-bilingual-parity.md`,
  `docs/decisions/D-017-bilingual-urls-and-prerendering.md`,
  `docs/decisions/D-018-home-product-status-and-publication.md`
- `.specify/memory/constitution.md` Principles IV, VII, X, XI, XII, XIV, XV

## Approval Update (2026-12-11)

The owner approved the final share-image alt text as SEO-OD-05:

- Home: `Waldir, frontend developer.` / `Waldir, desarrollador frontend.`
- Walday: `Walday, home screen with the agenda and tasks.` /
  `Walday, pantalla de inicio con la agenda y las tareas.`
- Walplay: `Walplay, home screen with movies and TV shows.` /
  `Walplay, pantalla de inicio con películas y series.`
