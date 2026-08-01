<script lang="ts">
  import type { Snippet } from 'svelte';
  import { CircleAlert, CircleCheck, Info, TriangleAlert } from '@lucide/svelte';
  import { cn } from '../cn';

  type Variant = 'info' | 'success' | 'warning' | 'danger';

  let {
    variant = 'info',
    title,
    children,
    class: className
  }: { variant?: Variant; title?: string; children: Snippet; class?: string } = $props();

  const styles: Record<Variant, string> = {
    info: 'border-brand-200 bg-brand-50/80 text-brand-950',
    success: 'border-emerald-200 bg-emerald-50/80 text-emerald-950',
    warning: 'border-amber-200 bg-amber-50/80 text-amber-950',
    danger: 'border-red-200 bg-red-50/80 text-red-950'
  };

  const icons = {
    info: Info,
    success: CircleCheck,
    warning: TriangleAlert,
    danger: CircleAlert
  };

  const Icon = $derived(icons[variant]);
</script>

<aside class={cn('flex gap-3 rounded-xl border p-4', styles[variant], className)}>
  <Icon class="mt-0.5 size-5 shrink-0" aria-hidden="true" />
  <div class="min-w-0 text-sm leading-6">
    {#if title}<p class="mb-0.5 font-bold">{title}</p>{/if}
    <div class="opacity-80">{@render children()}</div>
  </div>
</aside>
