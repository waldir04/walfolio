# Phase 0 Research: Main Portfolio Landing Page

**Feature**: `002-portfolio-landing-page` | **Date**: 2026-11-28 | **Spec**:
[spec.md](./spec.md) | **Plan**: [plan.md](./plan.md)

## Scope and method

Research asked one question per implementation choice: what is the **simplest maintainable**
mechanism that satisfies the specification without resolving a deferred technology decision,
without inventing content, and without adding a dependency? The existing Spec 001 codebase
(React 19, TypeScript strict, Vite, Tailwind v4, Vitest/RTL/jsdom, axe-core, governed tokens) was
inspected first. The constitution forbids selecting a router, rendering strategy, SSG, or i18n
library, so those remain open; this document records the in-scope mechanism chosen **within** those
constraints.

### Resolved unknowns

The Technical Context contains no remaining NEEDS CLARIFICATION item. Three classes were
deliberately **not** resolved because governance forbids resolving them:

| Item | Status | Handling |
| --- | --- | --- |
| Rendering strategy / indexability evidence (DEF-01) | Deferred | No rendering change; indexability remains a documented release blocker (AC-053) |
| Router (DEF-14) | Deferred | Native fragments on a single page; no router |
| i18n library (DEF-15) | Deferred | Typed catalogue + fallback resolver; no library |
| SSG tool (DEF-16), hosting (DEF-03) | Deferred | No build or deployment change |
| Missing content/assets and remaining decisions (OQ-03, OQ-05, OQ-06, OQ-07 final sign-off, OQ-24, full EN/ES parity content, DEF-01) | Open | Typed pending records + release gate; never fabricated |

---

## R1. Rendering, routing, and metadata posture

**Decision**: Keep the existing single-page client application and static `index.html`. In-page
navigation uses native `<a href="#section-id">` fragments. Page metadata is authored once in
`index.html`. No router, prerenderer, SSG, or head-management library is added.

**Rationale**: The feature is one page with eight sections. Native fragments already provide
shareable URLs, history entries, and no-JavaScript navigation; a router would add routing
semantics the product has not approved (DEF-14). Static metadata in the document head is visible
before any JavaScript executes, avoids duplicate-title behavior from React head hoisting, requires
no build customization, and keeps metadata testable through the existing `?raw` pattern.
Indexability cannot be proven without the deferred rendering decision, so the plan does not
pretend static metadata solves AC-053.

**Alternatives considered**:

- React Router / TanStack Router — unapproved technology, unnecessary for one page.
- Hash-based SPA router — duplicates native fragments' behavior with worse semantics.
- SSG/prerender plugin — DEF-16/DEF-01 unresolved; changes the build contract.
- React 19 `<title>`/`<meta>` hoisting — works, but risks duplicate or late-updated head tags in a
  client-only build and adds a second metadata source; rejected for this feature.
- A JS head manager (`useEffect`) — rejected in favor of one static metadata source plus a minimal
  locale-aware signal updater, avoiding a second metadata source.

---

## R2. Architecture and component placement

**Decision**: Extend FSD-lite as follows:

- `app` — composition root only; no provider is added yet.
- `pages/home/ui/sections` — the eight section components composed by `HomePage`.
- `pages/home/model` — page-scoped section order, content records, approval manifest, and link
  registry.
- `features/site-navigation` — the one real interaction: mobile disclosure state and anchor focus
  transfer.
- `shared/ui` — primitives with multiple consumers (container, section shell/header, buttons,
  cards, tag, divider, asset slot, pending marker).
- `shared/i18n`, `shared/lib`, `shared/config` — catalogues/resolver, date formatting, base-URL
  configuration.

**Rationale**: Constitution IV requires real responsibilities and downward imports. Header,
hero, cards, and footer are page composition, so they belong to `pages/home`. The disclosure and
focus behavior are user interactions, which is exactly what `features` is for. Primitives used by
several sections belong in `shared/ui`. No `widgets` or `entities` layer is justified: there is no
repeated widget composition and no domain model beyond the page.

