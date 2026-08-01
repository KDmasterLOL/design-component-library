<script lang="ts">
  import { base } from '$app/paths';
  import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ExternalLink, Hammer, Move3d, ShieldAlert } from '@lucide/svelte';
  import AppearanceControls from '../../_atlas/AppearanceControls.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>{data.doc.label} — Design Variant Documentation</title>
  <meta name="description" content={data.doc.summary} />
</svelte:head>

<div class="site-theme-root min-h-screen bg-[#f8f3e7] text-ink-950">
  <header class="site-header border-b-[3px] border-ink-950 bg-[#ffef5c]">
    <div class="mx-auto flex min-h-16 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6">
      <a href={`${base}/designs/`} class="inline-flex items-center gap-2 font-black uppercase"><ArrowLeft class="size-4" /> All variants</a>
      <div class="flex items-center gap-3">
        <a href={`${base}/`} class="hidden items-center gap-2 font-mono text-xs font-black uppercase lg:inline-flex"><BookOpen class="size-4" /> Component atlas</a>
        <AppearanceControls />
      </div>
    </div>
  </header>

  <main class="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:py-16">
    <article>
      <header class="grid gap-7 border-[3px] border-ink-950 bg-white p-6 shadow-[9px_9px_0_#07111f] lg:grid-cols-[minmax(0,1fr)_360px] lg:p-10">
        <div>
          <p class="font-mono text-xs font-black tracking-[0.1em] text-ink-500 uppercase">{data.doc.category}</p>
          <h1 class="mt-4 text-5xl leading-[0.9] font-black tracking-[-0.06em] sm:text-7xl">{data.doc.label}</h1>
          <p class="mt-6 max-w-3xl text-lg leading-8 font-semibold text-ink-700">{data.doc.summary}</p>
        </div>
        <div class="min-h-64 border-[3px] border-ink-950 shadow-[6px_6px_0_#07111f]" style={`background:${data.doc.swatch}`} aria-label={`${data.doc.label} visual swatch`}></div>
      </header>

      <section class="mt-10 grid gap-6 lg:grid-cols-2">
        <div class="border-[3px] border-ink-950 bg-[#cbb8ff] p-6 shadow-[6px_6px_0_#07111f]">
          <h2 class="flex items-center gap-2 text-2xl font-black"><BookOpen class="size-6" /> What it is</h2>
          <p class="mt-4 text-base leading-7 font-medium">{data.doc.definition}</p>
        </div>

        <div class="border-[3px] border-ink-950 bg-[#8be9ff] p-6 shadow-[6px_6px_0_#07111f]">
          <h2 class="flex items-center gap-2 text-2xl font-black"><Move3d class="size-6" /> Motion and feedback</h2>
          <p class="mt-4 text-base leading-7 font-medium">{data.doc.motion}</p>
        </div>
      </section>

      <section class="mt-6 border-[3px] border-ink-950 bg-white p-6 shadow-[6px_6px_0_#07111f] sm:p-8">
        <h2 class="flex items-center gap-2 text-3xl font-black"><Hammer class="size-7" /> How it is designed</h2>
        <ol class="mt-6 grid gap-4 md:grid-cols-3">
          {#each data.doc.construction as step, index}
            <li class="border-[3px] border-ink-950 bg-[#fff7df] p-5 shadow-[4px_4px_0_#07111f]">
              <span class="font-mono text-xs font-black uppercase">Step {index + 1}</span>
              <p class="mt-3 leading-7 font-semibold">{step}</p>
            </li>
          {/each}
        </ol>
      </section>

      <section class="mt-6 grid gap-6 lg:grid-cols-2">
        <div class="border-[3px] border-ink-950 bg-[#b8ff70] p-6 shadow-[6px_6px_0_#07111f]">
          <h2 class="flex items-center gap-2 text-2xl font-black"><CheckCircle2 class="size-6" /> Works well for</h2>
          <ul class="mt-5 space-y-3">
            {#each data.doc.bestFor as item}
              <li class="border-l-[5px] border-ink-950 pl-3 font-semibold">{item}</li>
            {/each}
          </ul>
        </div>

        <div class="border-[3px] border-ink-950 bg-[#ffcf70] p-6 shadow-[6px_6px_0_#07111f]">
          <h2 class="flex items-center gap-2 text-2xl font-black"><ShieldAlert class="size-6" /> Common failures</h2>
          <ul class="mt-5 space-y-3">
            {#each data.doc.avoid as item}
              <li class="border-l-[5px] border-ink-950 pl-3 font-semibold">{item}</li>
            {/each}
          </ul>
        </div>
      </section>

      {#if data.doc.references.length}
        <section class="mt-6 border-[3px] border-ink-950 bg-ink-950 p-6 text-white shadow-[6px_6px_0_#8be9ff]">
          <h2 class="text-2xl font-black">Primary references</h2>
          <div class="mt-4 flex flex-wrap gap-3">
            {#each data.doc.references as reference}
              <a href={reference.url} target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 border-2 border-white bg-white px-4 py-2 text-sm font-black text-ink-950 uppercase hover:bg-[#8be9ff]">
                {reference.label} <ExternalLink class="size-4" />
              </a>
            {/each}
          </div>
        </section>
      {/if}

      <nav class="mt-12 grid gap-4 sm:grid-cols-2" aria-label="Design variant pagination">
        {#if data.previous}
          <a href={`${base}/designs/${data.previous.id}/`} class="border-[3px] border-ink-950 bg-white p-5 shadow-[5px_5px_0_#07111f] transition hover:-translate-y-1 hover:shadow-[7px_7px_0_#07111f]">
            <span class="flex items-center gap-2 font-mono text-xs font-black uppercase"><ArrowLeft class="size-4" /> Previous</span>
            <span class="mt-2 block text-xl font-black">{data.previous.label}</span>
          </a>
        {:else}<span></span>{/if}

        {#if data.next}
          <a href={`${base}/designs/${data.next.id}/`} class="border-[3px] border-ink-950 bg-white p-5 text-right shadow-[5px_5px_0_#07111f] transition hover:-translate-y-1 hover:shadow-[7px_7px_0_#07111f]">
            <span class="flex items-center justify-end gap-2 font-mono text-xs font-black uppercase">Next <ArrowRight class="size-4" /></span>
            <span class="mt-2 block text-xl font-black">{data.next.label}</span>
          </a>
        {/if}
      </nav>
    </article>
  </main>
</div>
