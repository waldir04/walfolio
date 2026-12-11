# Quickstart: Life Outside Code

**Feature**: `specs/005-life-outside-code` | **Date**: 2026-12-01

Validation guide for the implemented section. It does not contain implementation code.

## Prerequisites

- Node.js 26 LTS (`.nvmrc`).
- Dependencies installed with `npm install`.
- An owner-approved photograph is optional; the section must validate without one.

## Commands

```bash
npm run dev
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

## Scenario 1 — Published section in the page order

1. Start the app with `npm run dev` and open the landing page.
2. Scroll past Wal Ecosystem and Video Introductions (if present).
3. Confirm the Life Outside Code section appears immediately after Video Introductions and before
   Contact; if Video Introductions is absent, confirm it appears after Wal Ecosystem.
4. Confirm exactly one H2, the approved heading, the approved note, no CTA, and no extra caption.

**Expected**: the section is a single compact band, visually secondary, with no navigation entry.

## Scenario 2 — English and Spanish

1. Confirm the English heading and note match D-007.
2. Switch the site language to Spanish.
3. Confirm `La vida fuera del código` and the approved Spanish note render from the catalog.
4. Confirm no hardcoded English copy and no machine-translated text.

**Expected**: both locales render the approved copy; the document language reflects the active locale.

## Scenario 3 — No photograph

1. With the production image record in the `absent` state, open the page.
2. Confirm the section renders as a single column with no media frame, no dashed slot, and no empty
   second column.
3. Confirm the band rhythm and spacing remain intact.

**Expected**: text-only section, no layout gap, no pending asset marker in the release build.

## Scenario 4 — Approved photograph (when a file exists)

1. Supply the owner-approved photograph with rights, dimensions, alt text, and any required consent.
2. Confirm the image preserves its intrinsic aspect ratio at every width.
3. Confirm space is reserved before load and the image is lazy-loaded below the fold.
4. Confirm the alt text is factual, locale-specific, and does not invent context.
5. Confirm the image does not cause layout shift.
6. Temporarily blank one required image field in a scratch copy (for example `src` or `altKey`) and
   confirm the section renders text-only with no media frame; it must not be omitted or show a
   pending-slot marker.

**Expected**: one image, no distortion, no overflow, no fabricated or stock substitute; an incomplete
image record degrades to text-only without omitting the section.

## Scenario 5 — Omitted state

1. Set the content record to `pending` (or remove its approval reference) in a local build while
   leaving the composition entry in place.
2. Confirm the section is absent, with no placeholder, empty band, broken anchor, or dead navigation
   link.
3. Repeat with the content record approved but one Spanish `life.*` key removed from the catalog in a
   scratch copy: confirm the catalog/contract test fails and the section is not treated as approved.
4. Confirm the development-only marker, if used, does not appear in the release build.

**Expected**: omission is clean, a missing approval or Spanish key is a defect rather than a silent
English fallback, and the rest of the page is unchanged.

## Scenario 6 — Responsive widths

1. Check 375, 768, 1024, 1280, and 1440 px in both languages.
2. Confirm no horizontal overflow, clipping, or text truncation; Spanish expansion is accommodated.
3. Confirm tablet stacking and the desktop split; confirm the no-image variant is a single column.

**Expected**: the section remains readable and compact at every width.

## Scenario 7 — Keyboard and screen reader

1. Navigate with the keyboard only.
2. Confirm the section heading is announced at level 2, the reading order is logical, and no trap
   exists.
3. Confirm meaningful images expose approved alt text and decorative elements are hidden.

**Expected**: no keyboard trap, one H2, no color-only meaning.

## Scenario 8 — Release checks

1. Run all five canonical commands; each must pass.
2. Confirm the dependency manifest is unchanged.
3. Confirm no third-party request, analytics, or tracking is introduced.
4. Confirm no header or footer navigation entry references the section.
5. Confirm the release build contains zero development markers for this section.
6. Perform a Lighthouse or equivalent measurement of the landing page if a runner is available
   (Principle IX). Record the result, or record it as not measured; do not claim an unperformed
   performance result.

**Expected**: all gates pass; omissions are clean; no new dependency or request; any performance
measurement is reported honestly.

## Evidence rules

- Capture screenshots or recordings from the running implementation only.
- Do not present mockups, design references, or fabricated images as evidence.
- Label the responsive evidence as Proposed, not verified against an Airfolio reference.
- Do not claim public WCAG conformance; WCAG 2.2 AA is the internal target (D-014). Full English/Spanish parity is required by D-010.
- If a width or state cannot be checked, record it as not checked rather than implying it passed.
