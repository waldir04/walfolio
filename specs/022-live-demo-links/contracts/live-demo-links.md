# Contract: Live Demo Project Link Cards

**Feature**: `022-live-demo-links`

This contract defines the approved project link records and the rendered two-card section on each
product detail page.

## 1. Approved link records

`src/pages/product/model/content.ts`:

| Product | Order | `kind` | `id` | `href` | `external` | `newContext` | `lastVerified` | `approval` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Walday | 1 | `source` | `walday-link-source` | `https://github.com/waldir04/walday` | `true` | `true` | `2026-12-04` | unchanged prior approval |
| Walday | 2 | `demo` | `walday-link-demo` | `https://walday.waldir04.workers.dev/` | `true` | `true` | `2026-12-15` | `approved`, ref `D-025` |
| Walplay | 1 | `source` | `walplay-link-source` | `https://github.com/waldir04/walplay` | `true` | `true` | `2026-12-07` | unchanged prior approval |
| Walplay | 2 | `demo` | `walplay-link-demo` | `https://walplay.waldir04.workers.dev/` | `true` | `true` | `2026-12-15` | `approved`, ref `D-025` |

Demo records keep `labelKey: 'product.linkKinds.demo'`, `cardLabelKey:
'product.linkCards.demo.label'`, and `descriptionKey: 'product.linkCards.demo.description'`.

Rules:

- Approved demo records must have a non-empty `href` and non-null `lastVerified`.
- URL values are byte-exact, include the trailing slash, and have no locale parameters or localized
  paths appended.
- Walday never shows Walplay's URL and vice versa.
- No placeholder, disabled, coming-soon, fabricated, or dead demo link may be rendered.
- Source records and their verification metadata remain unchanged.

## 2. Rendered section (`#links`)

On each product detail page, in both locales:

- Exactly two project link cards render, in order: GitHub card first, Live Demo card second.
- Both are whole-card native `<a>` elements with `data-project-link-card="true"`.
- Both have `target="_blank"`, `rel="noopener noreferrer"`, and `data-external="true"`.

Localized copy:

| Locale | Card | Card label | Description |
| --- | --- | --- | --- |
| `en` | GitHub | `GitHub` | `Explore the source code and development history.` |
| `en` | Live Demo | `Live Demo` | `Explore the deployed application.` |
| `es` | GitHub | `GitHub` | existing Spanish GitHub description |
| `es` | Live Demo | `Demo en vivo` | `Explora la aplicación desplegada.` |

Accessible behavior:

- `aria-label` equals `${cardLabel}, ${productName}, ${common.externalNewContext}` where the
  new-context announcement is the approved localized text (`opens in a new tab` in English).
- The visible description element has an `id` referenced by `aria-describedby` on the link.
- The card is keyboard-focusable via native anchor semantics with the existing visible focus
  outline and minimum target size.
- The label text and description appear visibly inside the card.
- No nested interactive elements exist inside the anchor.

## 3. Placement exclusion

- Home ecosystem cards render no Live Demo project link card.
- Site footer renders no Live Demo project link card.
- No other page renders a Live Demo project link card.

## 4. Component reuse

- `ProductLinks.tsx` is not modified.
- `ProductLinkCard` keeps the existing layout, styling, and icon slots. The GitHub source card
  renders `GitHubIcon`; the owner-approved demo card renders the inline `GlobeIcon` destination
  icon from `src/shared/ui/icons.tsx`; other link kinds keep the existing `link` icon branch.
- Both cards retain the `ExternalLinkIcon` external indicator at the right.
- No new visual pattern, token, component pattern, or layout is introduced; the GlobeIcon follows
  the existing shared inline SVG icon set.

## 5. Verification

`src/test/live-demo-links.contract.test.tsx` (plus updated `project-link-card`,
`walday-links`, `walplay-links-publication`) asserts:

1. Catalog status/approval values for both products.
2. Demo record fields (id, kind, href, external, newContext, lastVerified, approval ref/status).
3. Two-card order and exact destinations on all four detail page/locale combinations.
4. Localized label, description, accessible name, and `aria-describedby` association.
5. External attributes and keyboard focusability.
6. Absence of the Live Demo card on Home and footer.
7. Unchanged GitHub records and destinations.
8. No demo placeholder/link-example element is rendered.
