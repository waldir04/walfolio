# Research: Wal Product Detail Pages

**Feature**: `specs/007-wal-product-detail-pages/` | **Date**: 2026-12-03

## Scope and method

The implementation extends the approved Spec 003 product-detail foundation. Research inspected the
current repository: static Vite MPA entries, `pages/product` model/presenters/sections,
`widgets/site-chrome`, `shared/i18n`, `shared/ui` primitives, `preview/` graph, the contract test
suite, the constitution, design decisions, and Spec 003's plan/research. No new dependency is
proposed.

## R1. Production and preview routing

**Decision**: Keep production routing exactly as accepted in ADR 0002, extended with paired English
and Spanish static Vite MPA documents: `/` and `/es/`, `/products/walday` and
`/es/products/walday`, `/products/walplay` and `/es/products/walplay`, plus `404.html`/`es/404.html`.
Add development-only preview documents at `preview/...` and `es/preview/...`, each loading a thin
preview entry. Do not add preview documents to `build.rollupOptions.input`. Prerender the published
English and Spanish documents with the existing React/Vite stack (D-017).

**Rationale**: The owner requires stable preview locations that survive direct entry and reload
(FR-054, AC-006). Static HTML documents provide that without a router, host rewrites, or pathname
parsing, and the existing isolation contract already treats `preview.html` as a non-production
document. Vite's dev server serves repository HTML files; the production build includes only
explicit inputs, so preview detail documents and their chunks stay out of `dist/`.

**Alternatives considered**:
- Query parameter on `preview.html` — needs client parsing and complicates Back/Forward and direct
  entry; weaker stable-location semantics.
- Hash-based preview routes — different semantics from production and still needs parsing.
- Router or SPA fallback — unapproved (DEF-14) and host-dependent.
- Adding preview documents to the production build — violates preview/production separation.

## R2. One shared page foundation without preview leakage

**Decision**: Refactor `ProductPage` into a renderer of one resolved `ProductPageView`. Production
entries pass a resolver built from approved product records (`pages/product/model/pageView.ts`).
Preview entries pass a preview resolver from `src/preview/model/previewProductPage.ts`. Both render
the same section components. Production modules never import the preview resolver.

**Rationale**: FR-003/FR-071 require one foundation and representative review. A view-model
boundary keeps approval and preview concerns out of JSX while allowing a different content source.
The existing preview graph is already separate and may import production public APIs; the reverse
is prohibited and tested.

**Alternatives considered**:
- Add preview flags and preview data to production components — couples production to provisional
  content and risks leakage.
- Duplicate the page composition in preview — violates the shared-foundation requirement and
  drifts.
- Keep production-only `ProductPage` and rebuild preview separately — same drift problem.

## R3. Gallery and lightbox technology

**Decision**: Build the gallery in `features/product-gallery` using semantic lists/figures and the
native `<dialog>` element for the enlarged viewer. Implement previous/next controls, Escape close,
native focus containment, and explicit focus return to the triggering control. Use no gallery,
carousel, or lightbox dependency.

**Rationale**: The repository already uses native `<dialog>` for the mobile menu and ships a
test-only dialog shim, so the pattern is proven and testable. FR-034/FR-084 require modal focus
behavior and accessible naming; native modal dialog provides top-layer rendering, background
inertness, and Escape semantics. CSS grid and flexbox cover the independent-screen grid; a
button-controlled sequence covers a genuinely related sequence.

**Alternatives considered**:
- Third-party lightbox/carousel — new dependency, bundle and accessibility risk, and not justified.
- Manual focus trap — duplicates native dialog behavior and is easier to get wrong.
- `role="dialog"` div — loses top-layer/inertness behavior and requires a hand-written trap.
- Forced carousel for all products — violates FR-030/FR-031/FR-041.

## R4. Gallery content and approval model

**Decision**: Extend `ProductDetailContent` with typed screenshot records and optional gallery
sequences. Screenshots carry role, alt/caption keys, dimensions/aspect ratio, loading behavior,
rights, redaction confirmation, and approval; resolved gallery views add `source` (`approved` or
`preview`) and optional responsive `srcSet`/`sizes`. Resolved gallery views include only approved,
sourced, described, redaction-confirmed records. Primary is at most one; secondary items render
independently; sequences reference renderable items only.

**Rationale**: Spec 003's single `media` field cannot express AM-01. Keeping approval gating in
the model preserves the honesty rules and lets production omit unapproved screenshots. The
publication aggregate must additionally require at least one approved screenshot and its
description (AM-04).

**Alternatives considered**:
- Reuse the hero `media` record for every image — cannot express role, sequence, or gallery rules.
- Put raw image arrays in components — bypasses approval and evidence rules.
- Store gallery metadata in a CMS or JSON API — prohibited static/no-backend boundary.

## R5. URL-derived locale

**Decision**: Derive the locale from the document URL: English root paths and Spanish `/es/` paths.
The language selector is a real link to the paired URL and preserves the in-page fragment. No stored
preference is authoritative, and no automatic redirect occurs. A preference, if stored at all, is a
non-authoritative convenience and cannot override the URL.

**Rationale**: D-017 requires English and Spanish to be independently indexable. Separate static
documents with distinct URLs, `lang`, metadata, canonical, and `hreflang` provide that. A stored
preference that overrides the URL would make the served language unpredictable and harm indexing.

