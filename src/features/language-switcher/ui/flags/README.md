# Flag artwork provenance

The header language selector renders source-controlled inline SVGs. They are UI elements, not
owner-approval-gated content assets.

## United States — `UnitedStatesFlag.tsx`

- **Source**: Wikimedia Commons, “Flag of the United States.svg”
- **Source URL**: https://commons.wikimedia.org/wiki/File:Flag_of_the_United_States.svg
- **Geometry authority**: U.S. Army Institute of Heraldry construction sheet (50 stars in 9
  alternating rows of 6 and 5; 13 alternating stripes; union 7/13 of the hoist).
- **License**: Public domain (PD-US), no copyright.
- **Native aspect ratio**: 1.9:1 (`viewBox="0 0 190 100"`).

## Spain (civil) — `SpainFlag.tsx`

- **Source**: Wikimedia Commons, “Flag of Spain (civil).svg”
- **Source URL**: https://commons.wikimedia.org/wiki/File:Flag_of_Spain_(civil).svg
- **Geometry authority**: Spanish Constitution and Law 39/1981 — red-yellow-red horizontal bands in
  a 1:2:1 ratio, civil variant without the coat of arms.
- **License**: Public domain / PD-self.
- **Native aspect ratio**: 3:2 (`viewBox="0 0 3 2"`).

## Rendering rules

- Both flags render with `aria-hidden="true"` and are never the only identifier; a visible `EN`/`ES`
  code accompanies each flag.
- Each flag preserves its native aspect ratio with `preserveAspectRatio="xMidYMid meet"` inside the
  32 px × 16 px (`--space-6` × `--space-4`) selector slot. The artwork is never cropped or
  distorted.
