# Phase 0 Research: Walday and Walplay Product Detail Consistency and Polish

**Feature**: `specs/011-product-detail-consistency`  
**Date**: 2026-12-07  
**Inputs**: [spec.md](./spec.md), `.specify/memory/constitution.md`, `AGENTS.md`, product/design documents, specs 003/007/008/009/010, and the current implementation under `src/`.

All Technical Context unknowns are resolved below. No item requires `NEEDS CLARIFICATION`.

## R-001 — Link card presentation is a shared presentational section

**Decision**: Add one `ProductLinkCard` presentational component under
`src/pages/product/ui/sections/` and render it from the existing `ProductLinks` section. Drive it
from a resolved, approval-filtered link view. Keep the shared `ButtonLink` primitive for ordinary
link buttons and process artifact links.

**Rationale**: Project Links is specific to the product detail page and needs a larger interactive
card with a description, icon, and project-specific accessible name. Reusing `ButtonLink` would
either overload a generic primitive or duplicate its safe-link logic. A page-local presentational
component keeps shared UI business-free and avoids a product-specific fork.

**Alternatives considered**:

- Restyle `ButtonLink` to become a card: rejected because `ButtonLink` is used by other sections
  and process artifacts; a card-specific anatomy would leak into unrelated controls.
- Duplicate card markup in each product page: rejected because FR-075 requires shared presentation
  and the two pages already share one composition.
- Move the card into `shared/ui`: rejected because its accessible naming depends on the viewed
  project and the feature is not a general-purpose product card.

## R-002 — Link labels and descriptions come from explicit approved content fields

**Decision**: Extend `ProjectLink` with optional `cardLabelKey` and `descriptionKey`. Set the
approved source record to the GitHub card label/description and the pending demo record to the
Live Demo label/description. Resolution precedence for a card label is `cardLabelKey`, then
`displayLabelKey`, then `labelKey`. The generic `labelKey` kind label remains available for process
artifact links and generic platform use.

**Rationale**: FR-004/FR-005 require "GitHub" and the exact approved description, while D-005 says
the old kind wording may remain where a generic kind label is still needed. Explicit fields avoid
host inference, avoid renaming shared kind labels, and keep the pending demo data harmless until a
real destination exists.

**Alternatives considered**:

- Infer GitHub from the URL host: rejected as implicit behavior that would mislabel future
  non-GitHub sources.
- Replace `product.linkKinds.source` globally with "GitHub": rejected because artifact labels and
  generic link kinds still need a kind label, and the spec preserves that use.
- Add a new `kind: 'github'`: rejected because it changes the domain model for a presentation
  label and would require touching unrelated gating.

## R-003 — Card accessibility uses one link with visible plus hidden context

**Decision**: Render exactly one `<a>` for the whole card, containing the visible primary label,
visible description, destination icon, and external-link indicator. Compose the link's accessible
name with `aria-label` from the localized card label, the viewed project, and the new-context
wording. Associate the visible description with `aria-describedby` so it is announced once as a
description rather than duplicated inside the name. Mark the destination icon and external-link
indicator `aria-hidden="true"`. Use `target="_blank"` with `rel="noopener noreferrer"` only when the
link is external and opens a new context.

**Rationale**: FR-008–FR-013 require one interactive area, a project-specific accessible name, a
programmatically associated description, no duplicate icon announcements, visible focus, and safe
external behavior. An explicit `aria-label` prevents the long description from inflating the name,
while the whole anchor keeps the entire card clickable. Native link semantics provide keyboard
activation and focus without custom key handlers.

**Alternatives considered**:

- Use only visible text plus hidden project context in the name: rejected because the visible
  description would become part of the accessible name and then be announced again through
  `aria-describedby`.
- Place the description outside the anchor and use a stretched overlay: rejected as more complex
  than necessary and harder to keep keyboard and touch behavior correct.
- Use a button that calls `window.open`: rejected because it breaks native link behavior (middle
  click, context menu, status preview) and is not required.
- Make the icon and indicator focusable or named: rejected because the same meaning is already
  announced in text and would duplicate the announcement.

