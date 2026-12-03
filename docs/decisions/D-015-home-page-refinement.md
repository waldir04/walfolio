# D-015 — Home Page Refinement

**Status**: Accepted (implementation decision record; release content remains pending)
**Date**: 2026-12-03
**Feature**: `specs/006-home-page-refinement/`

## Context

The home page refinement replaces the inline mobile navigation disclosure with a native modal
dialog, rebuilds Professional Experience as an employer → project → achievement hierarchy, adds the
Wal Ecosystem detail action, and makes video availability configuration-driven.

## Decision

1. **Native mobile dialog.** The mobile and tablet menu is a native `<dialog>` opened with
   `showModal()`. Native modal semantics supply top-layer rendering, background inertness, focus
   containment, Escape dismissal, and focus return. No manual focus trap, `inert` toggling, or
   `role="dialog"` is added. Header navigation no longer lists Contact; a single Contact CTA is
   rendered in the desktop header, and the same CTA is rendered inside the overlay below the desktop
   breakpoint.
2. **Configuration-owned video enablement.** Video availability is explicit configuration in
   `src/features/video-introductions/model/videoConfig.ts`: one general `enabled` flag, independent
   `en`/`es` flags, and per-language approved asset records. Availability is never inferred from a
   URL or file presence. Production additionally requires approved assets and copy, omits an
   enabled but unviable language, and hides the section when no language remains viable.
3. **Production fail-closed / review separation.** Production omits pending copy, facts, states,
   imagery, destinations, and review markers. Development Review Mode remains a separate entry that
   may render clearly marked provisional placeholders and the neutral pending product-state marker
   (OQ-06).
4. **Motion token.** The Proposed `motion.duration-fast` and `motion.easing-standard` tokens are
   documented in the design system before use and remain subject to OI-01/owner approval. Reduced
   motion makes the disclosure instantaneous.
5. **Mobile header control cluster.** Below the desktop breakpoint the header renders a hamburger/X
   icon trigger in the upper-right with a changing accessible name (`Open menu`/`Close menu`),
   `aria-expanded`, and `aria-controls`. The flag-plus-code language selector sits immediately to its
   left. Options show the official United States flag (50 stars, 13 stripes) and the civil Spain flag
   (red-yellow-red, no coat of arms) plus visible `EN`/`ES` codes in a 32 px × 16 px slot, preserving
   native aspect ratio without cropping or distortion. While the overlay is open, its top bar
   reproduces this cluster (selector and X trigger) as the only visible controls, with no duplicated
   brand and no bottom close button; the underlying header is inert through native modal semantics.
   Desktop header placement and navigation distribution are unchanged.
6. **Single-image Hero.** The secondary decorative Hero brush is removed. The personal portrait is
   the only Hero visual, the two-column desktop composition is preserved, and the two Hero actions
   stack at equal width on mobile while remaining anchors with their approved destinations.
7. **Disclosure controls and motion.** Employer, project, and achievement disclosures use a borderless,
   left-aligned control with `View details`/`Hide details` (`Ver detalles`/`Ocultar detalles`)
   instead of text-only `+`/`−`. The chevron sits in a small pale-teal circular affordance with a
   teal stroke and the control uses the pointer cursor, so it reads as interactive without a
   container outline. Client engagements stack with no inter-item gap; their own padding provides
   the separation, avoiding an extra gap before the card's bottom edge. Expansion animates height/layout, opacity, and chevron rotation with
   `motion.duration-fast` and `motion.easing-standard`; the collapsed panel is removed from the tab
   order and accessibility tree, and reduced motion is instantaneous. No animation or icon library
   is added.

## Supersessions

This decision supersedes the following earlier requirements, which no longer describe the intended
home-page behavior:

- **Spec 002** FR-013, FR-014, FR-021, FR-046, and FR-053 (inline disclosure navigation, duplicated
  Contact header entry, flat experience list, and both-language video publication gate).
- **Spec 004** both-language video publication gate. The replacement is the general-plus-per-language
  configuration described above.

The superseded requirements remain part of their historical specifications; this record is the
authoritative statement that the behavior has changed. Release remains blocked by the pending §7
content and assets, OI-15, and the deferred rendering/hosting decisions until owner approval.
