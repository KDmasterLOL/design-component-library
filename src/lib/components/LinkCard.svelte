<script lang="ts">
  import type { Snippet } from 'svelte';
  import { ArrowUpRight, Globe } from '@lucide/svelte';
  import { cn } from '../cn';

  let {
    href,
    title,
    description,
    domain,
    external = true,
    icon,
    class: className
  }: {
    href: string;
    title: string;
    description?: string;
    domain?: string;
    external?: boolean;
    icon?: Snippet;
    class?: string;
  } = $props();
</script>

<a
  {href}
  target={external ? '_blank' : undefined}
  rel={external ? 'noreferrer' : undefined}
  class={cn(
    'group flex min-h-28 items-start gap-4 rounded-xl border border-ink-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md',
    className
  )}
>
  <span
    class="flex size-10 shrink-0 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-700"
  >
    {#if icon}
      {@render icon()}
    {:else}
      <Globe class="size-5" aria-hidden="true" />
    {/if}
  </span>

  <span class="min-w-0 flex-1">
    <span class="flex items-start justify-between gap-3 font-bold text-ink-900">
      <span>{title}</span>
      {#if external}
        <ArrowUpRight
          class="size-4 shrink-0 text-ink-400 transition group-hover:text-brand-700"
          aria-hidden="true"
        />
      {/if}
    </span>
    {#if description}
      <span class="mt-1 block text-sm leading-5 text-ink-600">{description}</span>
    {/if}
    {#if domain}
      <span class="mt-3 block truncate font-mono text-xs text-brand-700">{domain}</span>
    {/if}
  </span>
</a>
