<script lang="ts">
  import { base } from '$app/paths';
  import { ArrowLeft, ArrowRight, BookOpen, Layers3 } from '@lucide/svelte';
  import AppearanceControls from '../_atlas/AppearanceControls.svelte';
  import { designVariantDocs } from '../_atlas/design-variant-docs.js';

  const groups = [
    ['Design systems', designVariantDocs.filter((doc) => doc.category === 'Design system' || doc.category === 'Platform design guidance')],
    ['Visual styles', designVariantDocs.filter((doc) => ['Visual style', 'Graphic design style', 'Web design practice', 'Interface style', 'Material style', 'Accessibility treatment', 'Color treatment'].includes(doc.category))],
    ['Interaction and control treatments', designVariantDocs.filter((doc) => ['Control treatment', 'Shape and control treatment', 'Interaction treatment'].includes(doc.category))],
    ['Physical control domains', designVariantDocs.filter((doc) => doc.category === 'Physical control domain')]
  ] as const;
</script>

<svelte:head>
  <title>Design Variant Documentation — Source Atlas</title>
  <meta name="description" content="Documentation for every design system, visual style, and interaction treatment available in the Source Component Atlas." />
</svelte:head>

<div class="site-theme-root min-h-screen bg-[#f8f3e7] text-ink-950">
  <header class="site-header border-b-[3px] border-ink-950 bg-[#ffef5c]">
    <div class="mx-auto flex min-h-16 max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6">
      <a href={`${base}/`} class="inline-flex items-center gap-2 font-black uppercase"><ArrowLeft class="size-4" /> Component atlas</a>
      <div class="flex items-center gap-3">
        <span class="hidden items-center gap-2 font-mono text-xs font-black uppercase lg:inline-flex"><BookOpen class="size-4" /> Design documentation</span>
        <AppearanceControls />
      </div>
    </div>
  </header>

  <main class="mx-auto max-w-[1500px] px-4 py-10 sm:px-6 lg:py-16">
    <section class="border-[3px] border-ink-950 bg-[#cbb8ff] p-6 shadow-[9px_9px_0_#07111f] sm:p-10">
      <p class="inline-flex items-center gap-2 border-2 border-ink-950 bg-white px-3 py-2 font-mono text-xs font-black uppercase"><Layers3 class="size-4" /> {designVariantDocs.length} documented variants</p>
      <h1 class="mt-6 max-w-5xl text-5xl leading-[0.92] font-black tracking-[-0.055em] sm:text-7xl">Design systems, visual styles, and interaction treatments.</h1>
      <p class="mt-6 max-w-3xl text-lg leading-8 font-semibold">Every option in a component’s variant selector has a documentation page describing what it is, how to construct it, how it moves, where it works, and where it fails.</p>
    </section>

    {#each groups as [title, docs]}
      {#if docs.length}
        <section class="mt-14">
          <h2 class="border-b-[3px] border-ink-950 pb-3 text-3xl font-black tracking-[-0.035em]">{title}</h2>
          <div class="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {#each docs as doc}
              <a href={`${base}/designs/${doc.id}/`} class="group border-[3px] border-ink-950 bg-white p-5 shadow-[6px_6px_0_#07111f] transition hover:-translate-y-1 hover:shadow-[9px_9px_0_#07111f]">
                <span class="block h-24 border-2 border-ink-950" style={`background:${doc.swatch}`}></span>
                <span class="mt-4 flex items-start justify-between gap-3">
                  <span>
                    <span class="block text-xl font-black">{doc.label}</span>
                    <span class="mt-1 block font-mono text-[0.65rem] font-black uppercase text-ink-500">{doc.category}</span>
                  </span>
                  <ArrowRight class="mt-1 size-5 shrink-0 transition group-hover:translate-x-1" />
                </span>
                <span class="mt-3 block text-sm leading-6 text-ink-600">{doc.summary}</span>
              </a>
            {/each}
          </div>
        </section>
      {/if}
    {/each}
  </main>
</div>