**Alternatives considered**:

- Put every component in `shared/ui` — violates "shared MUST NOT contain page-specific
  composition".
- One feature slice per section — no section has separable user behavior; over-fragmentation.
- Introduce `widgets` for header/footer — a single consumer; speculative.
- Colocate all content in `HomePage.tsx` — mixes composition and data, hurts testability.

---

## R3. Content model and approval gating

**Decision**: Model page content as typed, page-scoped records in `pages/home/model/content.ts`:

- Section records (id, order, heading key, nav label key, surface, boundary).
- Capability, role, and product records with structured data (dates as data, not strings) and an
  approval status/reference.
- A page approval manifest covering headings/nav labels, body copy, CTAs, contact destinations,
  assets, and metadata, each with `status: 'pending' | 'approved'` and an approval reference for
  approved entries.
- Copy itself lives in `shared/i18n/en.ts`; records reference keys. Dates and identifiers live in
  content records so they are not duplicated per language.
- Pending body content and assets render through `PendingContent`/`AssetSlot`, visibly marked as
  development state (FR-076) and enumerated by a release aggregate.
- A content test asserts schema integrity, counts, uniqueness, link resolution, and that no
  component contains literal page copy.

**Rationale**: The spec's central risk is invented content. A typed manifest makes honesty
verifiable in code review and tests while allowing structure, navigation, and accessibility to be
built and validated before content arrives. Structured dates satisfy FR-044/FR-111 and `Intl`
formatting. Keeping copy in the translation catalogue avoids duplicating strings between content
and i18n.

**Alternatives considered**:

- Inline copy in components — prohibited by FR-106 and constitution VII.
- CMS or JSON remote content — out of MVP scope and static boundary.
- MDX/content collections — new content pipeline and SSG decision; unapproved.
- A single flat `content.ts` with strings — duplicates translation keys and bypasses i18n.
- Rendering nothing while pending — section presence and navigation cannot be validated.

---

## R4. Internationalization without a library

**Decision**: Expand `src/shared/i18n/en.ts` into section-scoped keys (`header`, `hero`,
`skills`, `about`, `experience`, `ecosystem`, `contact`, `footer`, `common`, `meta`). Add
`es.ts` typed as a deep partial of the English catalogue (empty until Spanish copy is approved).
Add `messages.ts` with a `Locale` union (`'en' | 'es'`), a `getMessages(locale)` resolver that
falls back per key to English, and an assertion that a missing English key is a programming error
(never a raw key on screen). Add `locale.tsx` with an in-memory `LocaleProvider`/`useLocale`
(default `'en'`, no URL, no persistence, no router) and a header `LanguageSwitcher`. Use
`Intl.DateTimeFormat` via `shared/lib/formatDateRange.ts`.

**Rationale**: The required behavior is per-key fallback, no raw keys, one page structure, an
owner-approved switcher without a reload, and locale-sensitive dates. A typed record, a resolver,
and a minimal React context deliver exactly that with no runtime dependency and no loading
infrastructure. Full English/Spanish parity (D-010) remains a release gate, so the switcher shows
complete approved content in each locale, with English fallback only as a defect safeguard, and
never invents content. The switcher selects no router and emits
no `hreflang` without an approved base URL.

**Alternatives considered**:

- `i18next` / `react-intl` / `@lingui` — DEF-15 is open; new dependency.
- Duplicate English/Spanish page components — prohibited by FR-107.
- URL/route-based locale switching — selects routing/hosting behavior and is deferred (DEF-14,
  DEF-03); the in-memory switch satisfies the confirmed requirement without it.
- Hardcoded English with a `TODO` — prohibited.

---

## R5. Navigation and focus transfer

**Decision**: Render real fragment links. Add `useAnchorFocus` (in `features/site-navigation`)
that:

- Hears plain left-click activation of `a[href^="#"]` and, after the browser performs navigation,
  focuses the destination heading or focusable section start with `{ preventScroll: true }`.
