# Source Component Atlas

A Svelte 5 + SvelteKit + Tailwind CSS 4 design-system site and reusable component package built from every specimen in `docs/source-materials`.

- Live site: https://kdmasterlol.github.io/design-component-library/
- Repository: https://github.com/KDmasterLOL/design-component-library

## What the site contains

- All 12 supplied HTML source libraries
- Static and JavaScript-generated specimens
- Search and per-library pagination
- Source tags plus inferred visual-style tags
- Style classifications including Neo brutal, Glassmorphism, Editorial, Minimal, Neon, Motion, Technical, Material and Semantic
- Isolated previews that preserve each source design
- A **View HTML/CSS** panel on every specimen
- Copy controls for extracted HTML and relevant CSS
- A neo-brutalist documentation shell around the original previews

The atlas loads one source library at a time and renders 12 preview frames per page. This keeps the site responsive even though the source collection contains hundreds of designs.

## Stack

- Svelte 5 runes and event attributes
- SvelteKit
- Tailwind CSS 4 through `@tailwindcss/vite`
- Browser DOM/CSSOM extraction for source specimens
- TanStack Match Sorter for the reusable library's fuzzy filters
- Lucide Svelte
- `clsx` and `tailwind-merge`
- `@sveltejs/package` for the reusable `src/lib` package

## GitHub Pages deployment

Pushes to `main` run `.github/workflows/deploy-pages.yml`, which validates the project, builds it with the `/design-component-library` base path, and deploys the static `build/` output to GitHub Pages.

Local Pages-compatible build:

```fish
just pages-build
```

## Run

```fish
cd '/home/kd_master/Documents/PARA/2. Projects/design-component-library'
npm install
npm run dev -- --open
```

Validate and package:

```fish
npm run check
npm run build
npm run package
```

Or:

```fish
just validate
```

## Structure

```text
src/
├── app.css
├── lib/
│   ├── components/          # Publishable Svelte components
│   ├── cn.ts
│   ├── index.ts
│   ├── styles.css
│   └── types.ts
└── routes/
    ├── _atlas/
    │   ├── SourceAtlas.svelte
    │   ├── SourcePreviewFrame.svelte
    │   ├── SourceSpecimenCard.svelte
    │   ├── source-atlas.ts
    │   └── source-materials.ts
    ├── +layout.svelte
    └── +page.svelte
```

The atlas implementation is intentionally outside `src/lib`. Raw documentation HTML is therefore not included in the publishable component package.

## Publishable components

- `Button`
- `Heading`
- `Divider`
- `InlineCode`
- `CodeBlock`
- `Note`
- `Disclosure`
- `Popover`
- `LinkCard`
- `FilterList`
- `DataTable`

## Library usage

```svelte
<script lang="ts">
  import { Button, Note } from '@kdmaster/design-component-library';
  import '@kdmaster/design-component-library/styles.css';
</script>

<Note title="Ready">The component library is loaded.</Note>
<Button onclick={() => console.log('saved')}>Save changes</Button>
```

## Adding another source library

1. Add the standalone HTML file to `docs/source-materials`.
2. Import it with `?raw` in `src/routes/_atlas/source-materials.ts`.
3. Add one `SourceLibraryConfig` entry describing its card, preview, title, description and tag selectors.

The extractor handles preview isolation, HTML source, relevant CSS rules, source metadata and inferred style tags.
