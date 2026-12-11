# Phase 0 Research: Walday Product Detail — Production Content Update

**Feature**: `009-walday-production-content`  
**Date**: 2026-12-04  
**Status**: Resolved — no `NEEDS CLARIFICATION` remains

This document records the technical decisions for replacing pending Walday detail records with the approved v1.1 content and assets. Each decision states what was chosen, why, and what alternatives were rejected.

---

## Context and Audit Inputs

The existing implementation is a static bilingual React/Vite MPA with:

- A single shared `ProductPage` composition and resolved view models (`src/pages/product`).
- Approval-gated content records (`src/pages/product/model/content.ts`) that render nothing while pending.
- A partial Spanish catalogue (`src/shared/i18n/es.ts`) with an English-fallback inventory test.
- One unified gallery and native-`<dialog>` lightbox (`src/features/product-gallery`).
- An editable, dependency-free architecture diagram (`src/pages/product/ui/sections/ArchitectureDiagram.tsx`).
- Publication and metadata gates that keep Walday unpublished and `noindex`.

The approved reference is `docs/content/walday-content-v1.md` **v1.1** (English canonical). All eight localized screenshots already exist under `public/projects/walday/{en,es}/`; measured width is 1425 px, heights vary.

No Walday application source is available in this repository. The approved document is the only architecture reference; the implementation cannot verify the live application and must not invent facts beyond v1.1.

---

## D1. Resolve the production product view from the active locale

**Decision**: Production entries and the prerender renderer pass a `productId` to `ProductPage` instead of a precomputed `ProductPageView`. `ProductPage` resolves `resolveProductionPageView({ locale, messages, ...overrides })` from `useLocale()` on every render. The `view` prop remains for preview and explicit test views.

**Rationale**:
- FR-019 and the clarification require the gallery, alt text, captions, labels, and position indicator to update when the locale changes while the lightbox is open.
- A view resolved once at module load cannot observe an in-memory locale change. Resolving in `ProductPage` reuses the existing resolver and makes the whole page locale-reactive without duplicating gallery logic.
- Production still uses distinct `/` and `/es/` URLs; the URL remains authoritative. On a normal link navigation the page loads with the correct `initialLocale`, so output is unchanged.
- Prerender already wraps pages in `LocaleProvider` via `App`; `renderToString` can read the context with the correct `initialLocale`.

**Alternatives considered**:
- *Keep fixed views and special-case only the gallery.* Rejected: alt/caption/label strings are resolved through messages, so a gallery-only fix would leave stale localized text and split resolution responsibilities.
- *Re-resolve only when `view.locale !== locale`.* Rejected: it would discard approved fixture overrides in tests and confuse preview views with production resolution.
- *Move locale switching to in-memory only.* Rejected: it would contradict the approved `/es/` URL strategy (D-017) and the real-link language switcher.

**Consequences**: Cheap re-resolution per render; entries become simpler. Contract tests that pass an explicit `view` remain deterministic and unaffected. The production language switcher remains paired-URL link navigation (full page load); the open-lightbox locale-change requirement is validated through an in-memory/programmatic locale change, not a language link.

---

## D2. Add locale-specific screenshot sources to the screenshot record

**Decision**: Add an optional `srcByLocale?: Readonly<Partial<Record<Locale, string>>>` and a matching `sizeByLocale` (width, height, aspect ratio) to `ScreenshotItem`. A locale-aware resolver uses the exact active-locale source when a locale map exists and never falls back to another locale or the monolingual `src`; `src` and the base dimensions are used only for records without a locale map. Keep one ordered screenshot set, one primary role, and shared `altKey`/`captionKey` per item. `toGalleryView(content, messages, locale)` passes the resolved source and metrics into `GalleryItemView`.

**Rationale**:
- v1.1 requires one gallery that shows the active language's screenshots from `/projects/walday/en/` or `/projects/walday/es/`, in the same order.
- Alt text and the approved caption are editorial copy and are localized through the existing catalogue; the image file is the only locale-specific asset field.
- Additive and backward compatible with existing fixtures, preview, and Walplay records that set only `src`.
- The English and Spanish captures have different heights (see `data-model.md`), so per-locale display metrics keep declared dimensions and aspect ratios truthful (Principle IX) instead of reusing one locale's height for both.
- Keeps the gallery view model (`GalleryView`, `GalleryItemView`) unchanged, so the lightbox, composition, ordering, and dedup rules are untouched.

**Alternatives considered**:
- *Duplicate the entire screenshot array per locale on the content record.* Rejected: duplicates order/role/alt/caption and invites drift; the spec requires one gallery.
- *Replace `src` with a required locale map.* Rejected: unnecessary churn across fixtures, preview, and publication gates for no functional gain.
- *Two gallery instances selected by locale.* Rejected by FR-018/FR-023 (one gallery, no separate language gallery).

**Consequences**: A small resolution helper and a locale parameter in `toGalleryView`. The publication gate continues to treat a screenshot as publishable when it has an approved, rights-cleared, redacted, described source; Walday records keep an English `src` for that gate while the locale map prevents cross-locale gallery resolution.

