# Contract: Wal Ecosystem and Video Introductions

**Feature**: `specs/006-home-page-refinement/spec.md`
**Applies to**: `src/pages/home/ui/sections/EcosystemSection.tsx`,
`src/shared/ui/ProductCard.tsx`, `src/entities/product/**`,
`src/features/video-introductions/**`

## Wal Ecosystem

### Cards

- Exactly two cards: Walday and Walplay, side by side on desktop and stacked on mobile.
- Each card presents, when approved:
  - product name;
  - brief description;
  - exactly one availability state;
  - an Explore project action;
  - an optional real product visual.
- No third card, future product, external application link, price, roadmap, or maturity claim.

### Availability

Exactly one of:

- In development / En desarrollo
- Functional prototype / Prototipo funcional
- Available / Disponible

No state is assigned without owner approval. Production omits the state when unassigned. Development
Review Mode shows a neutral pending marker (OQ-06, resolved 2026-12-03).

### Detail Action

The action targets an internal Walfolio product detail page, never the product application directly.

- **Published detail page**: a real link with `href` to the internal page.
- **Unpublished detail page**: a visible non-link control with:
  - `aria-disabled="true"`;
  - no `href`;
  - the localized “Coming soon” / “Próximamente” label.

The pending action must not be a dead link, a hidden control, or an external redirect.

## Video Introductions

### Configuration

- One general enablement flag.
- Independent English and Spanish enablement flags.
- Independent approved asset/copy records per language.
- Availability is explicit configuration; it is not inferred from a file or URL.
- Video availability is independent of the active site locale.
- The configuration lives in `features/video-introductions/model/videoConfig.ts`; the owner
  approves flags and assets. Production additionally requires approved assets and copy.

### Visibility Matrix

| General | EN enabled | ES enabled | Production result | Review result |
| --- | --- | --- | --- | --- |
| off | any | any | section hidden | section hidden |
| on | off | off | section hidden | section hidden |
| on | on | off | English only, no selector | English or provisional placeholder |
| on | off | on | Spanish only, no selector | Spanish or provisional placeholder |
| on | on | on | both viable languages, selector | both, with provisional placeholders if needed |

Production omits an enabled language whose assets/copy are unapproved or unavailable. If no enabled
language remains viable, production hides the entire section. Production never presents a
placeholder as a real introduction.

### Player

- Reuses the existing native `<video controls>` and language control behavior.
- No autoplay, loop, background playback, or new player dependency.
- No caption track or transcript in the MVP (D-003); the limitation notice remains.
- Switching language starts the other version paused at its beginning.
- A single viable language renders no selector.
- The selector offers only viable languages.

## Test Contract

- Ecosystem renders exactly two cards and zero third/future cards.
- Unpublished detail pages render a non-link with `aria-disabled`, no `href`, and the localized
  coming-soon label.
- Published detail pages render an internal link and never the product application.
- All four video enablement combinations produce the specified visibility.
- One-language operation omits the selector.
- Production omits enabled but unapproved languages and hides the section when none remain.
- Review mode may show provisional placeholders clearly marked.
- `axe-core` reports no unexpected violations.
