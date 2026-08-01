<script lang="ts">
  import type { Snippet } from 'svelte';
  import { Link } from '@lucide/svelte';
  import { cn } from '../cn';

  type Level = 1 | 2 | 3 | 4 | 5 | 6;
  type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

  let {
    level = 2,
    id,
    eyebrow,
    subtitle,
    anchor = true,
    class: className,
    children
  }: {
    level?: Level;
    id?: string;
    eyebrow?: string;
    subtitle?: string;
    anchor?: boolean;
    class?: string;
    children: Snippet;
  } = $props();

  const tag = $derived(`h${level}` as HeadingTag);

  const sizes: Record<Level, string> = {
    1: 'text-4xl leading-[1.08] tracking-[-0.035em] sm:text-6xl',
    2: 'text-3xl leading-tight tracking-[-0.025em] sm:text-4xl',
    3: 'text-2xl leading-tight tracking-[-0.02em]',
    4: 'text-xl leading-snug tracking-[-0.01em]',
    5: 'text-base leading-snug',
    6: 'text-sm leading-snug uppercase tracking-[0.08em]'
  };
</script>

<div class={cn('group/heading', className)}>
  {#if eyebrow}
    <p class="mb-2 text-xs font-bold tracking-[0.18em] text-brand-700 uppercase">{eyebrow}</p>
  {/if}

  <svelte:element
    this={tag}
    {id}
    class={cn('flex scroll-mt-24 items-center gap-2 font-bold text-ink-950', sizes[level])}
  >
    <span>{@render children()}</span>
    {#if anchor && id}
      <a
        href={`#${id}`}
        aria-label="Link to this section"
        class="rounded text-brand-700 opacity-0 transition-opacity group-hover/heading:opacity-100 focus:opacity-100"
      >
        <Link class="size-[0.72em]" aria-hidden="true" />
      </a>
    {/if}
  </svelte:element>

  {#if subtitle}
    <p class="mt-3 max-w-3xl text-base leading-7 text-ink-600 sm:text-lg">{subtitle}</p>
  {/if}
</div>
