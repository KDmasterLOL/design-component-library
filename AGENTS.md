# Source Component Atlas

## Purpose

Maintain the SvelteKit component atlas, reusable component package, source HTML specimen libraries, automated tests, and GitHub Pages deployment.

## Ownership

- Root build, package, deployment, and repository configuration.
- Cross-project architecture and durable user-facing behavior.
- Child scopes own detailed implementation rules.

## Local Contracts

- Use Svelte 5 and SvelteKit conventions already present in the repository.
- Preserve static GitHub Pages compatibility under the configured base path.
- Do not commit generated `build`, `dist`, `.svelte-kit`, or dependency directories.
- Meaningful behavior changes require relevant tests and a DOX review.

## Work Guidance

- Prefer source-driven extraction over manually duplicating specimen markup in Svelte.
- Keep design variants, typography controls, color mode, and availability as separate axes.
- Run `just validate` before pushing behavioral changes.

## Verification

- `just check`
- `just test`
- `just build`
- `just package`
- `just validate`

## Child DOX Index

- `docs/AGENTS.md` — documentation and raw source-material ownership.
- `src/AGENTS.md` — application and publishable library source.
- `tests/AGENTS.md` — regression-test contracts.
