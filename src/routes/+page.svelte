<script lang="ts">
  import { base } from '$app/paths';
  import { ArrowDown, Blocks, BookOpen, CodeXml, FileStack, Search, Tags } from '@lucide/svelte';
  import AppearanceControls from './_atlas/AppearanceControls.svelte';
  import SourceAtlas from './_atlas/SourceAtlas.svelte';
  import { sourceLibraries } from './_atlas/source-materials';
</script>

<svelte:head>
  <title>Source Component Atlas — Svelte 5</title>
  <meta
    name="description"
    content="A complete searchable Svelte atlas of every component specimen in the supplied HTML source materials, with tags and HTML/CSS inspection."
  />
</svelte:head>

<div class="site-theme-root min-h-screen overflow-x-clip bg-[#f8f3e7] text-ink-950">
  <header class="site-header sticky top-0 z-50 border-b-[3px] border-ink-950 bg-[#ffef5c]">
    <div class="mx-auto flex min-h-16 max-w-[1680px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <a href="#top" class="flex items-center gap-3 font-black tracking-[-0.025em]">
        <span class="grid size-10 place-items-center border-[3px] border-ink-950 bg-[#ff8db3] shadow-[3px_3px_0_#07111f]">
          <Blocks class="size-5" aria-hidden="true" />
        </span>
        <span>
          <span class="block leading-none">SOURCE ATLAS</span>
          <span class="mt-1 block font-mono text-[0.6rem] tracking-[0.12em] uppercase">Svelte 5 · Tailwind CSS 4</span>
        </span>
      </a>

      <div class="flex items-center gap-3">
        <AppearanceControls />
        <a
          href={`${base}/designs/`}
          class="hidden min-h-10 items-center gap-2 border-[3px] border-ink-950 bg-[#8be9ff] px-3 text-xs font-black uppercase shadow-[3px_3px_0_#07111f] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#07111f] md:inline-flex"
        >
          Design docs <BookOpen class="size-4" aria-hidden="true" />
        </a>
        <a
          href="#atlas"
          class="hidden min-h-10 items-center gap-2 border-[3px] border-ink-950 bg-white px-3 text-xs font-black uppercase shadow-[3px_3px_0_#07111f] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#07111f] sm:inline-flex"
        >
          Browse components <ArrowDown class="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </header>

  <main id="top" class="mx-auto max-w-[1680px] px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
    <section class="site-hero relative grid gap-8 border-[3px] border-ink-950 bg-[#cbb8ff] p-6 shadow-[10px_10px_0_#07111f] lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,.75fr)] lg:p-10 xl:p-14">
      <div class="relative z-10">
        <p class="mb-5 inline-flex items-center gap-2 border-[3px] border-ink-950 bg-white px-3 py-2 font-mono text-xs font-black uppercase shadow-[3px_3px_0_#07111f]">
          <FileStack class="size-4" aria-hidden="true" /> {sourceLibraries.length} complete source libraries
        </p>
        <h1 class="max-w-5xl text-5xl leading-[0.88] font-black tracking-[-0.065em] sm:text-7xl xl:text-[7.4rem]">
          Every component.<br />One searchable site.
        </h1>
        <p class="mt-7 max-w-3xl text-lg leading-8 font-semibold text-ink-800 sm:text-xl">
          The site extracts semantic components from the supplied HTML files, removes style-only showcase cards, and applies the complete registered design-variant catalog with inspectable HTML and CSS.
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="#atlas"
            class="inline-flex min-h-12 items-center gap-2 border-[3px] border-ink-950 bg-[#ffef5c] px-5 font-black uppercase shadow-[5px_5px_0_#07111f] transition hover:-translate-y-1 hover:shadow-[7px_7px_0_#07111f] active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            <Search class="size-5" aria-hidden="true" /> Open atlas
          </a>
          <span class="inline-flex min-h-12 items-center gap-2 border-[3px] border-ink-950 bg-white px-5 font-black uppercase shadow-[5px_5px_0_#07111f]">
            <Tags class="size-5" aria-hidden="true" /> Semantic tags
          </span>
          <span class="inline-flex min-h-12 items-center gap-2 border-[3px] border-ink-950 bg-[#8be9ff] px-5 font-black uppercase shadow-[5px_5px_0_#07111f]">
            <CodeXml class="size-5" aria-hidden="true" /> HTML + CSS viewer
          </span>
        </div>
      </div>

      <div class="grid content-center gap-4" aria-label="Atlas capabilities">
        <article class="rotate-1 border-[3px] border-ink-950 bg-white p-5 shadow-[7px_7px_0_#07111f]">
          <span class="font-mono text-xs font-black uppercase">01 · Complete extraction</span>
          <h2 class="mt-3 text-2xl font-black tracking-[-0.03em]">Static and script-generated cards</h2>
          <p class="mt-2 text-sm leading-6 font-medium text-ink-600">Dynamic heading and inline-link libraries are read after their source scripts generate the catalog.</p>
        </article>
        <article class="dark-ink-on-accent -rotate-1 border-[3px] border-ink-950 bg-[#b8ff70] p-5 shadow-[7px_7px_0_#07111f]">
          <span class="font-mono text-xs font-black uppercase">02 · Local appearance</span>
          <h2 class="mt-3 text-2xl font-black tracking-[-0.03em]">Variant and light/dark controls</h2>
          <p class="mt-2 text-sm leading-6 font-medium text-ink-700">Every specimen exposes the complete visual-system and interaction-treatment catalog, plus independent color mode and availability state.</p>
        </article>
        <article class="dark-ink-on-accent rotate-[0.5deg] border-[3px] border-ink-950 bg-[#ff8db3] p-5 shadow-[7px_7px_0_#07111f]">
          <span class="font-mono text-xs font-black uppercase">03 · Inspectable source</span>
          <h2 class="mt-3 text-2xl font-black tracking-[-0.03em]">View and copy HTML/CSS</h2>
          <p class="mt-2 text-sm leading-6 font-medium text-ink-700">Every specimen card has an expandable source panel with separate HTML and CSS tabs.</p>
        </article>
      </div>
    </section>

    <div id="atlas" class="scroll-mt-24 pt-16 lg:pt-24">
      <SourceAtlas libraries={sourceLibraries} />
    </div>
  </main>

  <footer class="site-footer mt-20 border-t-[3px] border-ink-950 bg-ink-950 px-4 py-8 text-white sm:px-6 lg:px-8">
    <div class="mx-auto flex max-w-[1680px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p class="font-black uppercase">Source Component Atlas</p>
      <p class="font-mono text-xs text-ink-300">Svelte 5 runes · Tailwind CSS 4 · source-driven extraction</p>
    </div>
  </footer>
</div>
