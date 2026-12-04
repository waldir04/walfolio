# Pre-Change Audit: Walday Product Detail — Production Content Update

**Feature**: `009-walday-production-content`  
**Date**: 2026-12-04  
**Scope**: FR-001 / FR-002 pre-change audit. This document records findings; it does not approve
content or resolve discrepancies by invention.

## 1. Repository posture

- No Walday application source exists in this repository. `docs/content/walday-content-v1.md` v1.1
  is the owner-validated architecture and editorial reference; any discrepancy discovered during
  implementation is reported, never resolved by inventing components or claims.
- The application is a single static React/Vite multi-page build at the repository root. The
  approved stack is unchanged; this feature adds no dependency, token, route, URL pair, prerender
  target, backend, CMS, authentication, analytics, or visual redesign.

## 2. Current pending Walday records (`src/pages/product/model/content.ts`)

| Record | Current state |
| --- | --- |
| `waldayContent.editorialDescription` | pending (`WLD-11`) |
| `waldayContent.problem` | pending (`WLD-01`) |
| `waldayContent.audience` | pending (`WLD-02`) |
| `waldayContent.overview` | pending (`WLD-03`) |
| `waldayContent.capabilities` | one pending `planned` record (`walday-capability-1`, `WLD-04`) |
| `waldayContent.architectureDiagram` | `null` |
| `waldayContent.technical` | two pending records (`walday-technical-1` stack, `walday-technical-2` architecture) |
| `waldayContent.process` | one pending record (`walday-process-1`) |
| `waldayContent.links` | source and demo pending with `href: null` (`WLD-08`, `WLD-09`) |
| `waldayContent.media` | `null` |
| `waldayContent.screenshots` | `[]` |
| `waldayContent.gallerySequences` | `[]` |
| `waldayContent.metadata` | `pageMetadata.walday`, pending / `noindex` |
| `waldayContent.approval` | pending (`WLD-10`) |
| `productEvidence` | `[]` |

`resolveProductionPageView` therefore renders only the product name from the introduction and omits
every conditional section.

## 3. Fixed-view production entries

`src/entries/product-walday.tsx`, `product-walday-es.tsx`, `product-walplay.tsx`, and
`product-walplay-es.tsx` precompute a module-scope `view` for one fixed locale and pass it to
`<ProductPage view={...} />`. `src/prerender/renderPage.tsx` does the same. This prevents the
production page from re-resolving from the active `LocaleProvider` locale (including an in-memory
locale change while the lightbox is open). Entries and prerender must pass `productId` instead.

## 4. Gallery and lightbox gaps

- `ScreenshotItem` exposes one monolingual `src`; `toGalleryView` has no locale parameter and
  resolves alt/caption strings once. There is no per-locale source or per-locale display metrics,
  so English and Spanish captures (which have different heights) cannot both be accurate.
- `useImageDialog` does not lock or restore background scroll and does not clamp the stored index
  when the image set shrinks. A shorter locale set could therefore show a stale out-of-range index.
- `ImageLightbox` already renders the contained image with `max-h-full` / `max-w-full` /
  `object-contain` and no internal scroll container; full-image fit still needs real browser
  verification.

## 5. Architecture diagram gaps

- `architectureLayout` derives dependency layers from directed edges. The approved Walday flows are
  reciprocal (frontend↔storage, frontend↔express, express↔open-meteo), so modelling them as
  separate reverse edges would always form a cycle and collapse the diagram to a flat layer.
- `toArchitectureDiagramView` currently replaces edge endpoints with display labels, while the
  layout matches node ids. Production layering therefore cannot work. The resolved view must keep
  ids and resolve display labels for visible output.
- There is no `bidirectional` edge flag and no double-headed rendering. `ArchitectureDiagram` has
  no diagram record to render for Walday (`architectureDiagram: null`).

## 6. Assets

All eight approved PNGs already exist:

- `public/projects/walday/en/{home,tasks,commitments,settings}.png`
- `public/projects/walday/es/{home,tasks,commitments,settings}.png`

Measured capture/export width is **1425 px**, not the specified 1440 CSS px. Heights vary per
capture. This deviation is recorded, not silently corrected or replaced.

| Screenshot | EN (w×h) | ES (w×h) |
| --- | --- | --- |
| `home.png` | 1425×1495 | 1425×1527 |
| `tasks.png` | 1425×1265 | 1425×1265 |
| `commitments.png` | 1425×1157 | 1425×1177 |
| `settings.png` | 1425×1441 | 1425×1521 |

## 7. Spanish catalogue

`src/shared/i18n/es.ts` is a partial catalogue. Existing Spanish leaves cover the Life Outside Code
copy, a handful of control labels, hero actions, ecosystem availability, and the gallery controls.
Most `product.*` structural labels, header/footer chrome, back link, capability/link state labels,
and technical kind labels still fall back to English. The approved editorial `walday.*` copy and
gallery alt/caption copy do not exist yet.

## 8. Publication posture (must remain unchanged)

- Catalog-level Walday `approval` stays pending; `statusKey` and `summaryKey` stay `null`;
  `publication` stays `unpublished` (`src/entities/product/model/catalog.ts`).
- `pageMetadata.walday` / `waldayEs` stay pending / `noindex`; no canonical or `hreflang`
  (`src/shared/config/site.ts`).
