# Source Material Libraries

## Purpose

Provide standalone HTML catalogs that the atlas parses into isolated interactive specimens.

## Ownership

- Each `*.html` source library.
- Specimen markup, source CSS, source scripts, tags, titles, and preview stages.

## Local Contracts

- Every extractable specimen uses `article.card`, a stable `data-name`, non-empty `data-tags`, and a `.stage` preview area.
- Source scripts must work without Svelte and remain safe when copied into iframe `srcdoc`.
- Typography specimens demonstrate usage directly in a fixed stage; atlas controls must not duplicate large scrollable galleries inside every card.
- Icon-font specimens must expose missing font or mapping support as `□`; do not store or substitute uploaded SVG fallback assets.
- External font/icon resources may be referenced, but the specimen must remain understandable when they fail.

## Work Guidance

- Use semantic role examples: prose, interface labels, data, code, multilingual text, symbols, and icon actions.
- Keep interactive controls keyboard accessible and label their state.
- Avoid nested scroll areas in preview stages; prefer bounded responsive grids and filtering that reflows content.

## Verification

- `tests/font-typography-library.test.mjs`
- `tests/interactive-preview.test.mjs`
- `just test`

## Child DOX Index

- None.
