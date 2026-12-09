# D-021: Shared Motion System and Home Visual Polish

| Field | Value |
| --- | --- |
| Status | Accepted (owner-scoped implementation decision) |
| Date | 2026-12-09 |
| Owner | Walfolio owner |
| Related | `specs/015-shared-motion-system/spec.md`; `specs/015-shared-motion-system/plan.md`; `docs/design/design-system.md` §9; `docs/design/implementation-decisions.md` OI-01; D-014 |

## Context

Spec 014 introduced a Home-only section reveal. Spec 015 promotes it to one page-agnostic
section-motion contract consumed by both `pages/home` and `pages/product`, adds the approved Home
choreography, and adopts section-level entrances on the six eligible product sections. The existing
`motion` dependency is reused; no runtime dependency is added.

## Decisions

1. **One page-agnostic contract** — `src/features/section-motion/` owns eligibility, the single
   visibility trigger, once-only state, reduced motion, no-JS and print safety, the
   entrance/fade-scale/hover-lift vocabulary, and capped parent-orchestrated stagger. Pages consume
   only the feature public API; `motion/react` stays inside the feature.
2. **Complexity budget** — At most four effect types (`entrance`, `scale`, `crossfade`,
   `hover-lift`); `crossfade` is allowed but unused. At most four staggered items and a 200 ms total
   stagger spread per section. Only `opacity` and `transform` animate. One observer per eligible
   section, released after the first reveal; no per-item observers, scroll/resize/orientation
   listeners, or motion timers.
3. **Approved values** — `motion.reveal-duration` 500 ms; `motion.reveal-offset` 24 px;
   `motion.reveal-threshold` 0.2 (ratio only); `motion.reveal-scale-start` 0.98;
   `motion.stagger-step` 50 ms; `motion.stagger-max-items` 4; `motion.stagger-max-spread` 200 ms;
   `motion.hover-lift` 4 px; reused `motion.easing-standard` `cubic-bezier(0.2, 0, 0, 1)`.
4. **Hero exception** — The Hero is the only mount-time entrance: at most four groups (heading, body,
   action group, portrait), played once on a fresh top-of-page load and suppressed for a section
   hash, reduced motion, history restore, no-JS, and print. The portrait fades/scales without
   vertical translation.
5. **Destinations and history** — Hash destinations, refresh-at-section, cross-page `/#section`
   arrivals, and back/forward are visible immediately and never delayed by the motion system. The
   system never scrolls, moves focus, mutates the hash/history, or adds a timeout.
6. **Reduced motion, no JS, print** — Reduced motion never arms and complete any pending entrance
   immediately; the first client render matches the server-visible output; CSS safety nets force
   `[data-motion]` visible in reduced motion and print.
7. **Product adoption** — Only Overview, Features, Technical, Process, Project Links, and Sibling
   Navigation receive a section-level entrance. Product Hero and Gallery/Lightbox stay untouched.
   Eligibility is a static role map with no product-identifier branch.
8. **Supersession of spec 014** — Where spec 015 differs, this ADR supersedes 014's FR-001, FR-003,
   FR-013, FR-017, FR-019/FR-020, FR-021, FR-059, and contract §4/§9 for the shared contract, Hero
   choreography, subtle scale, capped parent-orchestrated stagger, and product section adoption.
   Retained without change: one-time behavior, no replay, no layout shift, reduced-motion safety,
   no-JS and print visibility, hash/destination protection, one observer per section, observer
   cleanup, focus preservation, and locale parity. Spec 014's tasks and history are not edited.

## Rejected alternatives

- **Parallax and scroll-linked animation** — Adds continuous scroll listeners and per-frame work,
  exceeds the complexity budget, and risks layout/perception issues.
- **Blur/filter entrances** — Animates non-composited properties, costs paint, and is not approved
  by the token set.
- **3D transforms** — Exceeds the restrained visual language and the allowed effect vocabulary.
- **View transitions** — Not required, browser-dependent, and would add a new cross-document
  behavior outside scope.
- **Per-item IntersectionObservers, manual scroll listeners, and timeouts** — Forbidden by the
  contract (FR-007–FR-009, FR-079, SC-011).
- **A second product-specific motion copy** — Duplicates behavior and violates the single-contract
  requirement.
- **An upfront gzip budget** — No budget is approved; measurement is recorded for owner acceptance.

## Bundle measurement

Measured after the production build with the shared and page-specific chunks separated. No gzip
budget is approved by this record; the values are presented to the owner for acceptance.

Measured 2026-12-09 from `npm run build` (`vite v8.4.0`), using `gzip -c <chunk> | wc -c`:

| Entry | Shared global chunk (gzip) | Page-specific chunks (gzip) | Entry total (gzip) |
| --- | ---: | ---: | ---: |
| Home | 146,082 B (`global-*.js`) | 316 B (`main-*.js`) | 146,398 B |
| Walday | 146,082 B (`global-*.js`) | 12,357 B (`product-*.js`) + 355 B (`walday-*.js`) | 158,794 B |
| Walplay | 146,082 B (`global-*.js`) | 12,357 B (`product-*.js`) + 357 B (`walplay-*.js`) | 158,796 B |

Notes:

- The existing `motion` dependency is bundled into the shared global chunk, which the application
  already loaded before this feature. Motion code is not a separable page-specific chunk in this
  build, so no isolated motion-gzip delta can be attributed without changing the established
  bundling strategy.
- Enabling motion for product pages adds the existing shared `product-*.js` page-specific chunk to
  their entries; Home adds only its `main-*.js` entry stub.
- **No gzip budget is approved.** These values are evidence for owner acceptance (FR-074/FR-075,
  SC-018).

## Consequences

- Home and product pages share one observable motion contract and one dependency boundary.
- Tokens are documented before use, mirrored in `tokens.css` and typed constants, and enforced by a
  parity test.
- The motion layer stays presentation-only: no content, route, locale, navigation, or storage
  behavior changes.
- Visual validation must be captured from the running implementation; no claim of pixel fidelity is
  made from design references.

## References

- `specs/015-shared-motion-system/spec.md`
- `specs/015-shared-motion-system/contracts/shared-motion.contract.md`
- `docs/design/design-system.md` §9
- `docs/design/implementation-decisions.md` OI-01
- `docs/decisions/D-014-accessibility-conformance-target.md`
