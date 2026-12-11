# Contract: Architecture Diagram

**Feature**: `specs/008-wal-product-detail-visual-refinement/` | **Date**: 2026-12-04

## Scope

The Architecture block in Technical Implementation may include one optional, product-specific architecture diagram. The diagram is evidence-gated, rendered with React and CSS, and never invents the product's architecture.

## Input model

`ArchitectureDiagram` as defined in [`data-model.md`](../data-model.md):

- `id`
- `titleKey`
- `descriptionKey`
- `nodes`: `{ id, labelKey, descriptionKey? }`
- `edges`: `{ from, to, labelKey? }`
- `evidenceId`
- `approval`

Validation before production rendering:

- Diagram approved with a non-empty approval reference.
- `titleKey` and `descriptionKey` resolve in both locales.
- At least one node.
- Every edge endpoint references an existing node.
- Every node/edge label resolves in both locales.
- `evidenceId` resolves to approved evidence.
- Content is accurate and free of private endpoints, secrets, internal hostnames, or invented services.

## Presentation

- Render inside a semantic `<figure>`.
- Provide a visible title and/or caption through `figcaption`.
- Render nodes and relationships with HTML/CSS:
  - CSS Grid or Flexbox for layout.
  - Existing typography, spacing, border, surface, and focus tokens.
  - No canvas, SVG chart library, diagram library, or graph library.
- Derive dependency layers from the diagram's own `edges` with a topological pass; do not store or invent layer names or coordinates.
- Group sibling nodes at the same dependency depth into one layer.
- Render a directional, labeled connector only for a real edge. Do not draw decorative arrows or connectors.
- Render edges that do not join adjacent layers as additional real relationships rather than dropping them.
- Fall back to one readable layer when the edges form a cycle or cannot be resolved; do not invent an order.
- Fit the flow within the Architecture column at every supported width. The outer figure is not a card; only actual component nodes carry borders/surfaces.
- The same visual language is shared by both products; node/edge structures may differ.
- The diagram must remain readable at 375, 768, 1024, 1280, and 1440 px.
- Do not use fixed heights that clip node labels.
- Long Spanish labels must wrap without overlap or horizontal overflow.
- Use color plus text/borders/shapes; do not convey meaning by color alone.
- Decorative connectors/arrows are hidden from assistive technology.

## Accessibility

- The diagram must have an accessible name and a text alternative that conveys the actual nodes and relationships.
- Preferred pattern: `<figure>` + `<figcaption>` + a readable description/list that communicates node relationships.
- If a node or relationship is interactive (not required by this specification), it must be a native control with a meaningful name and visible focus.
- Meaningful node labels are text in the DOM, not images of text.
- The diagram remains understandable when the visual layout is unavailable.
- The diagram must not create a keyboard trap or add non-semantic focusable elements.
- Automated axe checks cover the diagram in both locales; manual inspection confirms reading order and text alternative.

## Empty and error states

- No approved diagram: omit the diagram. The Architecture narrative may still render if approved.
- No approved architecture narrative and no diagram: omit the Architecture block or the entire Technical section according to existing conditional-region rules.
- Invalid edge endpoint or missing label: omit the diagram rather than render a partial/misleading structure.
- Production must never render a placeholder diagram, generic layer stack, or invented architecture.

## Preview behavior

- Preview may supply a clearly marked provisional diagram for each product.
- Walday and Walplay preview diagrams must differ in content and may differ in structure.
- Preview diagram labels and descriptions must exist in both locales.
- Preview diagram content is review-only and never production evidence.
- The repository contains no Walday/Walplay application source or approved architecture record (Spec 008 A-011). Provisional preview diagrams therefore cannot be verified against implementation and must not be presented as the actual architecture. Production omits the diagram and the affected section until the owner supplies approved evidence.

## Acceptance evidence

- Diagram renders when approved data exists.
- Diagram omits when data is absent/invalid.
- Node/edge text alternative exists.
- No invented layers/services/private data.
- Responsive checks at all supported widths.
- Spanish expansion does not break the diagram.
- axe and manual reading-order/focus checks.
- Preview diagram is marked review-only and absent from production build.
