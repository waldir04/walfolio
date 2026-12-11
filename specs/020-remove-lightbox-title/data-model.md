# Phase 1 Data Model: Remove Lightbox Alt-Derived Title

**Feature**: `020-remove-lightbox-title`  
**Date**: 2026-12-11

This feature changes presentation only. No record, catalog, schema, source, or publication field is
added, removed, or modified.

## Entity: Gallery item (view model)

The lightbox and grid consume the same resolved item. The existing shape is unchanged.

| Field | Type | Relevance | Validation / rule |
| --- | --- | --- | --- |
| `id` | string | Identifies the item in the viewer and grid | Non-empty; existing rule |
| `src` | string | Active-locale image source | Must resolve for the active locale; no change |
| `alt` | string | Accessible description; MUST remain on the `<img>` | Non-empty localized text; never rendered as visible lightbox text by this feature |
| `caption` | string \| null | Approved visible caption | When present, visible in the grid and lightbox; not shortened or edited |
| `width` / `height` | number | Intrinsic dimensions | Unchanged |
| `aspectRatio` | string | Layout ratio | Unchanged |
| `loading` | `'eager' \| 'lazy'` | Loading policy | Unchanged |
| `source` | approved source value | Provenance | Unchanged |
| `srcSet` / `sizes` | optional strings | Responsive sources | Unchanged when present |
| `previewMarker` | existing type | Preview-only marker | Unchanged |

**Invariants**

- Every renderable item has a non-empty localized `alt`.
- The caption, when non-null, is the same text in the grid (`figcaption`) and the open lightbox.
- No field is added to indicate "title" or "heading"; the viewer derives no visible heading from
  `alt`.

## Entity: Lightbox viewer (presentation state)

| Aspect | Rule |
| --- | --- |
| Header content | Position label (always visible) + controls; no alt-derived title |
| Image | Renders `alt` as an attribute in both `fit` and `width-scroll-zoom` modes |
| Caption | Visible below the image when `caption !== null` |
| Dialog name | Keeps the existing localized viewer label (for example "Enlarged screenshot" / "Captura ampliada") |
| Position | Visible label plus polite live announcement |
| Controls | Close, previous, next, and (Walplay only) enlarge and return-to-fit |
| Zoom | Per image, resets on navigation; 1/2/3 with a max of 3 |
| Focus | Contained while open; returns to the exact opener on close |
| Scroll lock | Background locked while open; previous position restored on close |
| Reduced motion | Honored; no essential interaction depends on motion |
| Locale | Active-locale `alt`, caption, position, and controls; switching while open updates them |

**State transitions**

- Open → next/previous: index changes, image and all localized text update, zoom resets to 1.
- Open → zoom: 1 → 2 → 3; enlarge disabled at 3; return-to-fit sets 1.
- Open → locale change: viewer stays open, localized text and source update; no title appears.
- Open → Escape/close: viewer dismisses, focus returns to opener, scroll position restores.

No new persisted state and no data migration.
