# Phase 0 Research: Walplay Product Detail — Approved Content, Gallery, and Lightbox

**Feature**: `010-walplay-detail-content`  
**Date**: 2026-12-07  
**Status**: Resolved — no `NEEDS CLARIFICATION` remains

This document records the technical decisions for replacing the pending Walplay detail records with the approved editorial content, the seven locale-matched screenshots, the three public feature statuses, the five-component architecture, an opt-in width-fit/scroll/zoom lightbox, and the Revision 1.1 Masonry supporting gallery. Each decision states what was chosen, why, and what alternatives were rejected.

---

## Context and Audit Inputs

The existing implementation is a static bilingual React/Vite MPA with build-time prerendering:

- One shared `ProductPage` composition and resolved view models (`src/pages/product`).
- Approval-gated content records (`src/pages/product/model/content.ts`); Walplay still holds only pending records.
- A partial Spanish catalogue (`src/shared/i18n/es.ts`) with an English-fallback inventory test; no Walplay keys exist in either locale.
- One unified gallery with `srcByLocale`/`sizeByLocale` support and a native-`<dialog>` lightbox (`src/features/product-gallery`).
- An editable, dependency-free architecture renderer (`src/pages/product/ui/sections/ArchitectureDiagram.tsx` + `architectureLayout.ts`).
- Publication and metadata gates that keep both products unpublished and `noindex`.

The approved editorial sources are `docs/content/walplay-content-en-v1.md` (canonical English) and `docs/content/walplay-content-es-v1.md` (approved Spanish). Both are v1.0 and already record the seven screenshots and the approved width-fit/scroll/zoom lightbox behaviour (internal vertical scrolling, 100/200/300% zoom, return-to-fit); no supersession is needed. The documents MUST NOT be edited by this feature.

Measured owner-provided assets (verified PNG headers):

- English: `home` 1425×1892, `browse` 1425×5887, `search` 1425×2357, `saved` 1425×1351, `settings` 1440×900, `details` 1425×5610, `details_trailer` 1440×900.
- Spanish: `home` 1425×1892, `browse` 1425×5935, `search` 1425×2357, `saved` 1425×1351, `settings` 1440×900, `details` 1425×5582, `details_trailer` 1440×900.

No Walplay application source exists in this repository. Its stack and architecture are approved editorial content; verification against the Walplay repository remains pending and MUST be reported as pending, not claimed as verified.

---

## D1. Supply approved Walplay records through the existing resolver

**Decision**: Fill `walplayContent` in `src/pages/product/model/content.ts` with approved fields and evidence, and keep `ProductPage` resolving production views from `useLocale()` + `productId`. No new page, resolver, route, or product-specific branch is introduced.

**Rationale**: The shared resolver already omits unapproved fields and renders approved ones in the established order. Spec 009 proved this path for Walday. Reusing it preserves Walday and avoids a second page implementation.

**Alternatives considered**: A Walplay-specific page or separate components — rejected: duplicates the shared architecture and violates FR-072/FR-073.

**Consequences**: Walplay gains content by data and small additive model fields; production entries and prerender stay unchanged.

---

## D2. Extend the capability model additively with two new states

**Decision (superseded by D11)**: The v1.0 research extended `CapabilityState` with `'disabled'` and `'exploration'` and ordered five states. Revision 1.1 removes `'disabled'` and `'in-progress'`; the public model is exactly `implemented | planned | exploration`.

**Rationale**: AM-20 requires two additional distinctions without redefining Walday. A union extension is the smallest typed change; the presenter already groups generically by state. The published label for the disabled state is "Implemented in code but disabled by default" (Spanish authored and owner-reviewed before publication).

**Alternatives considered**: A separate boolean flag plus the existing states — rejected: it would mix orthogonal concepts and complicate grouping. New pages per state — rejected: unnecessary.

**Consequences (superseded)**: The v1.0 model produced 9 implemented, 3 disabled, 2 planned, and 1 exploration capability. Revision 1.1 produces 12 implemented, 2 planned, and 1 exploration capability.

---

## D3. Resolve seven locale-matched screenshots through the existing locale map

