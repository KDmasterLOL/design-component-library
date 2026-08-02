<script lang="ts">
  import { base } from '$app/paths';
  import { BookOpen, Check, Clipboard, CodeXml, FileCode, Moon, Palette, Sun, Tags, Type, X } from '@lucide/svelte';
  import { colorModeCssFor, type ComponentColorMode } from './component-color-mode.js';
  import type { ComponentVariantId } from './component-variants.js';
  import {
    fontOption,
    fontWorkbenchForSpecimen,
    type ComponentFontId
  } from './font-options.js';
  import type { CatalogSpecimen } from './source-atlas';
  import SourcePreviewFrame from './SourcePreviewFrame.svelte';

  let {
    specimen,
    previewHeight = 260
  }: {
    specimen: CatalogSpecimen;
    previewHeight?: number;
  } = $props();

  let sourceOpen = $state(false);
  let activeTab = $state<'html' | 'css'>('html');
  let copied = $state<'html' | 'css' | null>(null);
  let selectedVariantId = $state<ComponentVariantId>('original');
  let colorMode = $state<ComponentColorMode>('light');
  let fontSelections = $state<Record<string, ComponentFontId>>({});
  let unavailable = $state(false);

  const isTypographyLibrary = $derived(specimen.family === 'typography');
  const selectedVariant = $derived(
    specimen.variants.find((variant) => variant.id === selectedVariantId) ?? specimen.variants[0]
  );
  const effectiveVariantId = $derived<ComponentVariantId>(
    isTypographyLibrary ? 'original' : (selectedVariant?.id ?? 'original')
  );
  const fontWorkbench = $derived(fontWorkbenchForSpecimen(specimen));
  const fontAssignments = $derived.by(() => {
    if (!isTypographyLibrary) return [];
    return fontWorkbench.roles.map((role) => {
      const selectedId = fontSelections[selectionKey(role.id)] ?? role.defaultId;
      return {
        roleId: role.id,
        selector: role.selector,
        family: fontOption(selectedId).stack
      };
    });
  });

  const visibleSource = $derived.by(() => {
    if (activeTab === 'html') return specimen.html;

    const chunks = [specimen.css];
    if (!isTypographyLibrary && selectedVariant?.id !== 'original' && selectedVariant?.css) {
      chunks.push(`/* Atlas variant: ${selectedVariant.label} */\n${selectedVariant.css}`);
    }
    const modeCss = colorModeCssFor(specimen.family, colorMode);
    if (modeCss) chunks.push(`/* Atlas color mode: Dark */\n${modeCss}`);
    if (isTypographyLibrary && fontAssignments.length > 0) {
      chunks.push(
        `/* Atlas typography role selections */\n${fontAssignments
          .map((assignment) => `${assignment.selector} { font-family: ${assignment.family}; }`)
          .join('\n')}`
      );
    }
    return chunks.filter(Boolean).join('\n\n');
  });

  function tagClass(index: number): string {
    const styles = [
      'bg-[#ffef5c]',
      'bg-[#ff8db3]',
      'bg-[#8be9ff]',
      'bg-[#b8ff70]',
      'bg-[#cbb8ff]',
      'bg-[#ffb86c]'
    ];
    return styles[index % styles.length];
  }

  function selectionKey(roleId: string): string {
    return `${specimen.id}:${roleId}`;
  }

  function selectFont(roleId: string, fontId: ComponentFontId): void {
    fontSelections = { ...fontSelections, [selectionKey(roleId)]: fontId };
  }

  async function copySource(kind: 'html' | 'css'): Promise<void> {
    const source = kind === 'html' ? specimen.html : visibleSource;
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(source);
    copied = kind;
    window.setTimeout(() => (copied = null), 1300);
  }
</script>

