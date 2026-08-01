<script lang="ts">
  import { Check, ChevronDown, Clipboard } from '@lucide/svelte';
  import { cn } from '../cn';

  let {
    code,
    language = 'text',
    filename,
    lineNumbers = true,
    collapsible = false,
    collapsedLines = 8,
    class: className
  }: {
    code: string;
    language?: string;
    filename?: string;
    lineNumbers?: boolean;
    collapsible?: boolean;
    collapsedLines?: number;
    class?: string;
  } = $props();

  let copied = $state(false);
  let expanded = $state(false);
  const lines = $derived(code.replace(/\n$/, '').split('\n'));
  const visibleLines = $derived(
    collapsible && !expanded && lines.length > collapsedLines ? lines.slice(0, collapsedLines) : lines
  );
  const isCollapsed = $derived(collapsible && !expanded && lines.length > collapsedLines);

  async function copyCode(): Promise<void> {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(code);
    copied = true;
    window.setTimeout(() => (copied = false), 1600);
  }
</script>

<figure
  class={cn(
    'overflow-hidden rounded-xl border border-ink-800 bg-ink-950 text-ink-100 shadow-lg',
    className
  )}
>
  <figcaption class="flex min-h-11 items-center justify-between border-b border-white/10 px-3">
    <div class="flex min-w-0 items-center gap-2 text-xs">
      <span class="rounded-md bg-brand-500/15 px-2 py-1 font-mono font-bold text-brand-300 uppercase">
        {language}
      </span>
      {#if filename}
        <span class="truncate font-mono text-ink-400">{filename}</span>
      {/if}
    </div>
    <button
      type="button"
      onclick={copyCode}
      class="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-semibold text-ink-300 hover:bg-white/10 hover:text-white"
      aria-live="polite"
    >
      {#if copied}
        <Check class="size-3.5" aria-hidden="true" /> Copied
      {:else}
        <Clipboard class="size-3.5" aria-hidden="true" /> Copy
      {/if}
    </button>
  </figcaption>

  <div class="overflow-x-auto py-4 font-mono text-[0.82rem] leading-6">
    {#each visibleLines as line, index}
      <div class="grid min-w-max grid-cols-[auto_1fr] px-4 hover:bg-white/[0.035]">
        {#if lineNumbers}
          <span class="mr-4 w-7 select-none text-right text-ink-600">{index + 1}</span>
        {/if}
        <code class="whitespace-pre text-ink-200">{line || ' '}</code>
      </div>
    {/each}
  </div>

  {#if isCollapsed || expanded}
    <button
      type="button"
      onclick={() => (expanded = !expanded)}
      class="flex w-full items-center justify-center gap-2 border-t border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold text-ink-300 hover:bg-white/[0.07] hover:text-white"
    >
      <ChevronDown
        class={cn('size-4 transition-transform', expanded && 'rotate-180')}
        aria-hidden="true"
      />
      {expanded ? 'Collapse code' : `Show ${lines.length - collapsedLines} more lines`}
    </button>
  {/if}
</figure>
