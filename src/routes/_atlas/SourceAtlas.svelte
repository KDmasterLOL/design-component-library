<script lang="ts">
  import { Check, ChevronLeft, ChevronRight, Funnel, LoaderCircle, Search, Sparkles, X } from '@lucide/svelte';
  import { extractSpecimens, type CatalogSpecimen } from './source-atlas';
  import type { SourceLibraryConfig } from './source-materials';
  import { matchesSelectedTags, toggleSelectedTag } from './tag-filter.js';
  import SourceSpecimenCard from './SourceSpecimenCard.svelte';

  let { libraries }: { libraries: SourceLibraryConfig[] } = $props();

  const pageSize = 12;
  let activeSlug = $state('');
  let specimens = $state<CatalogSpecimen[]>([]);
  let cache = $state<Record<string, CatalogSpecimen[]>>({});
  let sourceHtmlCache = $state<Record<string, string>>({});
  let activeSourceHtml = $state('');
  let query = $state('');
  let activeTags = $state<string[]>([]);
  let page = $state(1);
  let loading = $state(true);
  let error = $state('');

  const activeLibrary = $derived(libraries.find((library) => library.slug === activeSlug) ?? libraries[0]!);

  $effect(() => {
    if (!activeSlug) {
      if (libraries[0]) activeSlug = libraries[0].slug;
      return;
    }

    const library = activeLibrary;
    const cachedHtml = sourceHtmlCache[library.slug];
    if (cachedHtml) {
      activeSourceHtml = cachedHtml;
      return;
    }

    activeSourceHtml = '';
    if (!cache[library.slug]) loading = true;
    let cancelled = false;

    library.loadHtml().then(
      (html) => {
        if (cancelled) return;
        sourceHtmlCache = { ...sourceHtmlCache, [library.slug]: html };
        if (activeSlug === library.slug) activeSourceHtml = html;
      },
      (cause) => {
        if (cancelled || activeSlug !== library.slug) return;
        error = cause instanceof Error ? cause.message : `Could not load ${library.sourceFile}.`;
        loading = false;
      }
    );

    return () => {
      cancelled = true;
    };
  });

  const tagCounts = $derived.by(() => {
    const counts = new Map<string, number>();
    for (const specimen of specimens) {
      for (const tag of specimen.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
    return [...counts.entries()].sort((left, right) => right[1] - left[1] || left[0].localeCompare(right[0]));
  });
  const filteredSpecimens = $derived.by(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return specimens.filter((specimen) => {
      const matchesTags = matchesSelectedTags(specimen.tags, activeTags);
      const matchesQuery = !normalizedQuery || specimen.searchText.includes(normalizedQuery);
      return matchesTags && matchesQuery;
    });
  });
  const pageCount = $derived(Math.max(1, Math.ceil(filteredSpecimens.length / pageSize)));
  const pagedSpecimens = $derived(filteredSpecimens.slice((page - 1) * pageSize, page * pageSize));
  const resultStart = $derived(filteredSpecimens.length ? (page - 1) * pageSize + 1 : 0);
  const resultEnd = $derived(Math.min(page * pageSize, filteredSpecimens.length));

  function selectLibrary(slug: string): void {
    if (slug === activeSlug) return;
    activeSlug = slug;
    query = '';
    activeTags = [];
    page = 1;
    error = '';

    const cached = cache[slug];
    specimens = cached ?? [];
    activeSourceHtml = sourceHtmlCache[slug] ?? '';
    loading = !cached;
  }

  function toggleTag(tag: string): void {
    activeTags = toggleSelectedTag(activeTags, tag);
    page = 1;
  }

  function clearTags(): void {
    activeTags = [];
    page = 1;
  }

  function handleSourceLoad(event: Event, library: SourceLibraryConfig): void {
    const iframe = event.currentTarget as HTMLIFrameElement;
    const doc = iframe.contentDocument;
    if (!doc) {
      error = `Could not read ${library.sourceFile}.`;
      loading = false;
      return;
    }

    requestAnimationFrame(() => {
      try {
        const sourceHtml = sourceHtmlCache[library.slug];
        if (!sourceHtml) throw new Error(`Source HTML is unavailable for ${library.sourceFile}.`);
        const extracted = extractSpecimens(doc, library, sourceHtml);
        cache = { ...cache, [library.slug]: extracted };
        if (activeSlug === library.slug) {
          specimens = extracted;
          loading = false;
          error = extracted.length ? '' : `No specimen cards were detected in ${library.sourceFile}.`;
          page = 1;
        }
      } catch (cause) {
        if (activeSlug === library.slug) {
          error = cause instanceof Error ? cause.message : `Failed to extract ${library.sourceFile}.`;
          loading = false;
        }
      }
    });
  }
</script>

<section aria-labelledby="atlas-title" class="atlas-root space-y-8">
  <div class="atlas-intro border-[3px] border-ink-950 bg-[#8be9ff] p-5 shadow-[8px_8px_0_#07111f] sm:p-7">
    <div class="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
      <div>
        <p class="mb-2 flex items-center gap-2 font-mono text-xs font-black tracking-[0.12em] uppercase">
          <Sparkles class="size-4" aria-hidden="true" /> Complete source atlas
        </p>
        <h2 id="atlas-title" class="max-w-4xl text-3xl leading-none font-black tracking-[-0.045em] sm:text-5xl">
          Every specimen from every source file.
        </h2>
        <p class="mt-4 max-w-3xl text-base leading-7 font-medium text-ink-800">
          Select a source library, filter by component meaning, choose locally designed variants on each specimen, and inspect the exact source HTML and CSS.
        </p>
      </div>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div class="border-[3px] border-ink-950 bg-white p-3 shadow-[4px_4px_0_#07111f]">
          <strong class="block text-2xl font-black">{libraries.length}</strong>
          <span class="text-xs font-bold uppercase">Source files</span>
        </div>
        <div class="dark-ink-on-accent border-[3px] border-ink-950 bg-[#ffef5c] p-3 shadow-[4px_4px_0_#07111f]">
          <strong class="block text-2xl font-black">{specimens.length}</strong>
          <span class="text-xs font-bold uppercase">Current items</span>
        </div>
        <div class="dark-ink-on-accent col-span-2 border-[3px] border-ink-950 bg-[#ff8db3] p-3 shadow-[4px_4px_0_#07111f] sm:col-span-1">
          <strong class="block text-2xl font-black">{tagCounts.length}</strong>
          <span class="text-xs font-bold uppercase">Tag groups</span>
        </div>
      </div>
    </div>
  </div>

  <nav aria-label="Source libraries" class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    {#each libraries as library, index}
      <button
        type="button"
        onclick={() => selectLibrary(library.slug)}
        aria-current={library.slug === activeSlug ? 'true' : undefined}
        class={`atlas-library-button group min-h-24 border-[3px] border-ink-950 p-4 text-left shadow-[5px_5px_0_#07111f] transition hover:-translate-y-1 hover:shadow-[7px_7px_0_#07111f] aria-[current=true]:translate-x-1 aria-[current=true]:translate-y-1 aria-[current=true]:shadow-none ${library.slug === activeSlug ? 'bg-[#ffef5c]' : 'bg-white'}`}
      >
        <span class="flex items-start justify-between gap-3">
          <span class="text-base font-black leading-tight">{library.shortTitle}</span>
          <span class="border-2 border-ink-950 bg-ink-950 px-1.5 py-0.5 font-mono text-[0.6rem] font-black text-white">
            {String(index + 1).padStart(2, '0')}
          </span>
        </span>
        <span class="mt-2 block font-mono text-[0.63rem] font-bold text-ink-500">
          {cache[library.slug]?.length ?? '—'} specimens
        </span>
      </button>
    {/each}
  </nav>

  <div class="atlas-control-panel border-[3px] border-ink-950 bg-white shadow-[7px_7px_0_#07111f]">
    <div class="grid gap-4 border-b-[3px] border-ink-950 p-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
      <div>
        <p class="font-mono text-[0.68rem] font-black tracking-[0.1em] text-ink-500 uppercase">{activeLibrary.sourceFile}</p>
        <h3 class="mt-1 text-2xl font-black tracking-[-0.03em]">{activeLibrary.title}</h3>
        <p class="mt-2 max-w-4xl text-sm leading-6 text-ink-600">{activeLibrary.description}</p>
      </div>
      <span class="w-fit border-[3px] border-ink-950 bg-[#b8ff70] px-3 py-2 text-xs font-black uppercase shadow-[3px_3px_0_#07111f]">
        {loading ? 'Extracting source' : `${filteredSpecimens.length} matches`}
      </span>
    </div>

    <div class="grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_auto]">
      <label class="relative block">
        <span class="sr-only">Search components</span>
        <Search class="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2" aria-hidden="true" />
        <input
          type="search"
          value={query}
          oninput={(event) => {
            query = event.currentTarget.value;
            page = 1;
          }}
          placeholder="Search title, description, source metadata or tags…"
          class="h-12 w-full border-[3px] border-ink-950 bg-white pr-4 pl-11 text-sm font-bold shadow-[4px_4px_0_#07111f] outline-none placeholder:font-medium placeholder:text-ink-400 focus:bg-[#fffbe0]"
        />
      </label>
      <div class="flex min-h-12 items-center gap-2 border-[3px] border-ink-950 bg-ink-950 px-3 py-2 text-xs font-black text-white uppercase">
        <Funnel class="size-4" aria-hidden="true" />
        {activeTags.length === 0 ? 'All tags' : `${activeTags.length} selected`}
      </div>
    </div>

    <div class="border-t-[3px] border-ink-950 p-4">
      <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h4 class="text-sm font-black uppercase">Filter by component tags</h4>
          <p class="mt-1 text-xs font-medium text-ink-500">
            These tags describe purpose, mechanism, content and behavior—not visual design. Results must contain every selected tag.
          </p>
        </div>
        <button
          type="button"
          onclick={clearTags}
          disabled={activeTags.length === 0}
          class="inline-flex min-h-10 w-fit items-center gap-2 border-2 border-ink-950 bg-white px-3 text-xs font-black uppercase shadow-[2px_2px_0_#07111f] disabled:pointer-events-none disabled:opacity-35"
        >
          <X class="size-4" aria-hidden="true" /> Clear selected
        </button>
      </div>

      <div
        class="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
        aria-label="Component tag filters"
      >
        <button
          type="button"
          onclick={clearTags}
          aria-pressed={activeTags.length === 0}
          class={`flex min-h-11 items-center justify-between gap-2 border-2 border-ink-950 px-3 py-2 text-left text-xs font-black uppercase shadow-[2px_2px_0_#07111f] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${activeTags.length === 0 ? 'bg-[#ffef5c]' : 'bg-white hover:bg-[#fffbe0]'}`}
        >
          <span>All</span>
          <span class="font-mono">{specimens.length}</span>
        </button>

        {#each tagCounts as [tag, count]}
          <button
            type="button"
            onclick={() => toggleTag(tag)}
            aria-pressed={activeTags.includes(tag)}
            class={`flex min-h-11 min-w-0 items-center justify-between gap-2 border-2 border-ink-950 px-3 py-2 text-left text-xs font-black uppercase shadow-[2px_2px_0_#07111f] transition active:translate-x-0.5 active:translate-y-0.5 active:shadow-none ${activeTags.includes(tag) ? 'bg-[#ff8db3]' : 'bg-white hover:bg-[#fffbe0]'}`}
          >
            <span class="flex min-w-0 items-center gap-1.5">
              {#if activeTags.includes(tag)}
                <Check class="size-3.5 shrink-0" aria-hidden="true" />
              {/if}
              <span class="truncate">{tag}</span>
            </span>
            <span class="shrink-0 font-mono">{count}</span>
          </button>
        {/each}
      </div>
    </div>
  </div>

  {#if loading}
    <div class="grid min-h-64 place-items-center border-[3px] border-ink-950 bg-white shadow-[7px_7px_0_#07111f]">
      <p class="flex items-center gap-3 text-sm font-black uppercase"><LoaderCircle class="size-5 animate-spin" /> Reading {activeLibrary.sourceFile}</p>
    </div>
  {:else if error}
    <div class="dark-ink-on-accent border-[3px] border-ink-950 bg-[#ff8db3] p-6 font-bold shadow-[7px_7px_0_#07111f]">{error}</div>
  {:else if pagedSpecimens.length}
    <div class="grid items-start gap-7 xl:grid-cols-2">
      {#each pagedSpecimens as specimen (specimen.id)}
        <SourceSpecimenCard specimen={specimen} previewHeight={activeLibrary.preferredHeight} />
      {/each}
    </div>
  {:else}
    <div class="dark-ink-on-accent border-[3px] border-ink-950 bg-[#ffef5c] p-8 text-center font-black shadow-[7px_7px_0_#07111f]">
      No specimens match the current query and tag.
    </div>
  {/if}

  {#if !loading && filteredSpecimens.length > pageSize}
    <div class="flex flex-col gap-3 border-[3px] border-ink-950 bg-white p-4 shadow-[6px_6px_0_#07111f] sm:flex-row sm:items-center sm:justify-between">
      <p class="text-sm font-black">Showing {resultStart}–{resultEnd} of {filteredSpecimens.length}</p>
      <div class="flex items-center gap-3">
        <button
          type="button"
          onclick={() => (page = Math.max(1, page - 1))}
          disabled={page === 1}
          aria-label="Previous page"
          class="grid size-10 place-items-center border-[3px] border-ink-950 bg-[#8be9ff] shadow-[3px_3px_0_#07111f] disabled:opacity-35"
        >
          <ChevronLeft class="size-5" aria-hidden="true" />
        </button>
        <span class="min-w-24 text-center font-mono text-sm font-black">{page} / {pageCount}</span>
        <button
          type="button"
          onclick={() => (page = Math.min(pageCount, page + 1))}
          disabled={page === pageCount}
          aria-label="Next page"
          class="grid size-10 place-items-center border-[3px] border-ink-950 bg-[#8be9ff] shadow-[3px_3px_0_#07111f] disabled:opacity-35"
        >
          <ChevronRight class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  {/if}

  {#if activeSourceHtml}
    {#key activeLibrary.slug}
      <iframe
        title={`Source extractor for ${activeLibrary.title}`}
        srcdoc={activeSourceHtml}
        onload={(event) => handleSourceLoad(event, activeLibrary)}
        sandbox="allow-scripts allow-same-origin"
        tabindex="-1"
        aria-hidden="true"
        class="pointer-events-none fixed -left-[12000px] top-0 h-[900px] w-[1440px] opacity-0"
      ></iframe>
    {/key}
  {/if}
</section>