- Hears `hashchange` for browser back/forward and direct fragment changes.
- Ignores modified clicks, non-primary buttons, and links with a different path.
- Does not move focus on initial page load (the browser restores the fragment position; stealing
  focus on load is surprising).
- Is mounted once by `HomePage`; section headings receive `tabIndex={-1}` so they are focusable
  without entering the normal tab order.

The header is **not sticky** by owner decision (OQ-08 resolved as non-sticky); no anchor can be
covered by it. Reduced motion
is already handled globally (`scroll-behavior: auto` under `prefers-reduced-motion`). The skip link
is the first focusable element and targets `#main-content`.

**Rationale**: Native links preserve URL fragments, middle-click, open-in-new-tab, and no-JS
behavior; only focus transfer needs JavaScript (FR-011). A delegated listener avoids per-link
handlers and centralizes behavior. Not moving focus on load avoids a page-load focus trap and is
the conventional expectation.

**Alternatives considered**:

- Buttons with `scrollIntoView` — loses fragment URLs and native link semantics.
- Per-link `onClick` handlers — duplicated logic and more edge cases.
- A router's scroll restoration — unapproved router.
- Focus without `preventScroll` — double scroll/jump.
- Sticky header with `scroll-padding-top` — rejected; OQ-08 resolved as non-sticky.
- `scroll-behavior: smooth` always — violates reduced motion.

---

## R6. Mobile navigation disclosure

**Decision**: Implement a controlled disclosure in `features/site-navigation`:

- Trigger is a `<button type="button">` with `aria-expanded`, `aria-controls`, and a visible label
  (icon plus text or an accessible name in the current locale).
- Controlled region (`nav`/list) is hidden with the `hidden` attribute when closed; no hover
  dependency; the same links are always present for keyboard users when open.
- Escape closes and returns focus to the trigger.
- Choosing a destination closes the menu, then focus moves to the section heading via R5.
- Closing by Escape/trigger returns focus; resize to desktop hides the trigger and shows the links.
- Behavior is a small reducer/hook (`useDisclosure`), not a library.

**Rationale**: FR-013/FR-014 and AC-006 require explicit expanded state, Escape, close-on-select,
and focus return. `hidden` removes links from the accessibility tree and tab order when closed,
which is the correct state model. A controlled button gives full keyboard control that native
`<details>` lacks (Escape/focus return are not native).

**Alternatives considered**:

- `<details>/<summary>` — no native Escape close or focus return; closing on selection needs JS
  anyway; disclosure state semantics are less explicit for a nav menu.
- CSS-only checkbox/dropdown — inaccessible and state is not programmatic.
- Headless UI/Menu library — unapproved dependency for one disclosure.
- Always-visible links wrapped onto multiple rows — FR-013 requires an accessible disclosure
  pattern at tablet/mobile.

---

## R7. Metadata and the base-URL guard

**Decision**: Keep one metadata source in `index.html` for the default locale: one `<title>`, one
description, share title/description/image once approved, and no canonical/`hreflang` while
`src/shared/config/site.ts` has `baseUrl: null`. The active locale's approved record resolves from
the `meta` catalogue (approved Spanish required for release; English fallback only as a runtime
defect safeguard, never machine translation) and is applied at runtime. A document test parses `index.html?raw` and fails if a
canonical or alternate link appears while `baseUrl` is `null`, or if more than one title or
description exists. Share metadata is omitted until approved copy/image exists (OQ-15/OQ-23).
Document `lang` reflects the active locale (`en` default, `es` after switching); the switcher
updates `lang`, title/description/share, and locale signals without adding canonical or `hreflang`.

**Rationale**: The clarification and FR-117 make "emit nothing until an approved absolute base URL
exists" mandatory. Encoding the guard as a test turns a prose rule into a regression barrier.
A single metadata source is the simplest approach with no rendering assumption and no
duplicate-source risk. When OQ-15/OQ-23/OQ-24 are approved, the same test file gains fixture-based
coverage for the canonical/alternate branch, or the real values are added and the test updated
deliberately.

