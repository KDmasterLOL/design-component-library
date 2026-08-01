# Regression Tests

## Purpose

Protect extraction, preview behavior, design variants, typography controls, accessibility state, static serving, and deployment assumptions.

## Ownership

- Node test-runner suites under this directory.

## Local Contracts

- Behavioral changes require focused assertions rather than broad snapshots.
- Tests may inspect source files when validating architectural separation or generated preview contracts.
- Typography tests must reject scrollable per-card font carousels and verify custom font-family propagation.
- Icon-font tests must verify `□` missing-glyph behavior and absence of SVG fallback assets.

## Work Guidance

- Prefer stable semantic selectors and explicit state assertions.
- Keep fixtures minimal and representative.

## Verification

- `just test`
- `just validate`

## Child DOX Index

- None.
