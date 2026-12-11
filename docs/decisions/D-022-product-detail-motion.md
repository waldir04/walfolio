# D-022: Product Detail Motion and Visual Polish

| Field | Value |
| --- | --- |
| Status | Accepted (owner-scoped implementation decision; lightbox and gzip acceptance pending) |
| Date | 2026-12-09 |
| Owner | Walfolio owner |
| Related | `specs/016-product-detail-motion/spec.md`; `specs/016-product-detail-motion/plan.md`; `specs/016-product-detail-motion/contracts/product-motion.contract.md`; `docs/decisions/D-021-shared-motion-system.md`; `docs/design/design-system.md` §9 |

## Context

Spec 015 delivered one shared section-motion contract and adopted section-level entrances on the
product pages. Spec 016 refines the two product detail pages — Walday and Walplay, in English and
Spanish — with restrained, product-shaped choreography: a mount-time hero sequence, a gallery grid
boundary with item stagger and pointer-only hover lift, item staggers in Features, Technical, and
Process, architecture node stagger without connector drawing, and a CSS-only lightbox open fade.
No runtime dependency is added; the approved `motion` package and the 015 tokens are reused.

## Decisions

1. **One motion owner, additive API** — `src/features/section-motion/` remains the only owner of
   `motion/react`, tokens, triggers, and choreography. Spec 016 adds `'gallery'` to
   `ProductSectionId`, `'fade-translate'` to `RecipeVariant`, `as`/`className`/`hoverLift` to
   `RevealItem`, a stagger-only nested variant container inside `RevealBoundary`, and the
   layout-agnostic `HeroSequence`/`HeroGroup` plus `heroPlayback`/`productHeroGroupIndices` models.
2. **Product hero sequence** — The product hero is the second approved mount-time sequence. It has
   zero observers, at most four groups (back link, title, metadata, portrait), and plays once on a
   fresh top-of-page load. It is suppressed for any section hash, reduced motion, history restore,
   no-JS/prerendered output, and print; the portrait uses fade/scale only and never translates.
   Group indices collapse when content is absent, so no empty stagger step is created. The product
   has no action-button group, so the back link is its only action group.
3. **Item recipe** — Product items use `fade-translate` (opacity 0 and 24 px translation, no
   per-item scale). The hero portrait is the only scale in spec 016. Stagger uses the 015 50 ms step
   capped at four batches and 200 ms total spread; extra items join the final batch.
4. **Regions** — Walday and Walplay render the `top` hero sequence plus seven content boundaries
   (`overview`, `gallery`, `features`, `technical`, `process`, `links`, `sibling`; Walplay omits
   absent regions). Gallery uses one 016-owned opacity-only `RevealGroup` boundary; Features,
   Technical, and Process keep their existing 015 boundary and observer and add item orchestration
   inside it; Overview, Links, and Sibling keep only the 015 entrance and receive no items. Hover
   lift appears only on gallery item wrappers and only under `(hover: hover) and (pointer: fine)`.
   The lift uses the individual CSS `translate` property so it composes with Motion's inline
   `transform`; a CSS `transform` hover would be overridden by the completed item's inline
   `transform: none`.
5. **Architecture nodes** — Node stagger is applied to presentation-only wrappers inside each
   existing `<li data-architecture-node>`. List semantics, node counts (4 Walday / 5 Walplay),
   sibling parentage, relationships, direction, and the accessible text alternative are unchanged.
   No connector drawing, SVG restructuring, or per-edge animation is added.
6. **Token reuse** — Exactly the 015 values are reused: 500 ms reveal duration, 24 px offset,
   0.2 observer ratio, 0.98 scale start, 50 ms stagger step, four-item cap, 200 ms spread, 4 px
   hover lift, and the standard easing. No new token, duration, offset, scale, stagger, or easing is
   introduced. The lightbox fade uses `--motion-reveal-duration` and `--motion-easing-standard`.
7. **Lightbox interpretation (owner acceptance pending)** — The native `<dialog>` and
   `.lightbox-layout` wrapper gain only `data-lightbox-content="true"`; a CSS opacity-only
   `lightbox-content-in` keyframe runs only for `dialog[open] [data-lightbox-content]`. Because a
   visible exit fade would keep the dialog open and delay dismissal and focus return (FR-026/FR-027),
   the fade runs on open only and close stays immediate. Image-change fade is optional (FR-025) and
   is omitted to avoid remounting the scroll/zoom region. This reading requires owner acceptance
   before release.
