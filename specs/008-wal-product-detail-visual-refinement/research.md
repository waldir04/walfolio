# Research: Wal Product Detail Visual Refinement

**Feature**: `specs/008-wal-product-detail-visual-refinement/` | **Date**: 2026-12-04

**Purpose**: Resolve the implementation approach for the approved delta specification without changing the existing architecture, publication model, or dependency set. No `NEEDS CLARIFICATION` item remains.

## R-01 — Unified gallery composition

**Decision**: Use one `ProductGallery` composition driven by the existing `GalleryView`. At desktop width, render the primary screenshot full-width and three secondary screenshots beneath it in a single grid. At narrower widths, let the composition reflow without duplicating images. Use CSS Grid and existing spacing/media tokens.

**Rationale**: The existing gallery view already has `primary`, `secondary`, and ordered unique images for the lightbox. A single grid composition satisfies the requested large-primary/three-smaller layout while preserving the shared component and data model. Four images remain a preferred composition, not a publication requirement.

**Alternatives considered**:
- A new gallery component or product-specific layout — rejected; it would fork the shared page foundation.
- A second carousel or "related screens" block — rejected by Spec 008 and the visual review.
- A CSS masonry layout — rejected; the target composition is deliberate and ordered, not dense masonry.

## R-02 — Remove the duplicate sequence on these pages

**Decision**: The Walday/Walplay resolvers supply no `sequences`. The generic `GallerySequence` type, component, and compatibility remain in the codebase for future products, but the product pages do not render it.

**Rationale**: The current preview duplicates two screenshots in a secondary carousel. Removing the resolved sequence on these pages eliminates duplicate images while retaining a reusable capability that may be valid elsewhere.

**Alternatives considered**:
- Delete `GallerySequence` globally — rejected; it would break compatibility and remove a capability that Spec 007 explicitly preserves.
- Hide only the preview carousel — rejected; production could reintroduce it through content. The page-level resolution rule must apply to both modes.

## R-03 — Native dialog lightbox and scroll containment

**Decision**: Keep the native `<dialog>` opened with `showModal()` and the existing `useImageDialog` opener/focus-return behavior. Size the dialog to the dynamic viewport height minus a small token-driven gap, leaving equal breathing room above and below, and do not let it scroll internally. Structure the content as header / bounded image area / optional caption; the image area absorbs the remaining height and the active image scales with `object-fit: contain`, preserving aspect ratio and the media radius. Overlay previous/next on the image area at the sides, vertically centered, and keep close in the header. Add `overscroll-behavior: contain` to the modal dialog and `overflow: hidden; overscroll-behavior: contain` to `dialog::backdrop` so page scrolling does not chain behind the viewer. Do not add a manual focus trap, `aria-modal`, or root `overflow: hidden`/`position: fixed` scroll locking.

**Rationale**: The native dialog provides the top layer, inert background, Escape dismissal, and focus containment. The current implementation already uses this pattern and passes its focus/escape tests. The viewer must show the whole screenshot; letting the dialog scroll or sizing the image against the viewport rather than its bounded area clips or hides the image in short/landscape viewports. Overlaying the navigation on the image area preserves the full image width. CSS scroll containment addresses background scroll without removing the root scrollbar or disturbing sticky layout.

**Alternatives considered**:
- A custom overlay with `role="dialog"` and a manual focus trap — rejected; more code, more accessibility risk, and contrary to the existing pattern.
- Locking `html`/`body` overflow — rejected; it causes scrollbar removal and layout shift and does not solve backdrop scroll chaining as cleanly.
- A full-screen route lightbox — rejected; it would change routing and URL behavior.
- Letting the dialog scroll when the image is taller than the viewport — rejected; it hides image content and controls and violates the viewport-fit requirement.
- Placing previous/next in a row below the image — rejected; it consumes vertical space and can force image shrinkage or scrolling. Overlaying at the sides preserves image width.

## R-04 — Keyboard navigation

**Decision**: Handle Left Arrow and Right Arrow in the open dialog only. Prevent the default action for those keys while open; leave Escape to the native dialog. Do not intercept arrow keys when the viewer is closed. Use boundary helpers that clamp and disable previous/next rather than wrapping.

**Rationale**: The viewer is a modal context in which arrow keys are expected for image navigation. Scoping the handler to the dialog prevents interference with page scrolling. Native Escape behavior remains authoritative.