**Decision**: Add seven `ScreenshotItem` records per locale using the existing `srcByLocale` and `sizeByLocale` fields, with `home` primary/eager and the other six secondary/lazy. Author localized caption and alt keys for each image. Keep one gallery, one order, and the existing missing-locale behaviour (`null`, no cross-locale fallback).

**Rationale**: The gallery and lightbox already consume the resolved `GalleryView`, and Spec 009 added locale maps and size maps. The assets already exist under `/projects/walplay/{en,es}/`. Authoring captures from descriptions is explicitly authorized for this feature.

**Alternatives considered**: Hardcoding one locale's paths — prohibited. Generating new image variants — prohibited by FR-081. A second gallery — prohibited.

**Consequences**: The asset-presence test extends to 14 files and asserts the measured headers. `galleryComposition` moves to the existing asymmetric composition (7 images ≥ 4). No image is cropped or normalized.

---

## D4. Add an opt-in lightbox presentation mode

**Decision**: Add a `LightboxPresentation` type with `'fit' | 'width-scroll-zoom'`. Supply it per product in `ProductDetailContent` and expose it on `GalleryView`; `ProductGallery` passes it to `ImageLightbox`. Walday uses `'fit'` (current behaviour). Walplay uses `'width-scroll-zoom'`:

- The image area becomes a focusable scroll container with `overflow-auto`.
- The image is initially width-fit (`width: 100%`, height auto, aspect ratio preserved), so long full-page captures start legible and scroll vertically.
- A visible enlarge action cycles 100% → 200% → 300% of the width-fit scale; it is disabled at 300%.
- A visible return-to-fit action restores 100%.
- When enlarged, the container scrolls vertically and horizontally.
- Zoom resets per image whenever the displayed image changes.
- Left/Right Arrow continue to navigate images; Up/Down Arrow, Page Up/Page Down, Home, and End scroll the focused image region through native scroll behaviour.
- Background scroll lock/restore, focus return, index clamping, Escape, and accessible naming remain the existing `useImageDialog`/native `<dialog>` behaviour, unchanged.

**Rationale**: AM-19/AM-24 require Walplay-only scrolling and zoom while preserving Walday's full-fit behaviour. A single typed presentation field is the least invasive opt-in and avoids branching on product id.

**Alternatives considered**: Branching on `productId` inside the lightbox — rejected: couples the shared component to product identity. A zoom library — rejected: not justified; native scrolling and CSS are sufficient. Rewriting the lightbox for all products — rejected: would regress Walday.

**Consequences**: `ImageLightbox` gains presentation props, zoom controls, a small zoom model, and conditional classes. Existing default tests remain valid for `'fit'`. New tests cover zoom cycling, reset, scroll container focusability, and Walday regression.

---

## D5. Render the five-component architecture with the existing renderer

**Decision**: Define five nodes — `frontend` (React SPA), `storage` (Local Storage), `express` (Express API), `tmdb` (TMDB), `youtube` (YouTube promotional video integration) — and four relationships: `frontend ↔ storage`, `frontend ↔ express`, `express ↔ tmdb`, and `frontend → youtube`. Use the existing `bidirectional` edge flag and layered renderer. Author localized labels, node descriptions, edge labels, and the derived text alternative. Add no new visual token or diagram library.

**Rationale**: AM-21/FR-053–FR-058 require exactly these five components and flows. The renderer already supports reciprocal edges and forward edges, producing frontend → {storage, express, youtube} → tmdb. YouTube remains a separate forward flow, not part of the TMDB data path.

**Alternatives considered**: A static image or Mermaid — prohibited. A separate renderer — rejected: Walday's renderer must remain unchanged.

**Consequences**: The Walplay diagram resolves only when every key, node, and edge is approved and evidence-backed. The text alternative states both directions for reciprocal edges and the activation direction for YouTube.

---

## D6. Add process introduction and ecosystem copy as explicit approved fields

**Decision**: Add two required nullable `LocalizedCopy` fields to `ProductDetailContent`: `processIntro` and `ecosystem`. Render `processIntro` as an editorial paragraph before the ordered process stages (Walday uses `null`). Add an `ecosystem: string | null` to `ProductPageView`; render the sibling/ecosystem region when either ecosystem copy or a sibling link exists, with the link optional.