<article class="specimen-card overflow-hidden border-[3px] border-ink-950 bg-white shadow-[7px_7px_0_#07111f]">
  <header class="flex flex-col gap-4 p-4 sm:p-5">
    <div class="flex items-start justify-between gap-4">
      <div class="min-w-0">
        <p class="mb-1 flex items-center gap-1.5 font-mono text-[0.66rem] font-black tracking-[0.09em] text-ink-500 uppercase">
          <FileCode class="size-3.5" aria-hidden="true" />
          {specimen.sourceFile}
        </p>
        <h3 class="text-xl leading-tight font-black tracking-[-0.025em] text-ink-950">{specimen.title}</h3>
      </div>
      <span class="shrink-0 border-2 border-ink-950 bg-ink-950 px-2 py-1 font-mono text-[0.62rem] font-black tracking-[0.08em] text-white uppercase">
        Specimen
      </span>
    </div>

    <p class="text-sm leading-6 text-ink-600">{specimen.description}</p>

    <div class="flex flex-wrap gap-2" aria-label="Component tags">
      {#each specimen.tags as tag, index (`${tag}-${index}`)}
        <span class={`inline-flex items-center gap-1 border-2 border-ink-950 px-2 py-1 text-[0.66rem] font-black tracking-[0.04em] uppercase shadow-[2px_2px_0_#07111f] ${tagClass(index)}`}>
          {#if index === 0}<Tags class="size-3" aria-hidden="true" />{/if}
          {tag}
        </span>
      {/each}
    </div>

    {#if !isTypographyLibrary && specimen.variants.length > 1}
      <details class="specimen-variant-panel group border-[3px] border-ink-950 bg-[#f4efff] shadow-[4px_4px_0_#07111f]">
        <summary class="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 p-2.5 marker:content-none">
          <span class="flex min-w-0 items-center gap-2">
            <Palette class="size-4 shrink-0" aria-hidden="true" />
            <span class="shrink-0 text-[0.65rem] font-black uppercase text-ink-500">Design</span>
            <span class="min-w-0 truncate border-2 border-ink-950 bg-white px-2 py-1 font-mono text-[0.65rem] font-black uppercase">
              {selectedVariant?.label}
            </span>
          </span>
          <span class="flex shrink-0 items-center gap-2">
            <span class="hidden font-mono text-[0.6rem] font-black uppercase text-ink-500 sm:inline">
              {specimen.variants.length} variants
            </span>
            <a
              href={`${base}/designs/${selectedVariant?.docId ?? 'flat'}/`}
              class="inline-flex items-center gap-1.5 border-2 border-ink-950 bg-[#8be9ff] px-2 py-1 font-mono text-[0.62rem] font-black uppercase hover:bg-[#ffef5c]"
              aria-label={`Read ${selectedVariant?.label} design documentation`}
              onclick={(event) => event.stopPropagation()}
            >
              <BookOpen class="size-3.5" aria-hidden="true" /> Docs
            </a>
          </span>
        </summary>

        <div class="specimen-variant-grid grid gap-2 overflow-y-auto px-3 pb-3" aria-label={`${specimen.title} design variants`}>
          {#each specimen.variants as variant (variant.id)}
            <button
              type="button"
              onclick={() => (selectedVariantId = variant.id)}
              aria-pressed={selectedVariantId === variant.id}
              title={variant.description}
              class={`flex min-h-12 min-w-0 items-center gap-2 border-2 border-ink-950 px-2 py-1.5 text-left shadow-[2px_2px_0_#07111f] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${selectedVariantId === variant.id ? 'bg-[#cbb8ff]' : 'bg-white hover:bg-[#fffbe0]'}`}
            >
              <span
                class="size-7 shrink-0 border-2 border-ink-950"
                style={`background:${variant.swatch}`}
                aria-hidden="true"
              ></span>
              <span class="min-w-0 truncate text-[0.65rem] font-black uppercase">{variant.label}</span>
            </button>
          {/each}
        </div>
      </details>
    {/if}

    {#if isTypographyLibrary && fontWorkbench.kind !== 'native'}
      <div class="specimen-font-panel border-[3px] border-ink-950 bg-[#eef4ff] p-3 shadow-[4px_4px_0_#07111f]">
        <div class="min-w-0">
          <h4 class="flex items-center gap-2 text-xs font-black uppercase">
            <Type class="size-4" aria-hidden="true" /> {fontWorkbench.title}
          </h4>
          <p class="mt-1 max-w-2xl text-[0.68rem] leading-5 font-semibold text-ink-500">
            {fontWorkbench.description}
          </p>
        </div>

        <div class={`mt-3 grid gap-2 ${fontWorkbench.roles.length > 1 ? 'xl:grid-cols-2' : ''}`}>
          {#each fontWorkbench.roles as role (role.id)}
            <fieldset class="min-w-0 border-2 border-ink-950 bg-white p-2.5">
              <legend class="px-1 text-[0.65rem] font-black tracking-[0.04em] uppercase">
                {role.label}
              </legend>
              <p class="text-[0.64rem] leading-4 font-semibold text-ink-500">{role.description}</p>
              <div class="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {#each role.optionIds as optionId (optionId)}
                  {@const option = fontOption(optionId)}
                  {@const selected = (fontSelections[selectionKey(role.id)] ?? role.defaultId) === optionId}
                  <label
                    class={`grid min-h-16 cursor-pointer grid-cols-[auto_1fr] items-center gap-2 border-2 border-ink-950 p-2 shadow-[2px_2px_0_#07111f] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${selected ? 'bg-[#8be9ff]' : 'bg-[#fff7df] hover:bg-[#ffef5c]'}`}
                    title={option.description}
                  >
                    <input
                      class="sr-only"
                      type="radio"
                      name={`font-${specimen.id}-${role.id}`}
                      value={option.id}
                      checked={selected}
                      onchange={() => selectFont(role.id, optionId)}
                    />
                    <span
                      class="grid min-h-9 min-w-9 place-items-center border-2 border-ink-950 bg-white px-1 text-sm font-bold"
                      style={`font-family:${option.stack}`}
                      aria-hidden="true"
                    >
                      {option.sample}
                    </span>
                    <span class="min-w-0 truncate text-[0.62rem] font-black uppercase">{option.shortLabel}</span>
                  </label>
                {/each}
              </div>
            </fieldset>
          {/each}
        </div>
      </div>
    {/if}

    {#if !isTypographyLibrary}
      <div class="specimen-mode-panel flex flex-col gap-3 border-[3px] border-ink-950 bg-[#fff7df] p-3 shadow-[4px_4px_0_#07111f] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 class="text-xs font-black uppercase">Preview color mode</h4>
          <p class="mt-1 text-[0.68rem] font-semibold text-ink-500">
            Switch only this component between its light and dark implementations.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-label={`Toggle ${specimen.title} dark mode`}
          aria-checked={colorMode === 'dark'}
          onclick={() => (colorMode = colorMode === 'light' ? 'dark' : 'light')}
          class={`grid min-h-12 w-full max-w-44 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-[3px] border-ink-950 px-3 text-xs font-black uppercase shadow-[3px_3px_0_#07111f] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none sm:w-44 ${colorMode === 'dark' ? 'bg-[#172235] text-white' : 'bg-[#ffef5c] text-ink-950'}`}
        >
          <span class="inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap">
            {#if colorMode === 'dark'}
              <Moon class="size-4 shrink-0" aria-hidden="true" /> Dark
            {:else}
              <Sun class="size-4 shrink-0" aria-hidden="true" /> Light
            {/if}
          </span>
          <span
            class={`atlas-switch-track relative h-7 w-12 shrink-0 rounded-full border-2 transition-colors ${colorMode === 'dark' ? 'border-white bg-[#8be9ff]' : 'border-ink-950 bg-white'}`}
            aria-hidden="true"
          >
            <span
              class={`atlas-switch-thumb absolute top-1/2 left-1 size-5 -translate-y-1/2 rounded-full border-2 bg-white transition-transform duration-150 ${colorMode === 'dark' ? 'translate-x-5 border-ink-950' : 'translate-x-0 border-ink-950'}`}
            ></span>
          </span>
        </button>
      </div>
    {/if}

    {#if specimen.supportsAvailability}
      <div class="specimen-availability-panel flex flex-col gap-3 border-[3px] border-ink-950 bg-[#eefcff] p-3 shadow-[4px_4px_0_#07111f] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 class="text-xs font-black uppercase">Availability state</h4>
          <p class="mt-1 text-[0.68rem] font-semibold text-ink-500">
            Preview the same component as available or semantically unavailable.
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-label="Toggle unavailable state"
          aria-checked={unavailable}
          onclick={() => (unavailable = !unavailable)}
          class={`grid min-h-12 w-full max-w-52 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-[3px] border-ink-950 px-3 text-xs font-black uppercase shadow-[3px_3px_0_#07111f] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none sm:w-52 ${unavailable ? 'bg-[#ffcf70] text-ink-950' : 'bg-[#b8ff70] text-ink-950'}`}
        >
          <span class="inline-flex min-w-0 items-center gap-1.5 whitespace-nowrap">
            {#if unavailable}
              <X class="size-4 shrink-0" aria-hidden="true" />
              <span>Unavailable</span>
            {:else}
              <Check class="size-4 shrink-0" aria-hidden="true" />
              <span>Available</span>
            {/if}
          </span>
          <span
            class={`atlas-switch-track relative h-7 w-12 shrink-0 rounded-full border-2 border-ink-950 transition-colors ${unavailable ? 'bg-[#ff7a59]' : 'bg-white'}`}
            aria-hidden="true"
          >
            <span
              class={`atlas-switch-thumb absolute top-1/2 left-1 size-5 -translate-y-1/2 rounded-full border-2 border-ink-950 bg-white transition-transform duration-150 ${unavailable ? 'translate-x-5' : 'translate-x-0'}`}
            ></span>
          </span>
        </button>
      </div>
    {/if}
  </header>

  <SourcePreviewFrame
    srcdoc={specimen.previewDocument}
    title={isTypographyLibrary ? `${specimen.title} preview` : `${specimen.title} preview — ${selectedVariant?.label}`}
    height={previewHeight}
    variantId={effectiveVariantId}
    {colorMode}
    {fontAssignments}
    {unavailable}
  />

  <div class="flex flex-wrap items-center justify-between gap-3 p-4">
    <p class="font-mono text-[0.68rem] font-bold text-ink-500">{specimen.library}</p>
    <button
      type="button"
      onclick={() => (sourceOpen = !sourceOpen)}
      aria-expanded={sourceOpen}
      class="inline-flex min-h-10 items-center gap-2 border-[3px] border-ink-950 bg-[#ffef5c] px-3 text-xs font-black tracking-[0.04em] uppercase shadow-[4px_4px_0_#07111f] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#07111f] active:translate-x-1 active:translate-y-1 active:shadow-none"
    >
      {#if sourceOpen}<X class="size-4" aria-hidden="true" />{:else}<CodeXml class="size-4" aria-hidden="true" />{/if}
      {sourceOpen ? 'Close source' : 'View HTML/CSS'}
    </button>
  </div>

  {#if sourceOpen}
    <div class="source-panel border-t-[3px] border-ink-950 bg-ink-950 text-white">
      <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 p-3">
        <div class="flex gap-2" role="tablist" aria-label="Source type">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'html'}
            onclick={() => (activeTab = 'html')}
            class="source-tab border-2 border-white px-3 py-1.5 text-xs font-black uppercase data-[active=true]:bg-white data-[active=true]:text-ink-950"
            data-active={activeTab === 'html'}
          >
            HTML
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'css'}
            onclick={() => (activeTab = 'css')}
            class="source-tab border-2 border-white px-3 py-1.5 text-xs font-black uppercase data-[active=true]:bg-white data-[active=true]:text-ink-950"
            data-active={activeTab === 'css'}
          >
            CSS
          </button>
        </div>

        <button
          type="button"
          onclick={() => copySource(activeTab)}
          class="source-copy inline-flex items-center gap-2 border-2 border-white bg-white px-3 py-1.5 text-xs font-black text-ink-950 uppercase hover:bg-[#8be9ff]"
        >
          {#if copied === activeTab}<Check class="size-3.5" aria-hidden="true" /> Copied{:else}<Clipboard class="size-3.5" aria-hidden="true" /> Copy{/if}
        </button>
      </div>

      <pre class="max-h-[34rem] overflow-auto p-4 font-mono text-[0.72rem] leading-6 text-ink-100"><code>{visibleSource}</code></pre>
    </div>
  {/if}
</article>