- `siteConfig.baseUrl` stays `null`.
- `derivePublication` therefore stays `false` and `publicationAgreesWithCatalog` stays `true`
  (`src/pages/product/model/publication.ts`).
- Demo link stays pending with `href: null`; Walplay is not presented as available.

## 9. Minimal change map (Phases 2–8)

1. Additive `srcByLocale` / `sizeByLocale` and `bidirectional` model fields, with locale resolvers.
2. Locale-aware gallery resolution and locale-reactive production entries/prerender.
3. Approved English editorial, capability, technical, process, evidence, link, screenshot, and
   diagram records; faithful Spanish copy for every visible Walday-page string.
4. Single bidirectional relationship per reciprocal flow, layered layout, resolved labels, double-
   headed connectors, and a full text alternative.
5. Lightbox scroll lock/restore and index clamping.
6. Contract tests for content, parity, assets, gallery, architecture, links/publication, axe,
   prerender, and responsive structure; the eight asset files are validated by path.

No task in Phases 2–8 introduces a redesign, new component pattern, dependency, token, route,
publication approval, or product-status claim.

## 10. Implementation outcome

### 10.1 What changed

- `content.ts`: approved English copy, 10 capabilities (8 implemented, 2 planned), two stack
  records plus the architecture record, four process records, the three-edge reciprocal diagram,
  the Source link, four locale-specific screenshots with measured per-locale dimensions, and 18
  evidence records citing `docs/content/walday-content-v1.md v1.1`.
- `presenters.ts` / `pageView.ts`: locale-aware gallery resolution, id-preserving architecture
  edges, bidirectional text alternatives, and fail-closed per-locale source/dimension resolution.
- `useImageDialog.ts`: index clamping and modal background-scroll lock/restore.
- `ArchitectureDiagram.tsx`: resolved endpoint labels, double-headed bidirectional connectors, and
  the same meaning in cross connections.
- Production entries and prerender pass `productId` so the page re-resolves when the active locale
  changes, including while the lightbox is open.
- `en.ts` / `es.ts`: full Walday English copy, faithful Spanish parity, and Spanish shared chrome.
  `approvedSpanishStructuralKeys` grew to 125 leaves; the fallback inventory shrank accordingly.
- Tests added: content, Spanish parity, assets, gallery/lightbox, architecture, links/publication,
  production gating, production axe, production responsive structure, and extended prerender.

### 10.2 Validation executed

| Command | Result |
| --- | --- |
| `npm run lint` | Passed, exit 0 |
| `npm run typecheck` | Passed, exit 0 |
| `npm run format:check` | Passed, exit 0 |
| `npm test` | Passed, 83 files / 631 tests, exit 0 |
| `npm run build` | Passed, exit 0; 8 published documents, no preview output |
| Coverage | Statements 95.34%, branches 89.07%, functions 95.95%, lines 95.58% |

`npm test` also exercises both locales through axe on the production Walday page and the open
production lightbox, and the prerender contract asserts four gallery images in each locale with no
pending markers.

### 10.3 Real-browser verification

A production build was served locally and inspected with headless Chrome 158 through the DevTools
Protocol. Full-page and viewport captures were written to `/tmp/walday-evidence/` (not committed).

- Widths **375×667, 768×900, 1024×900, 1280×900, 1440×900**, both locales: no horizontal document overflow; four gallery
  images load (after scrolling for lazy loading) at their natural 1425-px width without clipping;
  composition is `asymmetric`; four architecture nodes render.
- All **four** screenshots were opened at all **five** widths in both locales (40 cases): correct locale
  source, localized heading/position/caption, `object-fit: contain`, the whole image inside the
  viewport, and no internal dialog or image-area scrolling. `body` overflow was locked and restored,
  the exact scroll position was restored, and focus returned to the opener after Escape.
- ArrowRight advanced 1→2→3→4 and ArrowLeft returned 3→2→1; navigation disabled at each boundary.
  Escape closed the viewer and returned focus to the opener.
- The in-memory locale change while the lightbox is open is covered by the jsdom gallery contract because
  the production language control navigates; the browser matrix covers the open lightbox itself.
- Keyboard: Tab and Shift+Tab cycle through the dialog controls. At the first/last boundary the
  active element is the inert document body before returning to a dialog control; page links never
  receive focus. This is native `<dialog>` modal behavior and the existing approved pattern, not a
  regression.
- Visual inspection confirmed the intended primary/secondary composition, two-column tablet
  layouts, the technical two-column layout, the vertical bidirectional diagram, and Spanish copy
  throughout.

### 10.4 Deviations and open items

- The approved exports measure **1425 px** wide, not the specified 1440 CSS px. This is recorded and
  the declared dimensions match the files; no asset was replaced or silently rescaled.
- Gallery captures are not re-exported as `srcset` variants; production uses the approved single
  PNG per locale. The existing responsive frame and aspect-ratio contract is preserved.
- The live demo remains pending (`href: null`). Walday stays catalog-unpublished and
  `pageMetadata.walday` / `waldayEs` stay pending / `noindex`. No owner, metadata, share, base URL,
  or design approval was inferred from content approval.
- No dependency, token, route, URL pair, backend, CMS, authentication, analytics, or redesign was
  introduced.