**Alternatives considered**:

- Emit canonical from `window.location` — violates the no-guess rule and emits a deployment URL.
- Placeholder domain — explicitly prohibited.
- Metadata in React components — duplicate head sources and late availability; rejected in R1.
- A build-time metadata injector — build customization for a single static block.

---

## R8. Token governance delta

**Decision**:

1. Add `--color-teal-primary-accessible: #08837b` to `tokens.css`; use it only for text-bearing
   primary buttons (`button.primary-accessible`). Keep `--color-teal-primary` unchanged.
2. Add `--layout-target-min: 44px` to `tokens.css` after recording `layout.target-min` as
   `Proposed` in `design-system.md` §4.1. Consume it for the minimum block size of controls and
   standalone links, with token spacing padding to reach 44 × 44 effective area.
3. Implement diagonal boundaries as one decorative inline SVG primitive with token-driven fill and
   `aria-hidden`; geometry belongs to the recreated asset, not to arbitrary CSS values.

**Rationale**: `color.teal-primary-accessible` is already documented as Proposed/Provisional with
calculated contrast ≈4.62:1; the codebase simply has not consumed it. FR-090's 44 px is a
confirmed requirement but has no token, so the smallest compliant step is a Proposed token rather
than a raw literal. The diagonal is a verified composition device with no measurements; an SVG
asset avoids inventing geometry tokens and keeps color tokenized. If `layout.target-min` is not
approved, the fallback is `--space-8` (48 px) plus padding and a documented deviation — never a
raw value or waived failure.

**Alternatives considered**:

- Use the verified teal for white text — below 4.5:1, prohibited.
- Use Tailwind's default `min-h-11` — a raw 44 px outside the governed token source.
- Add diagonal geometry tokens — unnecessary design-system surface for a decorative asset.
- CSS hard-coded `clip-path` polygon — arbitrary geometry values.
- Apply the darker teal everywhere — prohibited by FR-084 and the design system.

---

## R9. Target-size verification strategy

**Decision**: Enforce the element-category rule in three layers:

1. **Design/implementation**: all controls and standalone links are built from primitives that set
   `min-block-size: var(--layout-target-min)` and inline padding from spacing tokens; card links
   and footer/contact links get padded hit areas.
2. **Source contract test**: scans the control/link primitives and asserts the target token is
   applied; asserts inline prose links are not styled as targets.
3. **Manual measurement**: quickstart defines how to measure the activated area (including padding)
   for each category at each width; failures are recorded, never suppressed.

**Rationale**: jsdom has no layout engine, so automated pixel measurement is impossible and a fake
assertion would be worse than none. The source contract prevents regressions in the primitives
that carry the rule; the manual step remains the evidence required by AC-040/AC-131.

**Alternatives considered**:

- Playwright/visual E2E — not an approved CI gate; heavy dependency.
- axe target-size rule — cannot run meaningfully without layout.
- Suppressing failures — explicitly prohibited.
- Applying 44 px to inline prose links — harms text flow and is explicitly exempt.

---

## R10. Visual composition and responsive behavior

**Decision**: Reproduce the adapted reference with a section band map and these mechanics:

| Section | Desktop surface | Top boundary |
| --- | --- | --- |
| Header | White | — |
| Hero | Light (`surface-section-light`) | Straight |
| Skills & Capabilities | Light | Straight (continuous light region; the omitted trust strip leaves no boundary) |
| About Me | White | Diagonal |
| Professional Experience | Light | Straight |
| Wal Ecosystem | White | Diagonal |
| Contact | Navy | Diagonal |
| Footer | Navy | Straight |

- Hero, About, Experience: CSS Grid two-column splits (`layout.hero-text-split` for hero; media
  content split for About/Experience) that stack via the `tablet`/`mobile` token breakpoints when
  the text measure no longer fits.
- Skills: 3–4 groups in equal desktop columns; 5–6 groups across no more than three columns without
  an orphan; two columns at tablet; one at mobile.
