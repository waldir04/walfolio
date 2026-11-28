# Contract: Navigation and Links

**Feature**: `002-portfolio-landing-page` | **Type**: Interaction and link-resolution contract

Every rendered link or control must satisfy this contract. Tests enumerate rendered anchors and
compare them with the link registry; manual review verifies behavior.

## Header

| Element | Destination | Rules |
| --- | --- | --- |
| Brand link | `#top` (Hero) | Personal Walfolio/Waldir identity; text wordmark until OQ-17 is approved; accessible name includes the brand |
| Language switcher | EN/ES control, not a destination | Visible at every width, labeled, indicates the active language, keyboard operable, ≥44 × 44; outside the five-link primary nav and outside the collapsed mobile menu (FR-016, AC-050) |
| Primary navigation | `#about`, `#skills`, `#experience`, `#ecosystem`, `#contact` | Exactly these five, in this order (FR-008); labels owner-approved and localized; no Hero, Footer, or extra destination |
| Contact CTA | `#contact` or an approved contact destination | Never a dead link (FR-015) |

- The header contains no cart, shop, pricing, Pages dropdown, or unrelated link (FR-009).
- The mandated navigation order differs from the section order (About before Skills). The
  divergence is intentional per FR-008; do not "fix" it.
- Each control is keyboard operable in a logical order with a meaningful accessible name and a
  visible, unclipped focus indicator (FR-010, FR-095).

## Language switcher

- A header control (not a link, no `href`) offers English and Spanish, shows the active language
  programmatically (`aria-current`/`aria-pressed`) and visually, and is labeled in both locales.
- Switching changes the active locale in memory without a full page reload, updates `lang`,
  title/description/share, and locale signals from the approved localized record or the approved
  English fallback, and does not change the URL (FR-016, FR-110, AC-050).
- It lives outside the primary `<nav>` and the collapsed mobile menu so it stays reachable at every
  width; it is not one of the five navigation destinations.
- No canonical or `hreflang` is added on switch while the base URL is unapproved (FR-112, OQ-24).
- The switcher and its options meet the 44 × 44 effective target rule and use only governed tokens.

## Fragment activation and focus

**MUST**

- Keep `href="#fragment"` on every in-page link; do not replace links with buttons.
- After a user activates a fragment link, move focus to the destination section heading (or an
  equivalent focusable section start) with `tabIndex={-1}` so focus order is not lost (FR-011,
  AC-003).
- Preserve native scrolling; focus with `preventScroll` after navigation.
- Handle repeated activation of the same fragment (where `hashchange` does not fire) and
  back/forward navigation.
- Leave modified clicks (Ctrl/Cmd/Shift/Alt), middle clicks, and non-primary buttons to the browser.
- Not steal focus on initial page load; a direct fragment load scrolls natively.
- Respect reduced motion; navigation must reach the destination with or without animation
  (FR-012, FR-100).
- The header must not obscure the destination; the header is non-sticky (FR-018).

## Mobile/tablet disclosure

| Requirement | Rule |
| --- | --- |
| Trigger | `<button type="button">` with an accessible name and `aria-expanded`; controls the navigation region via `aria-controls` |
| State | Expanded/collapsed conveyed programmatically and visually; never color alone (FR-096) |
| Open | Activates by keyboard and pointer; exposes the same five destinations; no hover dependency (FR-013) |
| Close | Escape closes and returns focus to the trigger; choosing a destination closes and moves focus to the section heading; activating the trigger again closes and returns focus (FR-014) |
| Hidden state | Closed links are removed from the accessibility tree and tab order (`hidden`/unmounted), not merely visually hidden |
| Desktop | Trigger is not rendered; the five links are visible in the header |
| Resize | No focus trap; open state cannot hide content permanently |

- The trigger and the menu are implemented in `features/site-navigation`; no UI library is used.
- `aria-expanded` must change with state; tests assert the attribute, Escape behavior, focus
  return, and close-on-selection.

## Footer and secondary actions

| Group | Contents | Rules |
| --- | --- | --- |
| Explore | `#top`, `#about`, `#skills`, `#experience`, `#ecosystem` | Every link resolves to an existing section; Contact is reached through Connect or the header CTA; no duplicates (FR-065) |
| Connect | Approved contact destinations (email/profiles) | Same approved destinations as the Contact section; icon-only links prohibited; accessible labels required (FR-067, FR-068) |
| Legal | Approved wording only | No invented legal entity or registration (FR-069) |

- Hero primary action targets `#contact`; hero secondary targets `#ecosystem` or `#experience`
  (FR-021–FR-022). Labels are owner-approved copy (OQ-09) and must not invent availability.
- Contact actions use approved destinations only; no form, submission, invented address, or
  response-time promise (FR-057–FR-063).
- No footer newsletter, email capture, shop, cart, utility pages, blog, or commercial content
  (FR-066).

## Link resolution invariant

**MUST**

- Source every `href` from `pages/home/model/navigation.ts` (or an approved product detail path).
- Use only `#fragment` targets that match a rendered `id`; a component must not hardcode a
  destination.
- Render no placeholder (`#`), empty, speculative, or dead link (FR-122, SC-004).
- Render a product detail link only when the destination exists and is approved (FR-053,
  AC-025).

**Test obligations**: enumerate all anchors; assert registry membership, fragment target
existence, unique destinations, exact header order, brand target, no `#`-only hrefs, and no product
link without an approved path.

## External and new-context links

- External destinations are identifiable as external (FR-061).
- If `target="_blank"` is used, the new context is announced in the accessible name (for example a
  localized visually-hidden suffix) (FR-061, FR-124).
- External links use `rel="noopener noreferrer"` when opening a new context.
- No new context is used merely for style; external behavior must be approved with the destination.
- Social icons always carry accessible text names; no icon-only unlabeled link (FR-067).

## Target size (effective area)

| Category | Requirement |
| --- | --- |
| Header/nav links, brand, CTA | ≥ 44 × 44 CSS px effective area including padding |
| Language switcher and its options | ≥ 44 × 44 |
| Buttons and disclosure trigger | ≥ 44 × 44 |
| Standalone card links/actions | ≥ 44 × 44 |
| Footer Explore/Connect links | ≥ 44 × 44 per item |
| Contact actions | ≥ 44 × 44 |
| Links inside running paragraphs | Exempt (inline text flow) |

- Effective area includes padding and spacing, not only the visible glyph (FR-090, FR-131).
- No standalone failure may be waived or suppressed.
- Verify with the manual measurement procedure in `quickstart.md` at every supported width
  (AC-040).

## Keyboard and focus

- Skip link is first, visible on focus, and targets `#main-content`.
- Tab order follows the DOM; the mandated nav order is the source of truth. The language switcher
  sits in a logical order in the header and remains reachable at every width.
- Every focusable element has a visible focus indicator not clipped by overflow or decoration
  (FR-095, AC-041).
- Escape closes the mobile menu; no keyboard trap exists in either state.
