# Quickstart: Guide to Validate Public Live Demo Links and Availability Status

**Feature**: `022-live-demo-links`

This guide validates the implemented feature against record/rendered contracts and quality gates.
It assumes the owner approval recorded in D-025 with the approved destinations verified on
2026-12-15.

## 1. Prerequisites

- Node.js 26 LTS (`cat .nvmrc`, `node --version`).
- Dependencies installed with `npm ci`.
- No unrelated uncommitted changes.

## 2. Quality gates

Run from the repository root:

```bash
npm run lint
npm run format:check
npm run typecheck
npm run test
npm run build
```

Expected:

- All commands exit `0` with no unexpected warnings or unhandled rejections.
- No new dependency, route, token, metadata, or prerender output appears in the diff.

## 3. Focused contract checks

```bash
npx vitest run src/test/live-demo-links.contract.test.tsx
npx vitest run src/test/project-link-card.contract.test.tsx
npx vitest run src/test/walday-links.contract.test.ts
npx vitest run src/test/walplay-links-publication.contract.test.ts
npx vitest run src/test/ecosystem.contract.test.tsx
npx vitest run src/test/walday-content.contract.test.tsx
npx vitest run src/test/walday-production-gating.contract.test.tsx
```

Expected outcomes:

| Suite | Proves |
| --- | --- |
| `live-demo-links` | Status and demo records for both products; two-card order, exact URLs, localized copy, accessible names/descriptions, keyboard/focus, external attributes; absence on Home/footer; documentation record assertions. |
| `project-link-card` | Existing Project Link Card pattern renders GitHub then Live Demo with localized labels and safe external behavior. |
| `walday-links` | Walday demo link approved with exact URL/date/reference and Available status. |
| `walplay-links-publication` | Walplay demo link approved with exact URL/date/reference and Available status; readiness aggregate expectations unchanged. |
| `ecosystem` | Home cards show Available in English and Disponible in Spanish for both products; no Functional prototype wording. |
| `walday-content` / `walday-production-gating` | Product page surfaces the approved demo card and status with no fabricated claims. |

## 4. Manual verification in the built site

Start the local preview server from the existing scripts and inspect:

1. `/` and `/es/` — Home ecosystem cards show **Available** / **Disponible**; no Live Demo card.
2. `/products/walday` and `/es/products/walday` — status is Available / Disponible; `#links`
   shows GitHub then Live Demo; Live Demo targets exactly `https://walday.waldir04.workers.dev/`
   in both locales; activating it opens a new context.
3. `/products/walplay` and `/es/products/walplay` — same checks with exactly
   `https://walplay.waldir04.workers.dev/`.
4. Footer on each locale — no Live Demo card.
5. Keyboard-only navigation to each Live Demo card — visible focus indicator; accessible name
   includes label, product name, and localized new-tab announcement.
6. Sibling navigation — status matches the Home/detail status wording for the sibling product.

## 5. Documentation verification

- Confirm `docs/decisions/D-025-live-demo-links-and-availability-status.md` records both URLs,
  verification date `2026-12-15`, same-URL language rule, Available/Disponible status, D-012
  vocabulary preservation, and D-018 supersession.
- Confirm the three content documents no longer describe the live demo as pending deployment or
  require functional-prototype presentation, while retaining evolving-product narrative and
  implemented-vs-planned distinctions.
- Confirm `docs/product-overview.md`, `docs/design/*`, and `.specify/memory/constitution.md` are
  unmodified.
