# Phase 0 Research: Wal Product Detail Pages

**Feature**: `003-product-detail-pages` | **Date**: 2026-11-30 | **Spec**:
[spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Scope and method

The existing Spec 002 application was inspected first: `src/app`, `src/pages/home`,
`src/features/site-navigation`, `src/shared/*`, `src/test/*`, `index.html`, `vite.config.ts`,
`vitest.config.ts`, and the TypeScript/ESLint configuration. Research asked, for each choice, what
is the **simplest maintainable** mechanism that satisfies the specification without inventing
content, adding a dependency, or silently resolving a deferred decision.

### Resolved unknowns

The Technical Context contains no technical NEEDS CLARIFICATION item. The following are **not**
resolved here because governance places them with the owner:

| Item | Status | Handling |
| --- | --- | --- |
| Rendering strategy and indexability evidence (DEF-01) | Deferred | Static HTML entries give direct URLs but do not prove indexability; AC-049 remains a release blocker |
| Router (DEF-14) | Deferred | No router library or client path parsing; static MPA |
| SSG tool (DEF-16), hosting (DEF-03) | Deferred | No SSG; `404.html` delivery is documented as a host concern |
| i18n library (DEF-15) | Deferred | Existing catalogue/resolver |
| Design approval for the expanded regions (OI-16, SHR-01/SHR-08) | Open | Proposed composition; the design documents must be updated before those regions ship |
| Per-product availability state (OD-04; the three-state vocabulary is approved by D-012), full parity content (OD-01 / D-010), base URL (OQ-24), share metadata (SHR-05), contact destinations (SHR-06), product content (WLD/WLP) | Open | Typed pending records + publication aggregate; never fabricated |

---

## R1. Routing and rendering approach

**Decision**: Serve the two product URLs from static Vite multi-page entries. Add
`products/walday/index.html`, `products/walplay/index.html`, and `404.html`; configure Vite with
`appType: 'mpa'` and explicit `build.rollupOptions.input` entries, each loading a thin React entry
module. There is no router, no `history` API, no path parsing, and no library. Record the decision in
`docs/adr/0002-static-multi-page-routing.md` and require owner acceptance before wiring.

**Rationale**: `/products/walday` and `/products/walplay` must work as direct URLs (FR-011) on a
static build. A single-page client app depends on a host rewrite for every nested path; hosting is
deferred (DEF-03). A path parser would be a router in all but name and would resolve DEF-14
silently. Static HTML entries are the smallest mechanism already supported by Vite, keep the
approved stack, give route-level code splitting (Principle IX), and let each page declare its own
static head. The body remains client-rendered, so this is not an indexability claim; DEF-01 stays
open.

**Alternatives considered**:

- Client path router reading `window.location.pathname` — unapproved routing behavior, SPA rewrite
  dependency, and a hand-written router.
- Hash routes — different URLs than the approved pattern and worse sharing semantics.
- React Router / TanStack Router — new dependency; DEF-14 open.
- SSG/prerender plugin — DEF-01/DEF-16 unresolved; build contract change.
- One HTML file with a catch-all server rewrite — host-specific and unavailable while hosting is
  deferred.

**Risks**: The MPA is still an architectural decision; ADR 0002 and owner acceptance are required.
`404.html` delivery varies by host and is recorded as a hosting release item, not a verified
behavior.

---

## R2. Shared page chrome placement

**Decision**: Move `SiteHeader`, `SiteFooter`, and the skip link from
`pages/home/ui/sections` into a new `widgets/site-chrome` slice. It exports the components and a
`homePath`-aware navigation resolver. `homePath` is `''` on the landing page and `'/'` on product and
not-found pages. Section links resolve to `#about` on home and `/#about` elsewhere; the brand
resolves to `#top` on home and `/#top` elsewhere.

**Rationale**: Three pages now compose identical global chrome, which is the "real repeated
composition" that Constitution IV allows a `widgets` slice to hold. Keeping chrome inside
`pages/home` and importing it from a sibling page would couple page slices and make the home slice
the owner of global behavior. Duplicating the chrome would let destinations and labels drift.
`shared/ui` is for primitives, and global chrome is composition, not a primitive.

**Alternatives considered**:

- `pages/product` imports `pages/home` public API — technically allowed, but creates a false
  ownership dependency and tends to duplicate wrappers.
- Move chrome to `shared/ui` — violates the "no page composition in shared" boundary.
- Duplicate header/footer per page — guarantees navigation drift and test duplication.
- Introduce a full `app`-level layout component — viable, but the layout is reusable UI composition
  with its own model, so `widgets` is the correct rung.

---

## R3. Single product identity and status source

**Decision**: Add `entities/product` with a typed catalog of the two products:

- `id: 'walday' | 'walplay'`;
- `path: '/products/walday' | '/products/walplay'` (approved 2026-11-30);
- `nameKey`, `statusKey` (shared with the landing card), `summaryKey` (optional);
- `publication: 'unpublished' | 'published'`;
- `approval` reference.

The landing card, product detail page, sibling navigation, and routing tests read this catalog. A
product is `published` only when the minimum publishable content set and owner sign-off exist.

**Rationale**: FR-017 and FR-025 require identical status wording and one source. The existing
`ProductEntry` in `pages/home/model/content.ts` would otherwise duplicate status and destination
with the detail page. Identity, status, path, and publication are a real shared domain model, which
is exactly what `entities` is for.

**Alternatives considered**:

- Keep status in both pages and assert equality in tests — tests catch drift, but the source still
  allows it.
- Put the catalog in `shared/config` — shared must not hold business rules; publication is a rule.
- Keep only the landing record and pass it into the product page — the landing page would become the
  domain owner and the product page could not be reached independently.

---

## R4. Content model, approval, and omission

**Decision**: Model each detail page as typed records:

- `ProductDetailContent` — problem, optional audience, optional overview, capabilities, technical
  records, process records, links, media, metadata keys, approval.
- Each content-bearing field carries or references an `Approval` with `pending | approved` and a
  non-empty approval reference when approved.
- Each published capability, technical, and process claim has an `EvidenceRecord`.
- Presenters emit only approved content. A region whose required content is absent is omitted
  entirely: no heading, shell, spacing wrapper, or placeholder.
- A `publication` aggregate returns publishable only when the minimum set (name, one-sentence
  description, problem, status, path, title, description) and the applicable optional approvals are
  present.

**Rationale**: The dominant risk is invented content. Typed records plus approval gating make
honesty reviewable and testable while allowing structure and navigation to be built and validated
before owner copy arrives. Rendering pending markers is a development state, not a release state;
the omission rule applies to approved-content absence in the finished page.

**Alternatives considered**:

- Inline copy in components — prohibited by i18n and content rules.
- CMS or JSON fetched at runtime — outside the static boundary.
- MDX/content collections — new pipeline and SSG decision.
- Fill missing sections with generic marketing copy — directly prohibited.
- Render all sections with "coming soon" — prohibited by FR-114 and the omission rule.

---

## R5. Capability states and features composition

**Decision**: A capability claim has `state: 'implemented' | 'in-progress' | 'planned'`, an approved
title and description key, an evidence reference, and approval. The Features region renders one
group per present state, in approved order, with a textual state label on every item and a group
label that is not a heading, so item titles remain H3. Implemented, in-progress, and planned items are
never mixed. The template accepts any approved count.

**Rationale**: FR-030/FR-031 and AC-018 require textual and structural distinction, not color.
Separate groups plus per-item text satisfy both and keep the reading order explicit. No fixed count
or card minimum is imposed, so content drives composition (FR-037).

**Alternatives considered**:

- One flat list with color-coded tags — fails "not color alone" and makes state easy to miss.
- Fixed 3–6 cards — the landing page's capability count rule does not apply to product claims.
- Percentage-complete indicators — explicitly prohibited.

---

## R6. Per-page metadata and locale switching

**Decision**: Replace the landing-only `SiteMetadata` shape with a `PageMetadata` record of
translation keys: `titleKey`, `descriptionKey | null`, optional share keys/image, and an approval
status. The locale provider receives the active page's metadata and re-applies it on every locale
change. Static HTML heads contain exactly one title (brand fallback while the product title is
pending) and **no** description, share tags, canonical, or `hreflang` until the corresponding
approved values exist. Extend the canonical helper to accept a page path so the approved-base-URL
branch yields `${baseUrl}/products/{id}`.

**Rationale**: Metadata must follow the active locale and never go stale (FR-095, AC-053). Keys
resolve through the same catalogue as visible copy, so English fallback and no-raw-key behavior are
inherited. Static heads remain the crawlable source; runtime application handles the language
switch. The approved branch emits one page-specific canonical and approved share metadata. `hreflang`
waits for an approved distinct-Spanish-URL strategy; the in-memory locale toggle must not construct
`/es`. No placeholder domain or invented description is emitted.

**Alternatives considered**:

- Store resolved strings — cannot follow a locale switch without duplicated state.
- React 19 head hoisting — adds a second head source and late tags in a client build.
- Keep the provider hardcoded to the landing metadata — product pages would always show the home
  title.
- Emit canonical from `window.location` — prohibited guess.

---

## R7. Cross-page navigation and anchors

**Decision**: Extend the chrome navigation resolver with `homePath`. Product pages link back to the
ecosystem with `/#ecosystem`, and all header/footer section links use `/#section`. The hero back
link is the first interactive element after the header. The landing page keeps native fragments and
its existing focus-transfer behavior; product pages do not install the anchor-focus handler because
their section links navigate to another document. Sibling navigation is derived from the published
set and is omitted when the sibling is unpublished.

**Rationale**: FR-059 requires landing-section destinations to resolve from product pages, not to
local fragments that do not exist. Full-document links need no focus script; the browser and the
destination page's own behavior handle it. Sibling derivation from publication prevents a dead link.

**Alternatives considered**:

- Keep `#about` on product pages — resolves to nothing.
- Reuse the landing anchor-focus handler on product pages — no local target exists.
- Always show a sibling link — violates FR-060 and creates a dead destination.

---

## R8. Not-found and unpublished product URLs

**Decision**: Add a `404.html` entry rendering `NotFoundPage` with shared chrome, one H1, a short
explanation, and a link to `/`. Static product HTML for an unpublished product includes
`<meta name="robots" content="noindex">`; the landing card and sibling nav omit links to it. A review
build that renders an unpublished URL keeps `noindex` and offers a route back, but it is not a
published state; AC-009's not-found experience applies to unknown URLs. Publication is a deliberate
change that removes `noindex` and enables links.

**Rationale**: FR-012/FR-065/AC-009 require a route back to the portfolio rather than a blank page.
A static 404 entry is the only mechanism available without a router or host rewrite. `noindex`
enforces FR-105's "not indexed" rule independently of link removal.

**Alternatives considered**:

- Client-side catch-all route — requires a router or SPA host rewrite.
- Blank server 404 — fails the requirement.
- Publish a placeholder product page — prohibited.
- Rely only on `robots.txt` or no inbound links — weaker and easy to regress; a page-level guard is
  testable.

**Risk**: Static hosts differ in how they serve `404.html`. Delivery is a hosting (DEF-03) release
item; the plan does not claim it verified.

---

## R9. Internationalization

**Decision**: Extend the existing English catalogue with a `product` namespace for interface labels
(section headings, back link, state labels, link-kind labels, not-found copy) and per-product key
slots for approved copy. Product records store `TranslationKey` values; missing Spanish falls back
per key to English. Test fixtures provide complete approved English detail records through
`mergeMessages` and are never imported by production code.

**Rationale**: The existing resolver already guarantees English fallback and rejects raw keys or
blank values. Adding a library would resolve DEF-15 silently. Interface labels are structural copy
and are recorded in the product content approval records; product copy remains owner-supplied.

**Alternatives considered**:

- i18next/react-intl — unapproved dependency.
- Separate Spanish page components — prohibited duplication.
- Hardcode English — prohibited.

---

## R10. Media

**Decision**: Reuse `AssetSlot`. Only one optional product visual, in the introduction, from an
approved asset with recorded rights and accurate alt text; decorative assets are hidden from
assistive technology. No video, gallery, per-section media, or generated placeholder artwork.

**Rationale**: FR-034/FR-066/FR-067 restrict media to the hero and require real captures. The
existing slot already renders approved images with aspect ratio and lazy loading, and marked
pending slots during development.

**Alternatives considered**:

- Stock or AI imagery — prohibited.
- CSS/gradient mock screenshots — imply functionality that does not exist.
- Per-feature screenshots — outside the approved scope.

---

## R11. Testing strategy and fixtures

**Decision**: Keep the existing Vitest/RTL/jsdom/axe stack and thresholds. Add colocated tests for
identity, regions, presenters, publication, media (one-visual maximum, alt/caption, decorative role),
and each section that carries behavior; extend the existing contract suites; add
`routing.contract.test.ts`; render product pages with approved fixtures for positive-path tests and
with pending records for omission tests; exercise the approved canonical/share branch and the
base-URL/locale-URL guards. No new test dependency.

**Rationale**: The meaningful behaviors are omission, state separation, link derivation, metadata,
and chrome parity — all testable at the component and model level. Fixtures exercise approved
rendering without shipping invented content. jsdom cannot measure layout, so target size and
contrast remain manual, as established by Spec 002.

**Alternatives considered**:

- Playwright/E2E — not an approved gate (DEF-19).
- Snapshot-heavy tests — brittle and weak on behavior.
- Testing with pending content only — cannot prove the approved rendering path or omission of
  absent regions.

---

## R12. Design and token governance

**Decision**: Add no token. Reuse the existing container, section shell, section header, tag,
button, asset slot, and focus treatments. The product band map is Proposed:

| Region | Surface | Top boundary |
| --- | --- | --- |
| Header | White | — |
| Introduction | Light | Straight |
| Overview | White | Diagonal |
| Features | Light | Straight |
| Technical | White | Diagonal |
| Process | Light | Straight |
| Project links | White | Diagonal |
| Sibling navigation | Light | Straight |
| Footer | Navy | Straight |

The design-document update (SHR-01/SHR-08, OI-16) must record the expanded Proposed outline before
these regions ship. If the expanded layout is not approved, only the already-documented hero/overview
regions may be composed, and the remaining regions stay unshipped.

**Rationale**: The design system is the single token source, and no product-page reference exists.
Reusing existing tokens and band rhythm avoids inventing a second visual language. The design
documents currently list a shorter outline; the spec's added regions are an approved expansion
request, not a silent redesign, so the documentation update is an explicit gate.

**Alternatives considered**:

- New product-specific tokens — unapproved visual identity.
- Product brand accent as the primary action color — violates FR-073 and contrast rules.
- Copy the landing page hero verbatim — would misrepresent the product and ignore the H1/status
  requirement.
