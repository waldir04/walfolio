# Implementation Evidence

This directory is reserved for screenshots captured from the **running implementation** at 1440,
1280, 1024, 768, and 375 px (T078). No captures were produced in the implementation environment
because no browser capture tooling was available; no design reference image and no fabricated
mockup is stored here as evidence.

## Required captures

| Width | File (suggested) | Purpose |
| --- | --- | --- |
| 1440 px | `1440-desktop.png` | Compare against `docs/design/references/airfolio/01.jpg`–`06.jpg` |
| 1280 px | `1280-desktop.png` | Desktop reflow |
| 1024 px | `1024-tablet-landscape.png` | Tablet split/grid behavior |
| 768 px | `768-tablet.png` | Tablet disclosure and stacked splits |
| 375 px | `375-mobile.png` | Mobile single-column layout and disclosure |

## Rules

- Capture from `npm run dev` and the built `dist/` page, never from the reference exports.
- Record every deviation (missing asset/content, accessibility correction, the owner-approved
  language switcher absent from the reference) in `validation.md`.
- Confirm no Walday/Walplay branding or colors replace the Airfolio visual language.
- Until these captures exist, the visual-validation and evidence rows in the release gate remain
  outstanding.