---

## D3. Author approved English copy and faithful Spanish copy in the existing catalogues

**Decision**: Add a `walday.*` namespace to `src/shared/i18n/en.ts` for the approved editorial content, capability titles/descriptions, technical groups, process stages, links, architecture labels, and screenshot alt/caption text. Author the faithful Spanish equivalent in `src/shared/i18n/es.ts`. Also author Spanish for every shared key visible on the Walday page (header/footer, skip link, back link, external-link suffix, language switcher, capability/link state labels, section headings). Update the i18n inventory tests deliberately.

**Rationale**:
- FR-004 through FR-014 require approved copy, full parity, and no visible English fallback on the Spanish Walday page.
- The existing catalogue and `getMessage` pipeline already support nested keys and per-key fallback; no new i18n mechanism is allowed.
- Keeping content in the catalogue (rather than hardcoding strings in `content.ts`) satisfies Principle VII and lets tests resolve both locales.
- Proper nouns (`Walday`, `Walfolio`, `React`, `Express`, `Open-Meteo`, repository URL) remain untranslated under FR-014.

**Alternatives considered**:
- *Put copy directly in `content.ts` as literal strings.* Rejected: hardcoded user-facing copy and no Spanish parity.
- *Introduce an i18n library or per-locale content objects.* Rejected: deferred decision (DEF-15) and prohibited by FR-010.
- *Author only the `product.*` section labels, leaving chrome in English.* Rejected: visible fallback violates FR-012 and the clarification.

**Consequences**: The Spanish catalogue grows substantially. The inventory snapshot changes from "pending Spanish" to "approved Spanish coverage" for the Walday page. Tests must distinguish proper nouns that are intentionally identical.

---

## D4. Model reciprocal architecture flows as bidirectional edges

**Decision**: Add an optional `bidirectional?: boolean` to `ArchitectureEdge` and a resolved `bidirectional: boolean` to `ArchitectureEdgeView`. The Walday diagram defines four nodes and three relationships: `frontend ↔ storage` (reads/writes), `frontend ↔ express` (requests/responses), and `express ↔ open-meteo` (requests/responses). `layoutArchitectureDiagram` treats a bidirectional edge as a single forward edge for layering. `ArchitectureDiagram` renders a double-headed connector (and the text alternative states both directions).

**Rationale**:
- The approved flows are inherently reciprocal. Modeling each direction as a separate edge creates cycles (`frontend ↔ storage`, `frontend ↔ express`, `express ↔ open-meteo`), so the existing topological layering always falls back to one flat layer.
- A single bidirectional edge preserves the relationship and both directions while producing a readable four-component layered diagram (`frontend → storage/express → open-meteo`).
- Minimal, typed, backward compatible: existing diagrams without the flag behave exactly as before.
- Reuses the existing Walfolio diagram component and visual language, as required by FR-031.

**Alternatives considered**:
- *Emit four separate directed edges and accept the flat fallback.* Rejected: the result is a node list plus an edge list, not a clear directional diagram, and fails the readability/visual-distinction intent.
- *Draw a static SVG or use Mermaid.* Explicitly prohibited by FR-031.
- *Introduce a diagram library or explicit column layout engine.* Rejected: dependency/complexity not justified; the existing layout already handles a DAG chain.

**Consequences**: The rendered diagram shows frontend at the top, local storage and Express API in the middle, and Open-Meteo below, with labeled double-headed connectors. No database, auth, cloud sync, or server-side planning calculation is implied. v1.1 §7.5 lists five directed arrows; these map to the three reciprocal relationships (frontend↔storage, frontend↔express request/response, express↔open-meteo request/response), preserving both directions rather than removing a flow. The resolved view keeps edge endpoints as node ids so `architectureLayout` can match them; the component resolves labels from the node map for display and the text alternative.

---

## D5. Harden the lightbox: full-image fit, scroll lock/restore, and index clamping

**Decision**:
1. Keep native `<dialog>` modal semantics, focus containment, Escape, and focus return.
2. Add explicit background-scroll lock/restore in `useImageDialog`: record `window.scrollY` on open, set `document.body` overflow hidden (restoring the prior value on close/unmount), and restore the position with `window.scrollTo(0, scrollY)` when needed.
3. Derive a safe active index (`Math.min(index, max(0, total - 1))`) for the lightbox and clamp state when the image set shrinks, so a locale change cannot show a stale/out-of-range image.
4. Rely on the existing `object-contain`, `max-h-full`, `max-w-full`, bounded `.lightbox-dialog`/`.lightbox-image-area` CSS for full-image fit; verify at all five widths and adjust only with existing tokens if a real defect is found.

**Rationale**:
- FR-025 through FR-028 and SC-005/SC-006 require complete image visibility, no internal scrolling, scroll lock, and scroll restoration.
- The current code has no explicit body-scroll lock/restore and does not clamp the index on set change.
- All changes live in the existing hook/component; no library or new token is needed.

