<script lang="ts" generics="T extends Record<string, unknown>">
  import { rankItem } from '@tanstack/match-sorter-utils';
  import { ArrowDown, ArrowUp, ArrowUpDown, ChevronLeft, ChevronRight, Search } from '@lucide/svelte';
  import { cn } from '../cn';
  import type { DataTableColumn } from '../types';

  let {
    rows,
    columns,
    caption = 'Data table',
    pageSize = 5,
    searchable = true,
    searchPlaceholder = 'Filter table…',
    emptyMessage = 'No matching rows.',
    class: className
  }: {
    rows: T[];
    columns: DataTableColumn<T>[];
    caption?: string;
    pageSize?: number;
    searchable?: boolean;
    searchPlaceholder?: string;
    emptyMessage?: string;
    class?: string;
  } = $props();

  let query = $state('');
  let sortKey = $state<(keyof T & string) | null>(null);
  let sortDirection = $state<'asc' | 'desc'>('asc');
  let page = $state(1);

  const searchColumns = $derived(columns.filter((column) => column.searchable !== false));

  const filteredRows = $derived.by(() => {
    const normalized = query.trim();
    if (!normalized) return rows;

    return rows.filter((row) => {
      const searchableText = searchColumns
        .map((column) => displayValue(row[column.key]))
        .join(' ');
      return rankItem(searchableText, normalized).passed;
    });
  });

  const sortedRows = $derived.by(() => {
    const key = sortKey;
    if (key === null) return filteredRows;

    return [...filteredRows].sort((left, right) => {
      const comparison = compareValues(left[key], right[key]);
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  });

  const pageCount = $derived(Math.max(1, Math.ceil(sortedRows.length / pageSize)));
  const pagedRows = $derived(sortedRows.slice((page - 1) * pageSize, page * pageSize));
  const resultStart = $derived(sortedRows.length === 0 ? 0 : (page - 1) * pageSize + 1);
  const resultEnd = $derived(Math.min(page * pageSize, sortedRows.length));

  function displayValue(value: unknown): string {
    if (value === null || value === undefined) return '—';
    if (value instanceof Date) return value.toLocaleDateString();
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    return String(value);
  }

  function compareValues(left: unknown, right: unknown): number {
    if (typeof left === 'number' && typeof right === 'number') return left - right;
    return displayValue(left).localeCompare(displayValue(right), undefined, {
      numeric: true,
      sensitivity: 'base'
    });
  }

  function toggleSort(column: DataTableColumn<T>): void {
    if (!column.sortable) return;

    if (sortKey === column.key) {
      sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      sortKey = column.key;
      sortDirection = 'asc';
    }
    page = 1;
  }

  function ariaSort(column: DataTableColumn<T>): 'ascending' | 'descending' | 'none' | undefined {
    if (!column.sortable) return undefined;
    if (sortKey !== column.key) return 'none';
    return sortDirection === 'asc' ? 'ascending' : 'descending';
  }

  function alignClass(align: DataTableColumn<T>['align']): string {
    return align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left';
  }
</script>

<div class={cn('overflow-hidden rounded-xl border border-ink-200 bg-white shadow-sm', className)}>
  {#if searchable}
    <div class="flex flex-col gap-3 border-b border-ink-200 bg-ink-50/70 p-3 sm:flex-row sm:items-center sm:justify-between">
      <label class="relative block min-w-0 sm:w-80">
        <span class="sr-only">{searchPlaceholder}</span>
        <Search
          class="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          oninput={(event) => {
            query = event.currentTarget.value;
            page = 1;
          }}
          placeholder={searchPlaceholder}
          class="h-9 w-full rounded-lg border border-ink-300 bg-white pr-3 pl-9 text-sm shadow-sm outline-none placeholder:text-ink-400 focus:border-brand-500 focus:ring-3 focus:ring-brand-200/60"
        />
      </label>
      <p class="text-xs font-medium text-ink-500">{sortedRows.length} rows</p>
    </div>
  {/if}

  <div class="overflow-x-auto">
    <table class="w-full border-collapse text-sm">
      <caption class="sr-only">{caption}</caption>
      <thead class="bg-white">
        <tr class="border-b border-ink-200">
          {#each columns as column}
            <th
              scope="col"
              aria-sort={ariaSort(column)}
              class={cn(
                'px-4 py-3 text-xs font-bold tracking-[0.08em] text-ink-600 uppercase',
                alignClass(column.align)
              )}
            >
              {#if column.sortable}
                <button
                  type="button"
                  onclick={() => toggleSort(column)}
                  class={cn(
                    'inline-flex items-center gap-1.5 rounded-md hover:text-brand-800',
                    column.align === 'right' && 'flex-row-reverse'
                  )}
                >
                  {column.label}
                  {#if sortKey === column.key && sortDirection === 'asc'}
                    <ArrowUp class="size-3.5" aria-hidden="true" />
                  {:else if sortKey === column.key}
                    <ArrowDown class="size-3.5" aria-hidden="true" />
                  {:else}
                    <ArrowUpDown class="size-3.5 text-ink-400" aria-hidden="true" />
                  {/if}
                </button>
              {:else}
                {column.label}
              {/if}
            </th>
          {/each}
        </tr>
      </thead>
      <tbody class="divide-y divide-ink-100">
        {#each pagedRows as row}
          <tr class="transition-colors hover:bg-brand-50/45">
            {#each columns as column}
              <td class={cn('px-4 py-3 text-ink-700', alignClass(column.align))}>
                {column.format ? column.format(row[column.key], row) : displayValue(row[column.key])}
              </td>
            {/each}
          </tr>
        {:else}
          <tr>
            <td colspan={columns.length} class="px-4 py-12 text-center text-ink-500">
              {emptyMessage}
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <div class="flex items-center justify-between gap-3 border-t border-ink-200 bg-ink-50/70 px-3 py-2.5">
    <p class="text-xs text-ink-500">Showing {resultStart}–{resultEnd} of {sortedRows.length}</p>
    <div class="flex items-center gap-1">
      <button
        type="button"
        onclick={() => (page = Math.max(1, page - 1))}
        disabled={page <= 1}
        aria-label="Previous page"
        class="flex size-8 items-center justify-center rounded-lg border border-ink-300 bg-white text-ink-600 hover:border-brand-400 hover:text-brand-800 disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft class="size-4" aria-hidden="true" />
      </button>
      <span class="min-w-18 text-center text-xs font-semibold text-ink-600">{page} / {pageCount}</span>
      <button
        type="button"
        onclick={() => (page = Math.min(pageCount, page + 1))}
        disabled={page >= pageCount}
        aria-label="Next page"
        class="flex size-8 items-center justify-center rounded-lg border border-ink-300 bg-white text-ink-600 hover:border-brand-400 hover:text-brand-800 disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronRight class="size-4" aria-hidden="true" />
      </button>
    </div>
  </div>
</div>