- Experience: a single vertical role list beside the supporting media on desktop; media below the
  list when stacked.
- Ecosystem: two columns desktop/tablet, one at mobile; additional products flow without redesign.
- Contact: centered navy band with inverted primary/secondary actions that stack at mobile.
- Footer: brand plus Explore/Connect groups; straight top edge; stacks without overflow.
- No fixed heights; long strings wrap; decorations are reduced/repositioned on small screens.

**Rationale**: This is the exact adaptation in `design-reference.md` and
`implementation-decisions.md`, including retained diagonal boundaries. CSS Grid and token
breakpoints are already available. The continuous Hero/Skills light region is a consequence of the
owner-approved omission of the trust strip, not an invention.

**Alternatives considered**:

- Copy reference pixel heights — band heights vary with diagonal edges and are Approx.
- Keep a boundary between Hero and Skills — would invent a section/surface not in the approved
  adaptation.
- Carousels/grid libraries — omitted interactions do not justify them.
- Fixed card heights or clipped overflow — prohibited by FR-047/FR-089.

---

## R11. Asset and placeholder handling

**Decision**: Every visual is an `Asset` record with role (`meaningful | decorative`), source
status, rights/approval reference, and dimensions/aspect ratio. `AssetSlot` renders an `<img>` only
for approved sources, with alt text only when meaningful and empty alt/`aria-hidden` when
decorative. Pending slots render a visibly marked development placeholder with a fixed aspect
ratio (no fabricated imagery), are listed in the approval manifest, and block release. The wordmark
falls back to the confirmed text "Walfolio" until OQ-17; capability icons are omitted rather than
invented until OQ-22; product cards show honest status text without a visual until OQ-21.

**Rationale**: FR-024, FR-052, FR-097, AC-009, AC-026, and SC-013 prohibit fabricated or stock
imagery. Fixed aspect ratios prevent layout shift (Principle IX). Rendering no icon is honest;
rendering a plausible but fake icon is not.

**Alternatives considered**:

- Stock/AI-generated portraits or product screenshots — prohibited.
- Generic placeholder services — network dependency and misleading.
- CSS gradients as "visuals" for products — would imply finished artwork; use a marked slot.

---

## R12. Testing tooling and scope

**Decision**: Use the existing Vitest/RTL/jsdom/axe stack. Use `fireEvent` and direct `.focus()`
assertions; do not add `user-event`. Disable only axe's `color-contrast` rule in jsdom with the
existing documented reason, and cover contrast manually. Add suites by concern (content model,
page composition, navigation and focus, disclosure, i18n, metadata, accessibility, target-size
source contract, styles contract). Keep the 80% global thresholds.

**Rationale**: The first interactive components exist now, so interaction tests are mandatory
(FR-121–FR-127). `fireEvent` can dispatch keydown/click and supports the focus assertions the spec
requires; `user-event` would be a new dependency for marginal realism. jsdom cannot compute layout
or contrast, so the plan separates what can be automated from what must be manually evidenced.

**Alternatives considered**:

- Add `user-event` — new dev dependency; not justified for the required assertions.
- E2E/visual regression — DEF-19 not approved; adds browsers and CI gates.
- Suppressing console output — prohibited by the console guard.

---

## R13. Release-readiness evidence

**Decision**: Encode what can be encoded (schema integrity, link resolution, no canonical without
base URL, no raw keys, pending-record inventory) and keep the rest as an explicit checklist:
owner approvals for the remaining open decisions, approved assets, base URL, DEF-01 indexability decision, five quality
gates, manual keyboard/contrast/target-size results, and captured visual evidence at 1440 px plus
the four responsive widths. A page with any pending record is not releasable.

**Rationale**: The spec's Section 12 ties release to acceptance, approvals, and validation. Tests
prove behavior; they cannot prove owner approval or visual fidelity. Keeping these separate avoids
the forbidden practice of treating green tests as content approval.

**Alternatives considered**:

- Treating `test`/`build` passing as release approval — false and prohibited.
- Automatically filling pending content to green the suite — prohibited.
