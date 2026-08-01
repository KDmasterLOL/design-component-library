<script lang="ts">
  import type { Snippet } from 'svelte';
  import { X } from '@lucide/svelte';
  import { cn } from '../cn';

  let {
    trigger,
    children,
    title,
    class: className
  }: {
    trigger: Snippet;
    children: Snippet;
    title?: string;
    class?: string;
  } = $props();

  const popoverId = $props.id();
</script>

<button
  type="button"
  popovertarget={popoverId}
  class="inline-flex rounded-[var(--radius-control)] focus-visible:outline-none"
>
  {@render trigger()}
</button>

<div
  id={popoverId}
  popover="auto"
  class={cn(
    'fixed top-1/2 left-1/2 m-0 w-[min(24rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-ink-200 bg-white p-0 text-ink-900 shadow-[var(--shadow-float)] backdrop:bg-ink-950/25 open:grid',
    className
  )}
>
  <div class="flex items-center justify-between gap-3 border-b border-ink-200 px-4 py-3">
    <p class="font-bold text-ink-900">{title ?? 'Details'}</p>
    <button
      type="button"
      popovertarget={popoverId}
      popovertargetaction="hide"
      aria-label="Close popover"
      class="flex size-8 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100 hover:text-ink-900"
    >
      <X class="size-4" aria-hidden="true" />
    </button>
  </div>
  <div class="p-4 text-sm leading-6 text-ink-700">{@render children()}</div>
</div>
