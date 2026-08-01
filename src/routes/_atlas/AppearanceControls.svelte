<script lang="ts">
  import { onMount } from 'svelte';
  import { Moon, Sun, Type } from '@lucide/svelte';
  import {
    applySiteFont,
    resolveSiteFont,
    SITE_FONT_STORAGE_KEY,
    siteFontOptions,
    type SiteFontId
  } from './font-options.js';
  import {
    applySiteTheme,
    resolveSiteTheme,
    SITE_THEME_STORAGE_KEY,
    type SiteTheme
  } from './site-theme.js';

  let siteTheme = $state<SiteTheme>('light');
  let siteFont = $state<SiteFontId>('system-sans');

  onMount(() => {
    siteTheme = resolveSiteTheme(document.documentElement.dataset.siteTheme);
    siteFont = resolveSiteFont(document.documentElement.dataset.siteFont);
    applySiteTheme(document, siteTheme);
    applySiteFont(document, siteFont);
  });

  function toggleSiteTheme(): void {
    siteTheme = siteTheme === 'light' ? 'dark' : 'light';
    applySiteTheme(document, siteTheme);
    try {
      localStorage.setItem(SITE_THEME_STORAGE_KEY, siteTheme);
    } catch {
      // Appearance still applies for the current page when storage is unavailable.
    }
  }

  function changeFont(event: Event): void {
    siteFont = resolveSiteFont((event.currentTarget as HTMLSelectElement).value);
    applySiteFont(document, siteFont);
    try {
      localStorage.setItem(SITE_FONT_STORAGE_KEY, siteFont);
    } catch {
      // Appearance still applies for the current page when storage is unavailable.
    }
  }
</script>

<div class="site-appearance-controls flex items-center gap-2" aria-label="Site appearance">
  <label class="site-font-control relative inline-flex min-h-10 items-center border-[3px] border-ink-950 bg-white shadow-[3px_3px_0_#07111f]">
    <Type class="pointer-events-none absolute left-2.5 size-4" aria-hidden="true" />
    <span class="sr-only">Site font</span>
    <select
      aria-label="Site font"
      value={siteFont}
      onchange={changeFont}
      class="min-h-9 max-w-42 cursor-pointer appearance-none bg-transparent py-1 pr-7 pl-8 text-xs font-black uppercase outline-none sm:max-w-48"
      style={`font-family:${siteFontOptions.find((option) => option.id === siteFont)?.stack}`}
    >
      {#each siteFontOptions as option}
        <option value={option.id} style={`font-family:${option.stack}`}>{option.label}</option>
      {/each}
    </select>
    <span class="pointer-events-none absolute right-2 text-[0.55rem] font-black" aria-hidden="true">▼</span>
  </label>

  <button
    type="button"
    role="switch"
    aria-label={`Switch site to ${siteTheme === 'dark' ? 'light' : 'dark'} theme`}
    title={`Switch to ${siteTheme === 'dark' ? 'light' : 'dark'} theme`}
    aria-checked={siteTheme === 'dark'}
    onclick={toggleSiteTheme}
    class="site-theme-toggle grid size-10 shrink-0 place-items-center border-[3px] border-ink-950 bg-white shadow-[3px_3px_0_#07111f] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#07111f]"
  >
    {#if siteTheme === 'dark'}
      <Sun class="size-4" aria-hidden="true" />
    {:else}
      <Moon class="size-4" aria-hidden="true" />
    {/if}
  </button>
</div>