**Alternatives considered**:
- *CSS-only scroll lock (`overflow: hidden` on a wrapper).* Rejected: does not reliably restore scroll/focus and is harder to test.
- *A focus-trap or modal library.* Rejected: native `<dialog>` already supplies modal behavior; a manual trap would duplicate it.
- *Reset to the first image on locale change.* Rejected: the clarification requires the same valid index.

**Consequences**: Small behavioral addition with unit tests for scroll lock/restore and clamping. SSR guards (`typeof window`/`typeof document`) are required.

---

## D6. Validate missing localized assets with a local test, not a fallback

**Decision**: Add a Vitest contract test that iterates the approved Walday screenshot records for both locales, resolves each `src` under `public/`, and fails with the exact missing path if a file is absent. Runtime resolution still omits an unrenderable screenshot and keeps the adaptive composition valid.

**Rationale**:
- FR-021 requires runtime omission and build/test failure naming the exact missing asset path; it forbids fallback/placeholder.
- The repository already tests file-local behavior; a Node `fs` existence check is deterministic and network-free.
- Keeping the check in the test suite satisfies the "build or test validation" requirement without adding a new build tool or dependency.

**Alternatives considered**:
- *Silently fall back to the English asset.* Explicitly prohibited.
- *Render a placeholder.* Explicitly prohibited.
- *Add a new build script/dependency.* Rejected as unnecessary; `npm run build` already runs tests in CI/pre-push via the canonical gates.

**Consequences**: The test reads `public/projects/walday/<locale>/<file>.png`; it does not assert visual content, only presence and the approved order. It also asserts each Walday record defines explicit per-locale sources and that removing a locale entry resolves to null rather than `src` or the other locale. A missing file fails `npm test` and therefore the pre-push/CI gate.

---

## D7. Preserve publication gates; approve only visible content and assets

**Decision**: Mark Walday visible editorial records, capabilities, technical records, process, source link, screenshots, architecture diagram, and media (if any) as approved with v1.1 references and resolvable evidence. Leave the catalog record (`approval`, `statusKey`, `summaryKey`, `publication`), page metadata, base URL, and share metadata pending. The page remains unpublished and `noindex`. The demo link stays pending/null.

**Rationale**:
- FR-009, FR-037, and FR-038 plus the clarifications explicitly separate visible content from publication readiness.
- `publication.ts` already requires catalog approval, status/summary, metadata, base URL, and owner sign-off; approving only visible content cannot publish the page.
- This keeps the honest-status principle and avoids implying availability.

**Alternatives considered**:
- *Publish the page because content is approved.* Rejected: the owner has not approved status/summary/publication, and the live demo is absent.
- *Add a Walplay link.* Rejected: Walplay is unpublished under the existing catalog.

**Consequences**: `derivePublication` still returns `false`; metadata stays `noindex`; sibling navigation and the Live Demo remain absent. Tests assert this explicitly.

---

## D8. No new dependency, no new visual token, no visual redesign

**Decision**: Use only React, TypeScript, Vite, Tailwind v4, and existing test tooling. Reuse inline SVG icons, existing tokens, the shared gallery, the native dialog, and the existing diagram component. No redesign, new section, or new visual pattern.

**Rationale**: Constitution XIII and FR-039 through FR-041. The feature is a content/asset production update, not a redesign.

**Alternatives considered**: Any icon/gallery/diagram/i18n library, or new tokens. Rejected: not justified, adds bundle/security/maintenance cost, and bypasses the approved stack and design system.

**Consequences**: All new behavior is small, local, and typed.

---

## D9. Update, do not weaken, existing contracts

**Decision**: Update the i18n inventory snapshot and the "falls back until Spanish is approved" assertions to reflect the newly approved Spanish coverage. Add new contracts for content, gallery/locale, architecture, and publication gating. Do not remove or skip existing tests.

**Rationale**: FR-042/SC-010 require the full existing suite to pass and prohibit weakening. The old assertions encode the previous pending state; updating them to require Spanish coverage is a deliberate strengthening, not a bypass.

**Alternatives considered**: Keeping stale fallback assertions would fail; deleting them would weaken coverage. Neither is acceptable.

**Consequences**: Test diffs are intentional and reviewed; snapshots are updated only for keys that actually gained approved Spanish copy.

---

## Resolved Unknowns

| Item | Resolution |
| --- | --- |
| How the gallery knows the locale | Locale-aware resolver in `ProductPage` + `srcByLocale` on the screenshot record (D1, D2). |
| How the lightbox survives a locale change | Page re-resolves in place; the gallery stays mounted and the index is clamped (D1, D5). |
| How to represent reciprocal architecture flows | A single `bidirectional` edge, layered by the existing algorithm (D4). |
| Whether the page becomes published | No; only visible content/assets are approved (D7). |
| How missing localized assets fail | A deterministic local test names the exact missing path; the resolver returns null for an absent active-locale entry when a locale map exists (D2, D6). |
| Whether Spanish must cover chrome | Yes; every visible Walday-page key is authored in Spanish (D3). |
| Whether any dependency is needed | No (D8). |