**Rationale**: FR-008 requires the approved process introduction in addition to the four stages, and FR-063/FR-064 require the Explore Wal Ecosystem copy even while no sibling detail link is available. The current view can only render the region when a sibling link exists, so Walplay would otherwise omit an approved section.

**Alternatives considered**: Folding the introduction into stage 1 — rejected: rewrites the approved structure. Rendering a dead link — prohibited. Creating a new page region — prohibited by FR-005/FR-072.

**Consequences**: `ProductProcess` and `ProductSiblingNav` gain optional content props. Walday's values are `null`, so its composition is unchanged. Region order and the `sibling` region id are preserved.

---

## D7. Author Walplay bilingual content in the existing catalogues

**Decision**: Add a `walplay.*` namespace to `src/shared/i18n/en.ts` for every approved section, capability, technical record, architecture label/description, process stage, ecosystem copy, gallery caption/alt, and the authored status labels. Add the faithful Spanish equivalent from `docs/content/walplay-content-es-v1.md` to `src/shared/i18n/es.ts`. Add the new lightbox control labels and scroll-region name in both locales. Update `approvedSpanishStructuralKeys`, the fallback inventory snapshot, `structuralLabelRecords`, and the copy contract deliberately.

**Rationale**: Principles VII and FR-066–FR-070 require full parity and no visible English fallback. The existing catalogue/`getMessage` pipeline supports nested keys; no i18n library is introduced (DEF-15).

**Alternatives considered**: Literal strings in `content.ts` — prohibited by the copy contract and Principle VII. Partial Spanish — violates D-010 parity.

**Consequences**: Spanish covers every visible Walplay-page key, including shared chrome already authored. Proper nouns (`Walplay`, `Walday`, `Walfolio`, `React`, `Express`, `TMDB`, `YouTube`, versions, repository URL) remain untranslated. The fallback snapshot is updated only for keys that gained approved Spanish copy.

---

## D8. Preserve publication gates and keep the pages unpublished

**Decision**: Approve only visible Walplay content and assets. Keep the catalog record, product status/summary, page metadata, base URL, and publication state unchanged. Approve the Source link at `https://github.com/waldir04/walplay`; keep the Live Demo record pending/null and omit it. Walday remains unpublished, so no Walday detail link appears from the Walplay ecosystem region.

**Rationale**: FR-061/FR-062/FR-065/FR-079/FR-080 and the spec's owner-decision defaults separate editorial approval from publication. The existing aggregate cannot publish the page because the catalog, metadata, demo link, and owner sign-off remain pending.

**Alternatives considered**: Publishing the page because content is approved — rejected. Setting “Functional prototype” in the catalog — rejected by the default decision (OD-04/DEF-10 remains open).

**Consequences**: Both pages stay `noindex`; no canonical or `hreflang` is invented; the demo row stays absent. The page presents an evolving functional prototype editorially, not as deployed.

---

## D9. No new dependency, token, route, or visual redesign

**Decision**: Use only React, TypeScript, Vite, Tailwind v4, and existing test tooling. Reuse tokens, components, the existing gallery/dialog, and the existing diagram. Zoom uses native scrolling plus percentage widths, not a library. No new route, URL pair, prerender target, or section.

**Rationale**: Principles III, IX, XIII and FR-044/FR-072–FR-074. The feature is a content/presentation update.

**Alternatives considered**: Any zoom, carousel, or diagram library; new tokens for the zoom controls. Rejected: unjustified cost and bypasses the approved design system.

**Consequences**: CSS additions are limited to the zoom/scroll presentation and reuse existing control styles. Any unavoidable visual deviation is documented.

---

## D10. Update and extend tests without weakening them

**Decision**: Extend the existing suites with Walplay content, Spanish parity, asset presence, gallery/lightbox mode, architecture, links/publication, prerender, responsive structure, and accessibility coverage. Update i18n inventory and allowlist snapshots intentionally. Keep every Walday test passing and add explicit Walday lightbox-mode regression coverage.

**Rationale**: Principle VIII and FR-075/FR-077 require the full existing suite to pass, no skipped/weakened tests, and new coverage for the feature. The old Spanish-fallback assertions encode the previous pending state and must be updated deliberately.

