<script lang="ts">
  import type { Snippet } from 'svelte';
  import { cn } from '../cn';

  let { children, class: className }: { children: Snippet; class?: string } = $props();
</script>

<code
  class={cn(
    'rounded-md border border-brand-200 bg-brand-50 px-1.5 py-0.5 font-mono text-[0.88em] font-semibold text-brand-900',
    className
  )}
>
  {@render children()}
</code>