## R-004 — Preview example rows remain non-interactive cards

**Decision**: Keep the existing preview `status: 'example'` row shape and render it as a dashed,
non-link card with the review marker. No href, button, disabled control, or placeholder destination
is created.

**Rationale**: Development Review Mode must remain visually representative without inventing a
destination. This mirrors the current example-row behavior while adopting the card shell.

**Alternatives considered**:

- Render a disabled link: rejected because FR-015 and the existing gating prohibit disabled or
  placeholder destinations, and a disabled link is still a misleading control.
- Leave preview on the old tag-plus-button row: rejected because the preview would no longer
  represent the implemented card pattern.

## R-005 — Process introductions render paragraph blocks

**Decision**: Split approved introduction copy on blank lines and render each block as a `<p>`
inside the existing `[data-process-intro]` wrapper, before the ordered stage list. Keep the
resolved view value as a string so approval and i18n resolution stay unchanged.

**Rationale**: FR-066/FR-067 require the introduction to be visually distinct, precede the first
stage, and preserve the approved multi-paragraph structure. The current single `<p>` collapses
Walday's three paragraphs. Splitting at the render boundary is the smallest change and leaves
Walplay's text values untouched. The same normalization applies to Walplay's approved paragraph
breaks; its copy strings remain byte-for-byte unchanged.

**Alternatives considered**:

- Store an array of paragraphs in content: rejected because it changes the approved copy record
  shape and all locations that resolve the value.
- Render a single `<p>` with `<br>` elements: rejected because it does not express paragraph
  structure and complicates assistive-technology semantics.
- Use `whitespace-pre-line`: rejected because it preserves line breaks visually but does not
  create paragraph elements and is fragile across wrapping.

## R-006 — Ecosystem copy reuses the existing sibling section and paragraph treatment

**Decision**: Add the approved Walday ecosystem copy to content and render it through the existing
`ProductSiblingNav` section. Reuse the paragraph renderer so the approved five-paragraph copy reads
as paragraphs on both pages. The optional sibling link remains resolved only from
`getPublishedSibling`; with both products unpublished, the region is copy-only.

**Rationale**: AM-002 requires the region on both pages even without an other-product link.
Walplay already owns the section and gating. Reusing it avoids a layout fork. Walplay's text values
remain byte-for-byte unchanged; only paragraph markup is normalized, which the spec does not
prohibit and which supports the same editorial structure.

**Alternatives considered**:

- Duplicate an ecosystem section for Walday: rejected because FR-031 requires shared data and
  presentation.
- Include a self-link or a disabled "coming soon" link: rejected by FR-023/FR-025 and AC-008.
- Keep ecosystem copy in one paragraph: rejected because it obscures the approved paragraph
  structure; the shared paragraph renderer is already needed for the process introduction.

## R-007 — Walday zoom parity is a data flag change, not a viewer fork

**Decision**: Change Walday's `galleryPresentation` from `fit` to `width-scroll-zoom` in
`src/pages/product/model/content.ts`. Do not modify `ImageLightbox`, `ProductGallery`, zoom levels,
keyboard handling, scroll locking, or Walplay's presentation.

**Rationale**: D-009 and the current implementation confirm that the shared viewer already supports
both modes. Walplay uses `width-scroll-zoom`; Walday uses `fit`. FR-040 and AM-003 ask for the same
user-visible behavior, and the existing mode already implements 100/200/300% zoom, return-to-fit,
internal scrolling, focus containment, and scroll restoration.

**Alternatives considered**:

- Copy the Walplay viewer into a Walday-specific component: rejected as a prohibited fork and a
  maintenance defect.
- Build new zoom behavior: rejected because the required behavior already exists and no new
  dependency or interaction is approved.
- Change the shared default for all galleries: rejected because preview and any future fitted
  gallery must keep the explicit `fit` option.

## R-008 — No new design tokens or dependencies

**Decision**: Use existing semantic tokens and utilities: `rounded-card`, `border-border-subtle`,
`bg-(--surface-section-white)`, `shadow-small`, `space-*`, `layout-target-min`, and the existing
focus outline treatment. Add only inline SVG icons in `shared/ui/icons.tsx`.

