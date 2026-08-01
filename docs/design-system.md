# Signal UI design system

## Source synthesis

The files in `docs/source-materials` define a consistent technical-editorial visual language:

| Source pattern | Library implementation |
|---|---|
| Button states and variants | `Button.svelte` |
| Extended code blocks | `CodeBlock.svelte` |
| Collapse/expand motion | `Disclosure.svelte` |
| Embedded and linked content | `LinkCard.svelte` |
| Heading hierarchy and anchors | `Heading.svelte` |
| Horizontal rules | `Divider.svelte` |
| Inline code in prose | `InlineCode.svelte` |
| Link widgets | `LinkCard.svelte` |
| Popovers | `Popover.svelte` |
| Vertical grouping and navigation | Showcase sidebar and section rhythm |
| Dense tables and collections | `DataTable.svelte`, `FilterList.svelte` |

## Visual foundations

### Color

- Brand accent: cyan/teal, centered on `brand-600` and `brand-700`
- Primary text: navy/ink, centered on `ink-900` and `ink-950`
- Secondary text: `ink-500` through `ink-700`
- Surfaces: white and very light cyan/blue
- Rules: restrained slate borders rather than strong shadows

### Typography

- System sans-serif for interface and prose
- Monospace for code, metadata and machine-readable values
- Tight display tracking for large headings
- Small uppercase labels for eyebrows, categories and table headers

### Shape and elevation

- Controls: approximately `10px` radius
- Panels: approximately `14px` radius
- Borders establish structure; shadows indicate elevation only
- Focus rings use translucent cyan and remain visible against light surfaces

## Component rules

1. Prefer semantic HTML before adding JavaScript behavior.
2. Keep interactive targets at least `32px`; primary controls use `40px` or `48px` heights.
3. Expose `class` so consumers can extend layout without forking components.
4. Use snippets for content composition and callback/event attributes for interactions.
5. Keep component state local unless an application needs controlled state.
6. Respect `prefers-reduced-motion` globally.
7. Preserve empty, loading, disabled, selected, expanded and focus-visible states.

## Data and filtering architecture

`DataTable` intentionally exposes a small typed column model:

```ts
export type DataTableColumn<T extends Record<string, unknown>> = {
  key: keyof T & string;
  label: string;
  sortable?: boolean;
  searchable?: boolean;
  align?: 'left' | 'center' | 'right';
  format?: (value: T[keyof T], row: T) => string | number;
};
```

The current implementation provides:

- Generic row typing
- Global fuzzy filtering
- Column sorting
- Pagination
- Accessible `aria-sort` state
- Search and empty states
- Custom value formatting

TanStack Match Sorter supplies fuzzy matching. A future grid requiring column pinning, virtualization, row selection, grouped headers or server-driven state should place `@tanstack/table-core` behind a local Svelte 5 adapter.

## Public API

All public exports are defined in `src/lib/index.ts`. Consumers import components from the package root and import `styles.css` once at the application boundary.
