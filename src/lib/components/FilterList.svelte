<script lang="ts" generics="T">
  import type { Snippet } from 'svelte';
  import { rankItem } from '@tanstack/match-sorter-utils';
  import { Search, X } from '@lucide/svelte';
  import { cn } from '../cn';

  let {
    items,
    getSearchText,
    placeholder = 'Filter items…',
    emptyMessage = 'No matching items.',
    children,
    class: className
  }: {
    items: T[];
    getSearchText: (item: T) => string;
    placeholder?: string;
    emptyMessage?: string;
    children: Snippet<[T]>;
    class?: string;
  } = $props();

  let query = $state('');
  const filteredItems = $derived.by(() => {
    const normalized = query.trim();
    if (!normalized) return items;

    return items.filter((item) => rankItem(getSearchText(item), normalized).passed);
  });
</script>

<div class={cn('space-y-3', className)}>
  <label class="relative block">
    <span class="sr-only">{placeholder}</span>
    <Search
      class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-400"
      aria-hidden="true"
    />
    <input
      type="search"
      value={query}
      oninput={(event) => (query = event.currentTarget.value)}
      {placeholder}
      class="h-10 w-full rounded-[var(--radius-control)] border border-ink-300 bg-white pr-10 pl-9 text-sm text-ink-900 shadow-sm outline-none placeholder:text-ink-400 focus:border-brand-500 focus:ring-3 focus:ring-brand-200/60"
    />
    {#if query}
      <button
        type="button"
        onclick={() => (query = '')}
        aria-label="Clear filter"
        class="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-md text-ink-400 hover:bg-ink-100 hover:text-ink-800"
      >
        <X class="size-4" aria-hidden="true" />
      </button>
    {/if}
  </label>

  <p class="text-xs font-medium text-ink-500">
    {filteredItems.length} of {items.length} items
  </p>

  {#if filteredItems.length}
    <ul class="grid gap-2">
      {#each filteredItems as item}
        <li>{@render children(item)}</li>
      {/each}
    </ul>
  {:else}
    <div class="rounded-xl border border-dashed border-ink-300 bg-ink-50 px-4 py-10 text-center text-sm text-ink-500">
      {emptyMessage}
    </div>
  {/if}
</div>
