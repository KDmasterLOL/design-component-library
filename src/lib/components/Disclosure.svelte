<script lang="ts">
  import type { Snippet } from 'svelte';
  import { ChevronRight } from '@lucide/svelte';
  import { cn } from '../cn';

  let {
    title,
    description,
    open = false,
    children,
    class: className
  }: {
    title: string;
    description?: string;
    open?: boolean;
    children: Snippet;
    class?: string;
  } = $props();
</script>

<details class={cn('group rounded-xl border border-ink-200 bg-white', className)} {open}>
  <summary
    class="flex cursor-pointer list-none items-start gap-3 rounded-xl px-4 py-3 text-left marker:hidden hover:bg-ink-50"
  >
    <ChevronRight
      class="mt-0.5 size-5 shrink-0 text-brand-700 transition-transform duration-200 group-open:rotate-90"
      aria-hidden="true"
    />
    <span class="min-w-0">
      <span class="block font-semibold text-ink-900">{title}</span>
      {#if description}
        <span class="mt-0.5 block text-sm leading-5 text-ink-500">{description}</span>
      {/if}
    </span>
  </summary>
  <div class="border-t border-ink-200 px-4 py-4 text-sm leading-6 text-ink-700">
    {@render children()}
  </div>
</details>