8. **Degradation** — The first client render matches the server-visible output; reduced motion,
   no-JS/prerendered output, and print show the final visible state immediately. CSS safety nets
   force `[data-motion]`, `[data-motion-item]`, and `[data-hero-group]` to opacity 1 and no
   transform, and disable the lightbox animation, under reduced motion and print.
9. **Eligibility** — Motion is composed from resolved content presence and static region keys. No
   component branches on `productId` or `product.id`; EN/ES render identical keys, order, indices,
   and timing, and a locale change never re-arms or replays a region.

## Rejected alternatives

- **Connector drawing / SVG or per-edge animation** — Out of scope and would restructure the
  accessible diagram; node stagger inside the existing list items preserves semantics.
- **Dual-layer crossfade for the lightbox** — Adds a second layer and remounting risk without a
  required benefit; a single opacity fade is smaller and sufficient.
- **Directional slide** — Not the approved visual language and not permitted by the effect budget.
- **Backdrop animation** — Adds an unapproved element and platform timing risk around the native
  top layer.
- **Custom lightbox focus or Escape logic** — Native `<dialog>` already provides focus containment,
  Escape, and exact-opener focus return; custom logic would risk regressions.
- **Image-change fade** — Optional under FR-025 and would require remounting or a second layer,
  risking the preserved scroll/zoom behavior.
- **Exit fade on close** — Would delay `dialog.close()` and focus return, violating FR-026/FR-027.
- **A second product motion feature or second boundary/observer** — Duplicates the contract and
  violates the single-owner, one-boundary, no-second-section-fade rules.
- **Per-item observers, scroll/resize/orientation listeners, or motion timers** — Forbidden by the
  015/016 contracts; the gallery adds exactly one observer and releases it after reveal.
- **An upfront gzip budget** — No budget is approved; measurement is recorded for owner acceptance.

## Bundle measurement

Measured after `npm run build` (`vite v8.4.0`) on 2026-12-09. Asset sizes below use
`zlib.gzipSync` over `dist/assets/`, matching the spec 016 measurement instruction. No gzip budget
is approved; these values are evidence for owner acceptance only. Deltas compare with the D-021
baseline where that record captured the same chunk.

| Product | Shared global JS gzip | Shared CSS gzip | Product-page shared chunk gzip | Entry JS gzip |
| --- | ---: | ---: | ---: | ---: |
| Walday EN | 146,443 B | 6,688 B | 12,711 B | 339 B (`walday-*.js`) |
| Walday ES | 146,443 B | 6,688 B | 12,711 B | 341 B (`waldayEs-*.js`) |
| Walplay EN | 146,443 B | 6,688 B | 12,711 B | 341 B (`walplay-*.js`) |
| Walplay ES | 146,443 B | 6,688 B | 12,711 B | 342 B (`walplayEs-*.js`) |

Deltas versus D-021:

- Shared global JS: **+361 B** (146,443 B vs 146,082 B).
- Shared CSS: **+0.08 kB** by Vite's gzip report (6.72 kB vs 6.64 kB in the spec 016 baseline
  build); exact pre-change `zlib.gzipSync` CSS size was not recorded in D-021.
- Product-page shared chunk: **+354 B** (12,711 B vs 12,357 B).
- Entry JS deltas are within rounding noise (Walday EN 339 B vs 355 B in D-021; the entry stubs
  changed composition but remain sub-0.5 kB).
- The `motion` runtime remains bundled in the shared global chunk; no isolated motion-gzip delta can
  be attributed without changing the established bundling strategy.

## Consequences

- Both product pages share the 015 motion contract and the 016 hero/gallery/item extensions; Home
  keeps its existing markup, variants, and tests.
- Product motion is presentation-only: no content, route, locale, navigation, storage, or metadata
  behavior changes.
- The open-only lightbox fade and the measured gzip deltas remain pending owner acceptance.
- Visual validation must be captured from the running implementation at the documented widths and
  locales; no pixel-fidelity claim is made from design references alone.

## References

- `specs/016-product-detail-motion/spec.md`
- `specs/016-product-detail-motion/plan.md`
- `specs/016-product-detail-motion/contracts/product-motion.contract.md`
- `docs/decisions/D-021-shared-motion-system.md`
- `docs/decisions/D-014-accessibility-conformance-target.md`
- `docs/design/design-system.md` §9