**Alternatives considered**:
- Global document key listener — rejected; it could interfere with page scrolling and other controls.
- A carousel-like roving tabindex pattern — rejected; the gallery is a set of independent screenshot buttons, not a composite tab widget.
- Circular navigation — rejected by Spec 008.

## R-05 — Icon strategy

**Decision**: Use inline SVG icons with Lucide-style geometry and a 24×24 viewBox for the back arrow, `chevron-left`, `chevron-right`, and `x`. Mark decorative SVGs `aria-hidden="true"` and put the accessible name on the native `<button>` or link. Reuse existing localized gallery labels. No icon dependency is added.

**Rationale**: Lucide is not installed. Inline SVG avoids a new dependency, keeps the icon set small, and respects the approved stack and dependency governance. The visible text remains on the back link; gallery controls are icon-only but named.

**Alternatives considered**:
- Add `lucide-react` — rejected by the approved constraint and Spec 007's no-dependency plan.
- Text controls — rejected by the approved icon-only visual requirement.
- CSS masks or icon fonts — rejected; unnecessary complexity and weaker control over accessible names.

## R-06 — Adaptive Features layout

**Decision**: Use a responsive grid with `repeat(auto-fit, minmax(min(100%, <token-based minimum>), 1fr))` or equivalent token-driven intrinsic tracks. Do not force three columns. When only one or two capabilities exist, allow the cards to size naturally rather than stretching to an empty three-card row.

**Rationale**: Spec 008 requires the layout to adapt to the actual number of truthful capabilities. CSS Grid intrinsic sizing handles this without JavaScript measurement. The existing `CapabilityCard` and status tag remain unchanged.

**Alternatives considered**:
- Keep the current fixed `md:grid-cols-2 lg:grid-cols-3` — rejected; one or two cards leave an artificial empty composition.
- Flexbox with a fixed basis — possible but less predictable for a variable card count; Grid intrinsic tracks are simpler.
- Add a minimum card count — rejected; it would encourage invented content.

## R-07 — Architecture diagram

**Decision**: Add an optional `ArchitectureDiagram` record with nodes, edges, localized labels, description, evidence id, and approval. Resolve it to a typed view and render a semantic `<figure>` containing an HTML/CSS diagram plus a readable text description of the nodes and relationships. Derive dependency layers from the real edges with a topological pass, group sibling nodes at the same depth, and draw directional labeled connectors only for real edges. Use CSS Grid/Flexbox, existing tokens, and no library.

**Rationale**: The diagram must adapt to each product's actual architecture. A small typed model supports product-specific structures without inventing layers. Deriving layers from the supplied edges communicates hierarchy and flow without storing invented layer names or coordinates. A figure and text alternative keep meaning available when the visual layout is not. CSS/HTML avoids canvas/SVG-chart dependencies and remains maintainable with the existing stack.

**Evidence constraint**: No Walday or Walplay application source exists in this repository (Spec 008 A-011). The research therefore fixes the presentation and model, not the product facts. Preview diagrams remain review-only and production omits them until approved architecture evidence is supplied.

**Alternatives considered**:
- Hard-code one diagram per product in JSX — rejected; harder to keep approval/evidence-gated and less maintainable across content changes.
- Use an SVG diagram library — rejected by the no-dependency constraint.
- A raster architecture image — rejected; it would be harder to make responsive/accessible and could be mistaken for a product screenshot.
- A generic fixed-layer diagram — rejected; it would invent architecture and force both products into one structure.
- A flat grid of node cards followed by a separate edge text list — rejected; it reads as unrelated labeled boxes rather than a connected architecture.

## R-08 — Editorial description and introduction fallback

**Decision**: Add an optional `editorialDescription` localized copy field. When approved, use it as the main introduction description. When absent, fall back to the existing approved `summaryKey`. The audience remains optional and no new publication blocker is added.

**Rationale**: The existing short summary is required for publication and is one sentence. A longer editorial description needs a separate field, but making it mandatory would strengthen the publication gate, contrary to Spec 008. A fallback preserves the existing minimum set and avoids inventing copy.

**Alternatives considered**:
- Reuse `summaryKey` only — rejected; it may not support the desired editorial hierarchy.
- Make a longer description mandatory — rejected; Spec 008 explicitly preserves existing gates and does not make the new composition a blocker.
- Put long copy in preview-only content — rejected; the production model must support approved real content.

## R-09 — Project link display labels