**Alternatives considered**:
- In-place toggle with one URL — superseded by D-017; not independently indexable.
- Stored-preference auto-redirect — harms SEO and user predictability.
- Cookie — unnecessary request semantics and no benefit.
- Server/session storage — no backend and not needed.
- Persist entire message catalogue — unnecessary and risks stale content.

## R6. Home Page integration

**Decision**: Keep production Home cards unchanged: unpublished products remain non-link,
`aria-disabled` actions. In the preview Home view model, set each card's existing `detailAction` to
the published variant pointing at its preview detail document. Do not change Home layout or
approved production behavior.

**Rationale**: `ProductCard` already supports both variants, and `resolvePreviewHome` already owns
preview-only overrides. This satisfies FR-052/FR-108 without touching approved production Home
behavior (FR-109/FR-110).

**Alternatives considered**:
- Make production cards link to preview routes — leaks review paths into production.
- Add a second card action component — unnecessary duplication.
- Link production cards to unpublished pages — violates Spec 003 publication gating.

## R7. Conditional project links

**Decision**: Keep one explicit per-link configuration (`enabled` represented by approval,
`href`, and verification). Production renders links only when the product is published, the link
is approved, the destination is valid, and verification exists. Preview renders clearly marked
representative link examples as non-navigable rows with the visual language of the production
action; it creates no fake URL.

**Rationale**: FR-042–FR-048 require independent control and complete omission of unavailable
links. A representative preview example is allowed by the clarification, but inventing a GitHub or
live URL would violate the honesty rules and could be mistaken for a real destination. A
non-navigable, visibly marked example preserves composition review without a fake destination.

**Alternatives considered**:
- `href="#"` or example domains — placeholder destinations; misleading.
- Disabled button — prohibited for unavailable production links and easy to confuse with final UI.
- Hide links in preview — fails full-fidelity review.

## R8. Internationalization and preview Spanish

**Decision**: Add descriptive catalogue keys for all new interface labels, gallery controls,
lightbox labels, captions, alt text, and metadata. Production Spanish remains the owner-gated
partial catalogue resolved per key to English. Preview carries representative English and Spanish
copy and labels for every section and control, clearly marked preview-only and excluded from
production.

**Rationale**: FR-073–FR-079 require parity and natural Spanish, but final Spanish copy is a
content dependency. The preview must still exercise both locales completely (FR-063). Keeping
preview copy in the preview graph prevents provisional Spanish from being mistaken for approved
production copy.

**Alternatives considered**:
- Author machine-translated Spanish into the production catalogue — prohibited.
- Fall back to English in preview — fails full-fidelity bilingual review.
- Add an i18n library — DEF-15 remains open and is unnecessary.
- Add an SSG framework — DEF-16 resolved by D-017; build-time prerendering uses the existing stack.

## R9. Metadata and URL invariants

**Decision**: Reuse `PageMetadata` and `applyDocumentMetadata`, extended with per-page English/Spanish
URL pairs. Production product metadata remains pending/`noindex` until approved. Preview metadata is
pending, preview-labelled, and `noindex` for both URL pairs. Canonical and `hreflang` stay absent
while `siteConfig.baseUrl` is `null`; once approved, each URL emits one self-canonical and reciprocal
`hreflang` links for `en`, `es`, and `x-default` (English).

**Rationale**: FR-099–FR-105 and AC-055–AC-059 require locale-correct metadata without invented
domains or URLs, and D-017 requires independent indexing. The existing provider reapplies metadata
on locale change and removes stale head tags; the prerender step writes the same values into static
HTML.

**Alternatives considered**:
- Emit a placeholder canonical — prohibited.
- Emit one `esPath` for every page — wrong for product URLs; use per-page pairs.
- Hardcode metadata in HTML — the prerender step generates it from the same model, and the client
  updates it on navigation; duplication is avoided by sharing the source.

## R10. Testing and responsive verification

**Decision**: Add model, component, contract, accessibility, bilingual-routing, and prerender tests
using the existing Vitest/RTL/jsdom stack. Add structural responsive contracts that render both
English and Spanish pages at the supported widths and assert the absence of fixed-width/overflow-prone
composition patterns. Because
jsdom has no layout engine, horizontal overflow and visual fidelity are verified manually in a real
browser at 375, 768, 1024, 1280, and 1440 px and recorded as evidence. If automated overflow
assertions become required, that needs a browser-test-runner decision under DEF-19; no runner is
added here.

**Rationale**: The constitution requires automated checks plus manual keyboard/focus and visual
validation. Claiming jsdom can prove layout would be false. The plan makes the limitation explicit
and keeps the existing zero-warning/coverage gates.

**Alternatives considered**:
- Add Playwright/Cypress — new dependency and DEF-19 not approved.
- Claim `scrollWidth` assertions in jsdom — always zero; meaningless.
- Skip responsive checks — violates FR-119/AC-069.

## R11. Documentation and decisions

**Decision**: Record the preview-detail-location and bilingual URL/prerender architecture in ADR
0004 before implementation. D-017 records the bilingual URL/prerender decision and supersedes D-016; the Constitution
Principle X and DEF-01/DEF-04/DEF-16 were amended with explicit owner authorization. OI-16 is
resolved as an owner-approved `Proposed` composition.

**Rationale**: Constitution XV requires ADRs for durable architecture and explicit owner approval
for governing-document changes. The composition remains `Proposed`, not Verified; visual validation
still applies.

**Alternatives considered**:
- Fold decisions into this plan only — insufficient durable record.
- Update design-system tokens — no new tokens exist.
- Change OI-16 status unilaterally — violates approval discipline.
