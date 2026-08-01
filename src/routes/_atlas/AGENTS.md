# Atlas Runtime

## Purpose

Extract source HTML specimens, classify them, render isolated previews, and expose local design, typography, color-mode, availability, and source-inspection controls.

## Ownership

- Source-library registry and extraction.
- Per-specimen Svelte cards and iframe previews.
- Design-variant, font, availability, and color-mode registries and CSS.

## Local Contracts

- Typography specimens do not expose visual design variants.
- Non-typography specimens do not expose per-card font controls.
- Typography font editing uses one explicit CSS `font-family` value and a fixed usage summary; do not render a horizontally scrollable font-option carousel in every card.
- A custom font family is passed to the iframe independently from registered font IDs.
- Symbol/icon specimens apply custom font input only to glyph targets; ordinary typography applies it to the specimen preview.
- Unsupported icon fonts or semantic mappings display `□`; no SVG fallback assets.
- Preview state changes must not recreate the iframe or reset other state axes.

## Work Guidance

- Use data attributes and CSS custom properties to synchronize iframe state.
- Keep source HTML/CSS inspection consistent with the effective preview state.
- Derive typography usage roles from specimen family, title, and tags rather than hardcoding UI per source index.

## Verification

- `tests/font-selection.test.mjs`
- `tests/font-typography-library.test.mjs`
- `tests/interactive-preview.test.mjs`
- `just check`
- `just test`

## Child DOX Index

- None.