**Decision**: Add an optional `displayLabelKey` to project-link records. When present, it supplies the visible descriptive label; when absent, existing `labelKey` behavior is preserved. The `kind` still drives the type tag and independent gating.

**Rationale**: The current model uses one label for both type and visible text, producing "Source code" as the link name. A separate optional field is the smallest backward-compatible change. Existing content and fixtures continue to compile.

**Alternatives considered**:
- Rename/replace `labelKey` — rejected; it would break existing consumers and contracts.
- Display raw URLs — rejected by the specification and honesty rules.
- Add a new link entity — rejected; unnecessary abstraction.

## R-10 — Technology categories

**Decision**: Add an optional `categoryKey` to stack technical records. Resolve groups by category when present; otherwise preserve the existing flat Technology list. The category label is localized and approval-gated.

**Rationale**: Spec 008 requires grouping technologies by relevant categories. The current model has individual stack records but no category. An optional field is additive and does not require a new entity.

**Alternatives considered**:
- A new `TechnologyCategory` entity — possible but heavier; the optional field meets the requirement with less surface.
- Infer categories from technology names — rejected; categorization must be approved and accurate.
- Hard-code categories in the component — rejected; content/approval would leak into presentation.

## R-11 — Process stages

**Decision**: Reuse the ordered `ProcessRecord[]` as the stage sequence. Render an ordered editorial list with stage titles and descriptions. Do not add a mandatory stage-number field; derive order from the array. Omit the section when no meaningful evidence exists.

**Rationale**: The existing model already supports ordered process records. The visual change is presentation, not a new data structure. Array order is sufficient for the approved sequence.

**Alternatives considered**:
- Add a formal `stages` model with percentages/status — rejected; it would imply a methodology and metrics that may not exist.
- Keep the card grid — rejected by Spec 008.
- Hard-code four illustrative stages — rejected; the examples are not mandatory and would invent process facts.

## R-12 — Image priority and media handling

**Decision**: Keep the primary screenshot eager and marked as the likely LCP candidate with `fetchpriority="high"`; keep secondary gallery images lazy. Preserve dimensions, aspect ratio, `srcSet`/`sizes` where available, and the failed-load frame behavior. Render only the active enlarged image in the lightbox.

**Rationale**: The primary product screenshot is the main visual evidence and likely LCP candidate. Secondary images are below the fold. Existing media fields already support the required metadata. Hidden lightbox images should not compete for initial bandwidth.

**Alternatives considered**:
- Lazy-load every gallery image including the primary — rejected; it risks delaying the main visual.
- Eager-load every screenshot — rejected; unnecessary bandwidth.
- A new image component/library — rejected; the existing image model and element are sufficient.

## R-13 — Preview/production separation and tests

**Decision**: Keep the existing isolated preview graph and resolver. Update the preview content record only as needed for refined intro, gallery (no sequence), diagram, process, links, and labels. Production resolvers continue to require approval/evidence. Extend existing tests in place; add targeted tests for new behavior, update old expectations where the approved composition changed, and keep coverage thresholds unchanged.

**Rationale**: Spec 007's isolation guard and production omission model are already correct. The refinement must not weaken them. Existing tests encode valuable contracts; updating them deliberately is safer than replacing the suite.

**Alternatives considered**:
- New preview entry or second review system — rejected; duplicates the existing mechanism.
- Snapshot-only testing — rejected; behavior and accessibility need explicit assertions.
- Removing old tests — rejected; they protect routes, publication, and preview isolation.

## Modern Web Guidance applied

The plan was cross-checked against the local Modern Web Guidance guides:

- `dialog` — use native `<dialog>` with `showModal()`; do not add `role="dialog"`, `aria-modal`, a manual focus trap, or an unconditional Escape handler.
- `prevent-page-scroll-under-modal-dialog` — use `overscroll-behavior: contain` on `dialog:modal` and `overflow: hidden; overscroll-behavior: contain` on `dialog::backdrop`; do not lock root overflow.
- `accessibility` — meaningful accessible names, `:focus-visible`, target sizing, alt text for informative images, `aria-hidden` for decorative SVGs, and live-region announcements for position changes.
- `css-layout` — use Grid intrinsic tracks and `aspect-ratio` for the asymmetric/adaptive gallery; avoid `overflow: hidden` as a layout fix and avoid positive `tabindex`.
- `optimize-image-priority` — prioritize the likely LCP image and lazy-load offscreen gallery images; do not combine `fetchpriority="high"` with `loading="lazy"`.