**Rationale**: FR-074 and Principle III require the existing token system, and A-06 approves inline
SVG with no dependency. The design system already defines card radius, hairline separation,
restrained shadow, and target size.

**Alternatives considered**:

- Add a new card token or shadow: rejected because the existing card/surface tokens are sufficient
  and token changes require a design-system update and approval.
- Add an icon package: rejected by FR-079/SC-014 and the approved inline-SVG decision.

## R-009 — Test strategy updates intentional contracts and adds parity coverage

**Decision**: Update tests that intentionally assert the amended behavior:

- `src/test/walday-gallery.contract.test.tsx`: fitted-only Walday expectation becomes zoom parity.
- `src/test/walday-links.contract.test.ts`, `src/test/walday-production-gating.contract.test.tsx`,
  `src/test/production-gating.contract.test.tsx`, `src/pages/product/ui/ProductPage.test.tsx`,
  `src/test/walplay-links-publication.contract.test.ts`, and
  `src/pages/product/ui/sections/ProductLinks.test.tsx`: assertions move from the kind tag to the
  card anatomy and GitHub label.
- `src/test/navigation-links.contract.test.tsx`: asserts the copy-only ecosystem region and
  sibling-link gating.
- `src/test/walday-content.contract.test.tsx`: add Walday process introduction and ecosystem copy.
- `src/test/accessibility.test.tsx`: Walday open-viewer axe coverage includes the zoom controls and
  scroll region.
- `src/test/target-size.contract.test.ts`: add `ProductLinkCard.tsx` to the target-source list.
- `src/preview/PreviewProductPage.test.tsx`: keep the preview example card hook and non-link
  behavior.

Add behavior tests for the card's accessible name/description, one-link rule, new-tab/rel safety,
demo omission, copy-only ecosystem, self-link exclusion, Spanish parity, paragraph order, and
zoom reset/return-to-fit. Keep Walplay viewer and Masonry tests as regression guards.

**Rationale**: D-012 anticipates that existing contracts assert the old presentation. Tests must
change only where the specification deliberately amends behavior, and must not weaken unrelated
coverage.

**Alternatives considered**:

- Delete the old contracts: rejected because they protect publication, gating, and safe external
  behavior that remain in force.
- Assert implementation class names instead of observable behavior: rejected by Principle VIII.

## R-010 — Spanish inventory must account for every new key explicitly

**Decision**: Add every new English leaf to `es.ts` with owner-approved Spanish text and list it in
`approvedSpanishStructuralKeys`. The translation-inventory inline snapshot must continue to contain
no new fallback keys.

**Rationale**: FR-030/FR-070/SC-010 require full parity, and the existing inventory test deliberately
tracks every fallback. Adding English-only keys would create a visible fallback defect.

**Alternatives considered**:

- Rely on English fallback temporarily: rejected because fallback does not satisfy release parity
  and the inventory test would fail by design.
- Machine-translate: rejected by Principle VII.

## Resolved Technical Context

| Topic | Resolution |
| --- | --- |
| Link card placement | `src/pages/product/ui/sections/ProductLinkCard.tsx`, rendered by `ProductLinks.tsx` |
| Link label source | Explicit `cardLabelKey`/`descriptionKey` on `ProjectLink`, with fallback precedence |
| Accessible description | Visible description referenced by `aria-describedby`; project/new-context context visually hidden |
| Demo behavior | Pending demo record never renders; no placeholder or disabled card |
| Process paragraphs | Split resolved string on blank lines into `<p>` elements inside `[data-process-intro]` |
| Ecosystem copy | Approved Walday keys; existing `ProductSiblingNav`; copy-only current state |
| Walday zoom | `galleryPresentation: 'width-scroll-zoom'`; shared viewer unchanged |
| Preview | Example rows become non-link dashed cards |
| Design tokens | Existing card, surface, spacing, target, and focus tokens only |
| Dependencies | None |
| Publication | Unchanged; both products remain unpublished and `noindex` |
