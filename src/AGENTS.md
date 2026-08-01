# Application Source

## Purpose

Own the SvelteKit application, publishable component package, shared styling, and runtime type definitions.

## Ownership

- `app.*` application shell files.
- `lib/` reusable components and shared styles.
- `routes/` application routes and atlas implementation.

## Local Contracts

- Preserve Svelte 5 runes and typed props.
- Shared CSS must support both site light and dark themes.
- Route links must respect `$app/paths` for GitHub Pages deployment.
- Avoid remote-resource dependencies in core application chrome.

## Work Guidance

- Keep component-specific runtime logic close to its route or library owner.
- Prefer CSS variables and data attributes for iframe preview state.

## Verification

- `just check`
- `just build`
- `just package`

## Child DOX Index

- `routes/AGENTS.md` — application route behavior.