**Alternatives considered**: Deleting stale fallback assertions — rejected as weakening. Adding a new test framework — unnecessary.

**Consequences**: Test diffs are intentional and reviewable; jsdom scroll APIs remain stubbed for scroll lock/restore tests; browser validation remains manual.

---

## Revision 1.1 Decisions

### D11. Three public feature statuses; flag-controlled features are Implemented

**Decision**: Remove the public `'disabled'` category and the unused `'in-progress'` state. `CapabilityState` is exactly `'implemented' | 'planned' | 'exploration'`. Streaming Availability, Promotional Trailers, and Discovery Recommendations are `implemented` and appear in the approved content-document order. Feature flags remain development configuration; every Implemented feature is intended to be enabled and available in production once applicable release checks pass.

**Rationale**: The public section must describe what users receive in the released product, not temporary development configuration. The approved content documents already list these three capabilities under “Implemented.” A disabled public category duplicated an internal flag state and contradicted the intended release.

**Alternatives considered**: Keeping a disabled public group — rejected: not a meaningful public status. Reclassifying the features as Planned — rejected: they are implemented and intended for release. Hiding the status distinction entirely — rejected: users must still see honest qualifiers about regions, promotional previews, and personalization.

**Consequences**: Capability counts become 12 implemented, 2 planned, 1 exploration. `structuralLabelRecords`, localized labels, the Spanish allowlist, preview placeholders, and tests are simplified to three states. Release checks and blockers are tracked in the audit; the page remains unpublished and `noindex`.

### D12. Responsive Masonry for Walplay's six supporting screenshots

**Decision**: Add a data-driven `GallerySecondaryLayout` (`grid | masonry`). Views with four or more supporting screenshots use Masonry; Walday's three keep the existing grid. Walplay's six supporting screenshots render with CSS multi-column layout (`columns-1`, `sm:columns-2`, `lg:columns-3`), `break-inside-avoid` per item, existing spacing tokens, and natural aspect ratios. DOM order and captions are preserved. No library is added.

**Rationale**: The six screenshots have very different heights; equal-height grid rows create large vertical gaps. Natural-ratio Masonry reduces whitespace while keeping the featured primary image and the existing gallery/lightbox interactions. CSS columns are native, dependency-free, Baseline-compatible, and stable because every image declares width, height, and aspect ratio.

**Alternatives considered**: A JavaScript masonry library — rejected by the dependency and simplicity principles. CSS grid `masonry` — rejected: not broadly available/stable for the supported browser baseline. A JavaScript shortest-column layout — rejected: unnecessary complexity and layout shift risk when the same result is achievable with CSS columns. Forcing equal heights or cropping — prohibited.

**Consequences**: The gallery gains a small layout helper and conditional classes. Walday's grid is untouched. Column-major visual flow is the accepted Masonry trade-off; DOM order remains the accessible reading/navigation order, and captions stay attached. Real-browser verification remains required.

---

## Resolved Unknowns

| Item | Resolution |
| --- | --- |
| How Walplay content arrives | Approved records through the existing locale-aware resolver (D1). |
| How public statuses are modelled | Exactly `implemented`, `planned`, `exploration`; flag-controlled features are Implemented (D11). |
| How supporting screenshots reduce whitespace | Responsive CSS-column Masonry for four or more supporting images; grid below that (D12). |
| How seven screenshots stay locale-correct | Existing `srcByLocale`/`sizeByLocale`, one gallery, asset test (D3). |
| How the lightbox differs per product | Typed `LightboxPresentation`, opt-in on the gallery view (D4). |
| How long screenshots stay legible | Initial width-fit, internal vertical scroll, 100/200/300% zoom, return-to-fit (D4). |
| How the process introduction and ecosystem copy render | Additive approved fields; conditional region renders without a sibling link (D6). |
| How Spanish parity is proven | Full Walplay Spanish namespace, allowlist/inventory update, parity contract (D7). |
| Whether the page becomes published | No; only visible content/assets are approved (D8). |
| Whether any dependency or token is needed | No (D9). |
| How missing localized assets fail | Deterministic test names the exact `public/...` path; runtime omits without fallback (D3). |
