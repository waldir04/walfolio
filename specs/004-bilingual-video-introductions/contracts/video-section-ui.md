# Contract: Video Section UI

**Feature**: `004-bilingual-video-introductions` | **Status**: Proposed layout (D-005), not
Airfolio-verified

This contract describes the rendered section when the publication gate resolves to `published`. When
it resolves to `omitted`, none of this exists in the DOM.

## 1. Section order and landmarks

```text
<main>
  ... EcosystemSection ...
  <section id="video" aria-labelledby="video-heading" class="...surface light...">
    <Container>
      <SectionHeader headingId="video-heading" variant="split" />  H2 + optional supporting copy
      <div role="group" aria-labelledby|aria-label>  language choices
      <p|figcaption> Language label associated with the player
      <div>                                           player frame or error panel
        <video controls ...> or <div role="alert">...</div>
      </div>
      <p id="video-caption-notice">                   visible limitation notice
    </Container>
  </section>
  ... ContactSection ...
</main>
```

- Exactly one H2 in the section; it is not the page H1.
- The section is not added to the header or footer navigation (D-004).
- The section has no fragment link in the site. Its `id` exists only while published, so omission
  leaves no broken anchor or empty band.
- The section is a light band with a straight top boundary between the white Ecosystem band and the
  diagonal navy Contact band. It introduces no new color, gradient, shadow ramp, or decorative
  motif.
- Tokens only: `type.h2`/`text-h2` scale, `type.text-lg`/`text-md`, `color.surface-subtle` /
  `color.white`, `color.navy-800` / `color.navy-700`, `color.text-muted`, `color.border-subtle`,
  `radius.media`, `radius.button`, `shadow.small`, `layout.container`, `layout.section-padding-y`,
  `layout.target-min`, and the `space.*` scale.

## 2. Language choices

| Requirement | Contract |
| --- | --- |
| Group | One `role="group"` with a localized accessible name (approved copy). |
| Choices | Exactly two buttons, in order English then Español. |
| Label | Each button's visible text is the own-language label from `common.languages`. |
| State | `aria-pressed="true"` only on the active choice; `false` on the other. |
| Non-color state | The active button also shows a visible non-color marker (for example a check glyph) and/or a visible active label; selection never depends on color alone. |
| Keyboard | Native `<button type="button">`; Enter/Space activates; Tab reaches both; no key handler or focus trap. |
| Focus | Activating a language keeps focus on that button; no focus move to the player. |
| No-op | Activating the already-active button changes no state, does not restart or stop playback. |
| Targets | Each button meets `min-h-(--layout-target-min)` and `min-w-(--layout-target-min)` and has spacing padding. |
| Wrapping | Labels and targets wrap/expand without clipping or horizontal overflow at 375, 768, 1024, 1280, and 1440 px. |

## 3. Player

```html
<video
  controls
  preload="none"
  width="{poster.width}"
  height="{poster.height}"
  poster="{poster.src}"        <!-- only after the frame approaches the viewport -->
  src="{videoSrc}"
  aria-label="{playerName}"
  aria-describedby="video-caption-notice"
></video>
```

| Requirement | Contract |
| --- | --- |
| Controls | Native controls provide play/pause and seek. Volume/mute is available where the platform exposes it; hardware-volume behavior is recorded in manual evidence. No custom control surface is authored. |
| Autoplay | No `autoplay`, no `loop`, no `muted` default, no background video. Playback requires explicit activation. |
| Media fetch | `preload="none"`; no media bytes before activation. No native media `loading` attribute is relied upon. |
| Poster fetch | No `poster` attribute until `IntersectionObserver` reports the frame near the viewport. Before that, the frame reserves space with the declared aspect ratio and a neutral token surface; it is not a fabricated thumbnail. |
| Dimensions | `width` and `height` are positive integers from the poster record; the frame also reserves `aspect-ratio`. No fixed height. |
| Accessible name | Includes the section purpose and the selected language (approved copy template), e.g. "Introduction video — English". |
| Description | `aria-describedby` points to the limitation notice. |
| Captions | Production passes `captionTrack={null}`: no `<track>`, no caption toggle, no caption status, no claim that captions exist. A fixture-approved track renders only in the SC-015 future-path test and does not add a caption control or change the frame. |
| Focus | Native controls are keyboard reachable; focus can leave the player; no trap. |
| Independent media | One element instance per selected language/attempt; no shared progress bar, shared duration, or equal-length claim. |
| State | Native element exposes playing/paused/muted/volume/progress to assistive technology. |
| Reduced motion | No non-essential animation is added; switching language or showing the error is immediate. |
| Version label | A visible text associated with the frame states the selected version using its own-language label. |
| Download | No authored download control, link, or feature. A download affordance supplied by the browser's native media controls is browser behavior and is recorded, not treated as an authored feature (FR-065). |

Browser-native caption affordances are verified manually. If a target browser presents an active
caption control despite the absence of a track, that is a release defect requiring a decision; it is
not patched with an unreviewed custom player.

## 4. Error state

When the media element emits `error` for the active version:

```html
<div role="alert">
  <p>{errorMessage}</p>            <!-- interface language; names the version by own-language label -->
  <button type="button">{retryLabel}</button>
  <button type="button">{otherVersionLabel}</button>
</div>
```

| Requirement | Contract |
| --- | --- |
| Replacement scope | Replaces only the player frame; heading, language choices, version label, and limitation notice remain. |
| Announcement | `role="alert"` announces the message; no focus trap or focus loss requirement beyond the announcement. |
| Recovery | Retry clears the current version's error and remounts it; the other-version action selects the other language. |
| Isolation | An error for one version does not disable the other choice or claim the other failed. |
| Honesty | No "coming soon", "not recorded", infinite spinner, fake player, or blank area. Wording states the load/play failure only. |
| Poster failure | The frame keeps its neutral token background and the visible version label; never a fabricated, substitute, or unrelated image. Native poster failures may not emit an event, so the neutral frame is the guaranteed fallback. |
| Notice | The caption limitation notice remains available and accurate. |

## 5. Limitation notice

- One visible paragraph or equivalent text block below the player.
- Localized to the page's interface language (approved copy).
- States that the introductions do not currently include captions; it makes no delivery date or
  future-availability claim.
- Exposed to assistive technology as visible text and through `aria-describedby` on the player.
- No caption control, caption track, caption status, or transcript is rendered.
- No WCAG 2.2 AA or equivalent conformance claim appears in the UI or test copy.

## 6. Omission

When the resolver returns `omitted`:

- No `<section>`, heading, group, player, notice, placeholder, empty band, or navigation entry.
- No `id="video"` anchor and no link targets it.
- The page's section rhythm closes directly from Ecosystem to Contact.
- No fixture, pending marker, "coming soon", disabled player, or fake thumbnail appears in
  production output.

## 7. Responsive behavior (Proposed)

| Width | Contract |
| --- | --- |
| Desktop ≥ 1280 px | Single content column; player uses available content width; aspect ratio preserved; choices in one row when they fit |
| Tablet 768–1279 px | Player uses available width; no fixed height; choices may wrap; notice stacks below |
| Mobile < 768 px | Single column; player full width within gutters; controls legible; choices may stack; authored targets retain 44 px; no horizontal scrolling |

Validation widths: 375, 768, 1024, 1280, 1440 px. Spanish labels and error copy are checked for
expansion and wrapping. Focus rings are not clipped by the media frame. Authored controls meet the
44 px baseline; native media-control targets are manually verified and recorded. Evidence is labeled
Proposed, not Airfolio-verified.
