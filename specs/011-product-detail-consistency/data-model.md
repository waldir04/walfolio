# Phase 1 Data Model: Product Detail Consistency and Polish

**Feature**: `specs/011-product-detail-consistency`  
**Date**: 2026-12-07

This feature changes presentation and content data only. It does not add persistence, a backend,
a CMS, authentication, or a new domain aggregate. Existing publication and approval records remain
authoritative.

## 1. Changed content record: `ProjectLink`

Location: `src/pages/product/model/content.ts`

Existing fields remain: `id`, `kind`, `labelKey`, `displayLabelKey`, `href`, `external`,
`newContext`, `lastVerified`, `approval`.

| Field | Type | Change | Rules |
| --- | --- | --- | --- |
| `cardLabelKey` | `TranslationKey \| null` (optional) | New | Visible primary card label. Must resolve in both locales when present. |
| `descriptionKey` | `TranslationKey \| null` (optional) | New | Visible short description. Must resolve in both locales when present. |

### Label and description precedence

1. Card label: `cardLabelKey` → `displayLabelKey` → `labelKey`.
2. Description: `descriptionKey` when present; otherwise no description is rendered.
3. `labelKey` remains the generic kind label used by process artifact links.

### Gating invariants (unchanged)

A production link is renderable only when all are true:

- `approval.status === 'approved'` and `approval.approvalReference` is non-empty.
- `href` is non-null and non-empty after trimming.
- `lastVerified` is non-null.

Pending, destination-less, or unverified records never render. The pending demo record may carry
approved-looking label/description keys but remains unrenderable until a real destination and
approval exist.

### Production records

| Record | `kind` | `cardLabelKey` | `descriptionKey` | Destination | Renders today? |
| --- | --- | --- | --- | --- | --- |
| `walday-link-source` | `source` | `product.linkCards.github.label` | `product.linkCards.github.description` | `https://github.com/waldir04/walday` | Yes |
| `walday-link-demo` | `demo` | `product.linkCards.demo.label` | `product.linkCards.demo.description` | `null` | No (pending) |
| `walplay-link-source` | `source` | `product.linkCards.github.label` | `product.linkCards.github.description` | `https://github.com/waldir04/walplay` | Yes |
| `walplay-link-demo` | `demo` | `product.linkCards.demo.label` | `product.linkCards.demo.description` | `null` | No (pending) |

## 2. Derived view: `ProjectLinkCardView`

Location: `src/pages/product/model/presenters.ts`

| Field | Type | Source |
| --- | --- | --- |
| `id` | `string` | `ProjectLink.id` |
| `kind` | `ProjectLinkKind` | `ProjectLink.kind` |
| `kindLabel` | `string` | `product.linkKinds.<kind>` (generic label, retained for artifacts) |
| `label` | `string` | Existing display label resolution |
| `cardLabel` | `string` | Card label precedence above |
| `description` | `string \| null` | Resolved `descriptionKey` |
| `href` | `string` | Approved non-empty destination |
| `external` | `boolean` | `ProjectLink.external` |
| `newContext` | `boolean` | `ProjectLink.newContext` |
| `lastVerified` | `string` | Approved verification date |
| `icon` | `'github' \| 'link'` | `github` for a GitHub source card, otherwise `link` |
| `projectName` | `string` | Active-locale viewed product name |
| `accessibleName` | `string` | Composed from `cardLabel`, `projectName`, and localized new-context wording |

`ProjectLinkView` remains available for generic link buttons and process artifacts. `ProjectLinkRow`
gains the same card fields for `status: 'link'`; the `status: 'example'` row keeps `kindLabel`,
`label`, and `marker`, and adds the card shell fields needed for a non-link preview card.

## 3. Changed product content: `ProductDetailContent`

Location: `src/pages/product/model/content.ts`

| Field | Current Walday | Change | Walplay |
| --- | --- | --- | --- |
| `processIntro` | `null` | Approved `walday.process.intro` copy | Unchanged |
| `ecosystem` | `null` | Approved `walday.ecosystem` copy | Unchanged |
| `galleryPresentation` | `'fit'` | `'width-scroll-zoom'` | Unchanged `'width-scroll-zoom'` |
| `links` | Source + pending demo | Add `cardLabelKey`/`descriptionKey` | Same field additions; strings/destinations unchanged |

All other content fields, screenshots, sequences, process stages, evidence, metadata, and approval
references remain unchanged.

## 4. Ecosystem region view

Location: `src/pages/product/model/pageView.ts` and `ProductSiblingNav.tsx`

