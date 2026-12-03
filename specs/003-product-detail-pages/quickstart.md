# Quickstart: Wal Product Detail Pages

**Feature**: `003-product-detail-pages` | **Spec**: [spec.md](./spec.md) | **Plan**:
[plan.md](./plan.md)

This guide proves the template, routing, conditional omission, content honesty, navigation,
metadata, i18n, and accessibility behavior end to end. It is a validation guide, not an
implementation manual; implementation details belong in `tasks.md` and the code.

> **Bilingual URL amendment 2026-12-03 (D-017):** Checks below that expect one URL per page or no
> `hreflang` are superseded. Validate `/products/{product}` and `/es/products/{product}` pairs,
> the language link, and self-canonical/reciprocal `hreflang` using the Spec 007 quickstart and plan.
> Do not run any check below that expects one URL per page or the absence of `hreflang`.

## Prerequisites

- Node.js 26 LTS pinned in `.nvmrc` (D-001).
- Dependencies installed with the committed lockfile.
- The repository is on `feat/003-product-detail-pages`.
- ADR 0002 (static Vite MPA) accepted before route wiring is exercised in production mode.
- The design-document update (SHR-01/SHR-08) applied before the expanded regions are composed for
  review.

## Setup and quality gates

```bash
npm ci
npm run dev
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
npx vite preview
```

Expected: every canonical script exits 0 with zero warnings; `test` reports the unchanged coverage
thresholds and no unexpected console output or unhandled rejection.

## Automated validation scenarios

Run `npm run test`. The suites must demonstrate:

1. **Identity and routes** — exactly two products; `/products/walday` and `/products/walplay` match
   the catalog; each HTML entry maps to the correct product; Vite inputs include every entry and
   `404.html`.
2. **Template** — regions render in the approved order with one H1, region H2s, and one
   header/main/footer; both products use the same composition.
3. **Omission** — removing approved overview, capabilities, technical, process, links, media, or the
   sibling leaves no heading, wrapper, gap, or placeholder.
4. **Capability states** — every claim has a textual state; planned/in-progress items are absent from
   the implemented group; each published claim resolves to evidence.
5. **Chrome and navigation** — header/footer destinations match home; product-page section links use
   `/#…`; the back link targets `/#ecosystem`; the brand returns to `/#top`; the sibling link exists only
   when the sibling is published.
6. **Landing integration** — published cards link to the matching route with an accessible name;
   unpublished cards render no link; existing home navigation tests stay green.
7. **Publication guard** — unpublished product HTML carries `noindex` and no landing/sibling link;
   approved fixtures flip the aggregate and remove the guard.
8. **Metadata/i18n** — one title per page; description only when approved; no canonical/`hreflang`
   while the base URL is `null`; an approved fixture emits one page-specific canonical and approved
   share metadata; locale switch updates `lang`, title, description, and share without duplicates;
   no `hreflang` or `/es` URL until a distinct-Spanish-URL strategy is approved; missing Spanish keys
   fall back to English with no raw key.
9. **Not found** — the 404 page renders a real page with one H1 and a link back to `/`.
10. **Accessibility** — axe passes over home, each product fixture, and the not-found page with no
    serious/critical violations (contrast disabled in jsdom for the documented reason).
11. **Contracts** — no hardcoded catalogue copy, no raw visual values, no fixed card heights, no
    overflow masking, and target tokens on all new standalone links/controls.
12. **Fixture isolation** — production modules do not import `src/test/fixtures/`; fixtures are not
    shipped.
13. **Media** — at most one introduction visual; accurate alt/caption; decorative role hidden; no
    media in other regions; aspect ratio declared and no layout shift.

## Manual validation

### Routes and direct visits

- Open `/`, `/products/walday`, `/products/walplay`, and an unknown `/products/nope` path.
- Each product URL renders its own H1 and content without prior navigation.
- The unknown path renders the not-found page with a working return link.
- `npx vite preview` serves the same pages; inspect `dist/` for the four documents
  and correct asset paths. Record the host's 404 behavior when hosting is selected.

### Content honesty

- With pending records, confirm no invented copy, status, stack, capability, metric, link, or asset
  appears.
- With approved fixtures, confirm only approved content renders and every omitted region leaves no
  visual gap.
- Confirm planned/in-progress items never read as available and status is textual.
- Confirm the status wording equals the landing card for the same product.

### Navigation and keyboard

Run the journey with keyboard only:

1. Landing → Walday card (when published).
2. Back link → landing Wal Ecosystem.
3. Header/footer → landing sections.
4. Sibling link → other product (when published).
5. Header brand → landing top.

Check: visible focus at every step, logical order, no trap, target sizes at least 44 × 44 px for
controls and standalone links, inline prose links exempt. Repeat at 375 and 1440 px.

### Widths and text

At 375, 768, 1024, 1280, and 1440 px:

- no horizontal scrolling, clipping, or overlap;
- mobile is one readable column; tablet preserves readable measures;
- the introduction visual stays inside the container and preserves aspect ratio;
- 200 % text zoom keeps all content complete and usable;
- long Spanish headings, status tags, and button labels do not break the layout.

### Accessibility

- Screen-reader landmark/heading pass: one banner, main, contentinfo; one H1; H2 regions; H3 items.
- Tab through every link and control; confirm visible focus and meaningful accessible names.
- Confirm status and capability states are conveyed by text, not color alone.
- Confirm reduced motion leaves content complete.
- Manually verify contrast for the documented token pairs.
- Do not claim WCAG conformance.

### Metadata and locale

- Inspect each built page head: one title, no pending description/share/canonical/`hreflang`, and
  `noindex` while unpublished.
- Switch EN → ES and back on each page; confirm `lang`, title, description, and share update without
  reload, duplication, or stale copy, and without adding canonical or `hreflang` (blocked) or
  constructing an `/es` URL. Alternates appear only after a distinct-Spanish-URL strategy is approved.
- Confirm no placeholder domain, analytics tag, or conformance claim.

### Links

- Activate every published project link; confirm the kind label matches the destination.
- Confirm source and live destinations are distinct and no demo control appears without a demo.
- Confirm external links announce a new context and use `rel="noopener noreferrer"`.
- Record unreachable links as defects; correct or remove them before release.

## Release-readiness checklist

A product page is release-ready only when:

- [ ] The minimum publishable content set is approved.
- [ ] Shared header/footer are final with no pending markers and all destinations resolve.
- [ ] An approved absolute base URL exists; canonical is emitted; share metadata is approved and
      emitted.
- [ ] Status wording matches the landing card from the one shared source.
- [ ] Every capability, technical, and process claim has an evidence record and owner sign-off.
- [ ] Every approved link is live and correctly labeled; no demo is simulated.
- [ ] The expanded template and design-document update are approved; no layout is presented as
      verified reference.
- [ ] All Section 7 acceptance criteria pass, including quality gates.
- [ ] Visual evidence is captured from the running build at the supported widths.
- [ ] No placeholder copy, image, link, or panel remains.
- [ ] English and Spanish content provide full parity (D-010); metadata reflects the active locale.
- [ ] The unpublished `noindex` guard is removed only for products that are actually published.
- [ ] Lighthouse or equivalent measurement is recorded, or its hosting/DEF-19 blocker is documented.
- [ ] DEF-01/DEF-02 indexability evidence exists, or its blocker is documented; AC-049 and SC-007
      remain unmet until it does.
- [ ] The single introduction visual has accurate alt/caption text, decorative handling, declared
      aspect ratio, and no media in other regions.

Both Walday and Walplay must meet this checklist before the feature is release-ready. Green tests
alone are not content approval.
