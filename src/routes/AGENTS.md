# Application Routes

## Purpose

Own the atlas page, design documentation routes, and route-local runtime components.

## Ownership

- Root atlas route.
- Design variant documentation routes.
- `_atlas/` extraction and preview implementation.

## Local Contracts

- All internal absolute routes use `$app/paths`.
- Static routes and dynamic design pages remain prerenderable.
- Page-level controls must remain usable in light and dark site themes.

## Work Guidance

- Keep source extraction and preview mechanics inside `_atlas/`.

## Verification

- `just check`
- Route and documentation tests under `tests/`.

## Child DOX Index

- `_atlas/AGENTS.md` — source extraction, per-card controls, iframe previews, variants, and fonts.
