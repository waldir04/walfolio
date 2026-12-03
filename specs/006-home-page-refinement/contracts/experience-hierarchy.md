# Contract: Professional Experience Hierarchy

**Feature**: `specs/006-home-page-refinement/spec.md`
**Applies to**: `src/pages/home/ui/sections/ExperienceSection.tsx`,
`src/pages/home/model/**`, `src/shared/ui/Disclosure.tsx`

## Structure

Three independent levels:

1. **Employer** — Globant, Scotiabank Colpatria, Domicilios.com, Joonik.
2. **Project / Client Engagement** — only under Globant: Aeroméxico, Pluto TV, Disney Parks, Royal
   Caribbean, Sportian.
3. **Achievement** — belongs to exactly one project; never shared or reordered across projects.

Scotiabank Colpatria, Domicilios.com, and Joonik expand to role details only. They have no project
or client sub-levels and do not inherit Globant’s engagements.

## Collapsed State

- Each employer card shows organization, role title, and employment dates while collapsed once
  approved.
- The control uses a downward chevron with `View details` (`Ver detalles`) while collapsed and an
  upward chevron with `Hide details` (`Ocultar detalles`) while expanded, consistently at all three
  levels.
- The whole control is one clearly identifiable, keyboard-operable native button.
- The control exposes `aria-expanded="true|false"` and `aria-controls` pointing at its panel, and its
  accessible name identifies the controlled content.
- The panel is removed from the tab order and accessibility tree while collapsed.

## Expansion Behavior

- Each employer card expands and collapses independently.
- Each project expands and collapses independently; opening one does not close another.
- Each achievement expands and collapses independently; opening one does not close another.
- Expanding or collapsing a parent does not merge, reorder, or detach child content.
- A project retains its client identity when expanded; an achievement remains visually and
  structurally inside its project.

## Content

When approved, an expanded project may present:

- client name;
- project context;
- participation period;
- technologies used;
- responsibilities or contributions.

No data may be invented, rounded, or assumed uniform across projects. Pending facts are omitted in
production and marked in Development Review Mode.

## Right Column

- The right column uses an abstract or typographic composition.
- It must not contain another personal photograph.
- The decorative composition is hidden from assistive technology.

## Motion

- Expand/collapse animates content height/layout together with a subtle opacity transition and a
  chevron rotation consistent with the expanded state. Both directions animate smoothly.
- The duration and easing come from the Proposed `motion.duration-fast` and
  `motion.easing-standard` tokens documented in `docs/design/design-system.md`; no arbitrary
  duration or easing bypasses the token system.
- The transition must not clip content, cause an abrupt layout jump, block interaction, delay
  access, or hide focus rings.
- Under `prefers-reduced-motion: reduce`, the transition is removed and the change is instantaneous.
- When content is collapsed, it must not remain focusable or exposed to assistive technology.
- No animation library or additional dependency is used.

## Responsive

- At mobile widths the hierarchy stacks without losing level association.
- Long Spanish employer, project, or achievement text wraps without clipping or horizontal
  overflow.
- Controls meet the 44 px effective target.
- Keyboard order follows employer → its projects → their achievements, then the next employer.

## Test Contract

- Four employers render from approved fixtures; Globant has exactly five client engagements.
- Employer, project, and achievement controls expose `aria-expanded`.
- All three levels show a downward chevron with `View details` collapsed and an upward chevron with
  `Hide details` expanded, in both locales; no `+`/`−` text-only control remains.
- Two projects can be open simultaneously; expanding a third does not close them.
- Achievements from different projects remain associated with their own project.
- Non-Globant employers expose no project sub-level.
- Keyboard activation works; no background focus is possible while a panel is collapsed.
- Reduced-motion behavior is asserted through the absence of the transition class or equivalent.
- The transition covers both expansion and collapse, and the chevron rotation follows the state.
- `axe-core` reports no unexpected violations.
