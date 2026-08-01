<script lang="ts">
  import { cn } from '../cn';

  let {
    label,
    decorative = false,
    class: className
  }: { label?: string; decorative?: boolean; class?: string } = $props();
</script>

<div
  class={cn('flex items-center gap-4 py-2', className)}
  role={decorative ? undefined : 'separator'}
  aria-hidden={decorative}
>
  <div class="h-px flex-1 bg-linear-to-r from-transparent via-ink-300 to-ink-300"></div>
  {#if label}
    <span class="text-[0.68rem] font-bold tracking-[0.16em] text-ink-500 uppercase">{label}</span>
  {/if}
  <div class="h-px flex-1 bg-linear-to-l from-transparent via-ink-300 to-ink-300"></div>
</div>