| Field | Type | Resolution |
| --- | --- | --- |
| `heading` | `string` | Existing `product.siblingHeading` |
| `ecosystem` | `string \| null` | Approved `ProductDetailContent.ecosystem` copy |
| `link` | `LinkView \| null` | Existing `getPublishedSibling`; only when published |

Rules:

- The section renders when `ecosystem !== null` or `link !== null`.
- Current state: both products are unpublished, so both pages render copy only.
- No link to the current product and no link to an unpublished product.
- Ecosystem copy is a localized string; the renderer splits on blank lines into paragraph blocks.
- Walplay's copy strings remain unchanged even though its paragraph markup is normalized.
- Walfolio remains the portfolio layer, not a third product destination.

## 5. Process introduction view

Location: `ProductProcess.tsx`, fed by `ProductPageView.processIntro`.

| Field | Type | Rules |
| --- | --- | --- |
| `intro` | `string \| null` | Approved localized copy; `null` omits the introduction |
| `items` | `readonly ProcessItemView[]` | Existing approved stages, order, titles, bodies unchanged |

Derived rendering:

- Split `intro` on two or more newlines, trim each block, and drop empty blocks.
- Replace the current single `<p data-process-intro="true">` with a wrapper carrying
  `data-process-intro="true"` before the `<ol>`.
- Render each block as a `<p>`; no block is collapsed or invented.
- Walplay's existing paragraphs and stages remain the same strings in the same order; only the
  paragraph markup is normalized.

## 6. Gallery and viewer state

Location: `src/pages/product/model/content.ts`, `pageView.ts`, and
`src/features/product-gallery/`.

No new state is introduced. The existing `Viewer state` is reused:

| State | Type | Reset/restore rule |
| --- | --- | --- |
| Open | `boolean` | Native `<dialog>` modal |
| Image index | `number` | Clamped to available images |
| Zoom | `1 \| 2 \| 3` | Reset to `1` when the image id changes and when the viewer reopens |
| Scroll region | DOM element | Focusable; internal scrolling only |
| Opener | `HTMLElement \| null` | Focus returns on close or Escape |
| Saved background scroll | `number` | Restored on close |

Presentation selection:

| Product | `galleryPresentation` | User-visible mode |
| --- | --- | --- |
| Walday | `width-scroll-zoom` | Width-fit, internal vertical scroll, 100/200/300% zoom, return-to-fit |
| Walplay | `width-scroll-zoom` | Unchanged |
| Preview | `fit` (existing) | Unchanged |

## 7. Localization keys

Location: `src/shared/i18n/en.ts`, `src/shared/i18n/es.ts`

| Key | English | Spanish | Status |
| --- | --- | --- | --- |
| `product.linkCards.github.label` | GitHub | GitHub | Approved |
| `product.linkCards.github.description` | Explore the source code and development history. | Explora el código fuente y el historial de desarrollo. | Approved |
| `product.linkCards.demo.label` | Live Demo | Demo en vivo | Approved; dormant until a real demo exists |
| `product.linkCards.demo.description` | Explore the deployed application. | Explora la aplicación desplegada. | Approved; dormant until a real demo exists |
| `walday.process.intro` | Approved §8.2 English | Approved §8.2 Spanish | Approved 2026-12-07 |
| `walday.ecosystem` | Approved §8.3 English | Approved §8.3 Spanish | Approved 2026-12-07 |

Requirements:

- Every new English leaf has a Spanish leaf with equivalent meaning.
- Every new Spanish leaf is listed in `approvedSpanishStructuralKeys`.
- The translation-inventory fallback snapshot gains no new key.
- "GitHub" remains untranslated.
- No component contains user-facing copy.

## 8. Invariants

1. **Publication**: `products` entries remain `unpublished`; metadata remains `pending`/`noindex`.
2. **Demo honesty**: no demo card, disabled card, placeholder, or "coming soon" destination renders.
3. **Ecosystem honesty**: no self-link, no unpublished-project link, no invented product.
4. **Content preservation**: Walplay's approved ecosystem/process strings, all process stages, all
   screenshots, gallery order, and Masonry composition remain unchanged.
5. **Single interaction**: each card has exactly one link and no nested interactive control.
6. **Safe external links**: new-context external links use `target="_blank"` and
   `rel="noopener noreferrer"`.
7. **Locale parity**: no new visible string falls back to English in Spanish.
8. **No new dependencies or tokens**: no package, build, API, or design-token change.
