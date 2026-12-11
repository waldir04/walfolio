# Home Media and Accessibility Contract

**Feature**: `specs/012-walfolio-home-updates`  
**Scope**: Approved Home images, icons, alternative text, loading, failure behavior, and the
accessibility baseline for changed areas.

## Images

| Image | Canonical path | Role | Aspect | Alt text | Loading |
| --- | --- | --- | --- | --- | --- |
| Hero portrait | `/images/home/hero-portrait.jpeg` | Meaningful | 1 / 1 | Localized `hero.portraitAlt` | Eager |
| About photo | `/images/home/about-me.jpeg` | Meaningful | 3 / 4 | Localized `about.photoAlt` | Lazy |
| Life photo | `/images/home/life-outside-code.jpeg` | Meaningful | 3 / 4 | Localized `life.imageAlt` | Lazy |
| Walplay screenshot EN | `/projects/walplay/en/home.png` | Meaningful | 1425 / 1892 | Existing `walplay.gallery.home.alt` | Lazy |
| Walplay screenshot ES | `/projects/walplay/es/home.png` | Meaningful | 1425 / 1892 | Existing `walplay.gallery.home.alt` | Lazy |
| Walday screenshot EN | `/projects/walday/en/home.png` | Meaningful | 1425 / 1495 | Existing `walday.gallery.home.alt` | Lazy |
| Walday screenshot ES | `/projects/walday/es/home.png` | Meaningful | 1425 / 1527 | Existing `walday.gallery.home.alt` | Lazy |

Rules:

- The canonical Life filename is `life-outside-code.jpeg`; the double-dot file is renamed, not
  referenced.
- Images declare an aspect ratio (the existing `AssetSlot` contract) so rendering does not shift
  layout.
- Images preserve their aspect ratio; intentional cropping does not remove the subject or essential
  UI.
- No stock, generated, AI, collage, or substitute image is used.
- A meaningful image that fails to load preserves layout and exposes its alternative text; it never
  substitutes another image.
- No placeholder screenshot is used for an approved product card.
- No image request is added beyond the three personal photographs and the two product screenshots.

## Icons

- The six capability icons are conceptual, not brand or technology logos.
- Icons are decorative (`aria-hidden`, not focusable) because the category title conveys the meaning.
- Icons are uniform in size and use the approved soft background and accent treatment through
  existing semantic tokens.
- The GitHub social icon is decorative inside a link whose accessible name carries the meaning.
- No icon-only control lacks an accessible name.

## Accessibility baseline (WCAG 2.2 AA internal target)

- One `main`, one H1, one `banner`, one `contentinfo`, and a sequential heading hierarchy with no
  skipped levels.
- All interactive elements are keyboard reachable and operable in a logical order.
- The skip link remains the first focusable element.
- Every interactive element shows a visible focus indicator.
- Icon-only links and controls have accessible names; new-context links are announced.
- Meaningful images have descriptive localized alt text; decorative visuals are hidden from
  assistive technology.
- Text and interface contrast meets the internal target against the existing token palette.
- Layouts remain usable at 200% text zoom and reflow without loss of content or horizontal scrolling
  at the supported widths.
- Reduced motion is respected for disclosures and transitions.
- Interactive target sizes meet the established 44 px minimum.
- Automated checks report no new violations, but they are not presented as proof of conformance.
- No public WCAG 2.2 AA conformance claim is made.

## Evidence and validation

- Run the existing axe checks on the Home page in both locales.
- Manually verify keyboard order, focus visibility, 200% zoom, contrast, reduced motion, and
  responsive behavior at 375, 768, 1024, 1280, 1440 px and the desktop reference width.
- Capture real implementation evidence; never present design exports or mockups as implementation
  proof.
- Record any width, browser, or interaction that could not be checked.

## Prohibited

- No pending marker, placeholder, provisional label, or review-only text in production.
- No color-only status or error communication.
- No horizontal overflow masking or fixed card heights used to hide content problems.
- No accessibility conformance claim in copy, metadata, or UI.
