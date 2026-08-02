<script lang="ts">
  import { onMount } from 'svelte';
  import { createAvailabilityController } from './component-availability.js';
  import type { ComponentColorMode } from './component-color-mode.js';
  import type { ComponentFontId, FontWorkbenchTarget } from './font-options.js';
  import type { ComponentVariantId } from './component-variants.js';

  type FontAssignment = {
    roleId?: string;
    selector: string;
    family: string;
  };

  let {
    srcdoc,
    title,
    height = 260,
    variantId = 'original',
    colorMode = 'light',
    fontId = 'variant',
    fontFamily = '',
    fontTarget = 'preview',
    fontAssignments = [],
    unavailable = false
  }: {
    srcdoc: string;
    title: string;
    height?: number;
    variantId?: ComponentVariantId;
    colorMode?: ComponentColorMode;
    fontId?: ComponentFontId;
    fontFamily?: string;
    fontTarget?: FontWorkbenchTarget;
    fontAssignments?: FontAssignment[];
    unavailable?: boolean;
  } = $props();

  let container!: HTMLDivElement;
  let frame!: HTMLIFrameElement;
  let visible = $state(false);
  let frameHeight = $state<number | null>(null);
  let resizeObserver: ResizeObserver | null = null;
  let mutationObserver: MutationObserver | null = null;
  let resizeAnimationFrame = 0;
  const availabilityController = createAvailabilityController();
  const displayedHeight = $derived(frameHeight ?? height);

  const placeholder = `<!doctype html><html><body style="margin:0;min-height:180px;display:grid;place-items:center;background:#f8fafc;font:600 13px system-ui;color:#64748b">Preview loads when visible</body></html>`;

  $effect(() => {
    variantId;
    colorMode;
    fontId;
    fontFamily;
    fontTarget;
    fontAssignments;
    unavailable;
    applyPreviewState();
  });

  onMount(() => {
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          visible = true;
          intersectionObserver.disconnect();
        }
      },
      { rootMargin: '360px' }
    );

    intersectionObserver.observe(container);

    return () => {
      intersectionObserver.disconnect();
      resizeObserver?.disconnect();
      mutationObserver?.disconnect();
      if (resizeAnimationFrame) cancelAnimationFrame(resizeAnimationFrame);
    };
  });

  function numericStyle(value: string): number {
    const parsed = Number.parseFloat(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }

  function measureFrame(): void {
    resizeAnimationFrame = 0;
    const doc = frame?.contentDocument;
    const body = doc?.body;
    if (!doc || !body) return;

    const specimen = doc.querySelector<HTMLElement>(
      '[data-atlas-item], [data-atlas-preview], [data-atlas-shell]'
    );
    const bodyStyle = doc.defaultView?.getComputedStyle(body);
    const verticalPadding = bodyStyle
      ? numericStyle(bodyStyle.paddingTop) + numericStyle(bodyStyle.paddingBottom)
      : 0;

    const contentHeight = specimen
      ? Math.max(specimen.scrollHeight, specimen.getBoundingClientRect().height)
      : Math.max(body.scrollHeight, body.getBoundingClientRect().height);

    frameHeight = Math.max(1, Math.ceil(contentHeight + verticalPadding));
  }

  function scheduleResize(): void {
    if (resizeAnimationFrame) cancelAnimationFrame(resizeAnimationFrame);
    resizeAnimationFrame = requestAnimationFrame(measureFrame);
  }

  function applyFontAssignments(doc: Document): string {
    const styleSelector = 'style[data-atlas-font-workbench]';
    let style = doc.querySelector<HTMLStyleElement>(styleSelector);
    const css = fontAssignments
      .map((assignment) => `${assignment.selector} { font-family: ${assignment.family} !important; }`)
      .join('\n');

    if (!css) {
      style?.remove();
    } else {
      if (!style) {
        style = doc.createElement('style');
        style.dataset.atlasFontWorkbench = '';
        doc.head.append(style);
      }
      style.textContent = css;
    }

    return fontAssignments[0]?.family ?? fontFamily;
  }

  function applyPreviewState(): void {
    const doc = frame?.contentDocument;
    if (!doc) return;

    const primaryFontFamily = applyFontAssignments(doc);
    doc.documentElement.dataset.atlasVariant = variantId;
    doc.documentElement.dataset.atlasColorMode = colorMode;
    doc.documentElement.dataset.atlasFont = fontId;
    doc.documentElement.dataset.atlasFontTarget = fontTarget;
    doc.documentElement.dataset.atlasCustomFont = String(Boolean(primaryFontFamily));
    doc.documentElement.dataset.atlasFontWorkbench = String(fontAssignments.length > 0);
    if (primaryFontFamily) {
      doc.documentElement.style.setProperty('--atlas-custom-font-family', primaryFontFamily);
    } else {
      doc.documentElement.style.removeProperty('--atlas-custom-font-family');
    }
    availabilityController.apply(doc, unavailable);
    doc.dispatchEvent(new CustomEvent('atlas:variantchange', { detail: { variantId } }));
    doc.dispatchEvent(new CustomEvent('atlas:colormodechange', { detail: { colorMode } }));
    doc.dispatchEvent(new CustomEvent('atlas:fontchange', { detail: { fontId } }));
    doc.dispatchEvent(
      new CustomEvent('atlas:fontfamilychange', {
        detail: { fontFamily: primaryFontFamily, fontTarget, fontAssignments }
      })
    );
    doc.dispatchEvent(
      new CustomEvent('atlas:availabilitychange', { detail: { unavailable } })
    );
    scheduleResize();
  }

  function bindInteractiveDocument(doc: Document): void {
    if (doc.documentElement.dataset.atlasBound) return;
    doc.documentElement.dataset.atlasBound = 'true';

    doc.addEventListener(
      'click',
      (event) => {
        const target = event.target;
        if (
          unavailable &&
          target instanceof Element &&
          target.closest('[data-atlas-state-disabled]')
        ) {
          event.preventDefault();
          event.stopImmediatePropagation();
          return;
        }
        if (target instanceof Element && target.closest('a[href]')) event.preventDefault();
        scheduleResize();
      },
      true
    );
    doc.addEventListener(
      'keydown',
      (event) => {
        if (!unavailable || !(event.target instanceof Element)) return;
        if (!event.target.closest('[data-atlas-state-disabled]')) return;
        event.preventDefault();
        event.stopImmediatePropagation();
      },
      true
    );
    doc.addEventListener('submit', (event) => event.preventDefault());
    doc.addEventListener('toggle', scheduleResize, true);
    doc.addEventListener('input', scheduleResize, true);
    doc.addEventListener('change', scheduleResize, true);
    doc.addEventListener('transitionend', scheduleResize, true);
    doc.addEventListener('animationend', scheduleResize, true);
    doc.addEventListener('atlas:ready', scheduleResize);

    resizeObserver?.disconnect();
    resizeObserver = new ResizeObserver(scheduleResize);
    resizeObserver.observe(doc.documentElement);
    if (doc.body) resizeObserver.observe(doc.body);

    mutationObserver?.disconnect();
    mutationObserver = new MutationObserver(scheduleResize);
    if (doc.body) {
      mutationObserver.observe(doc.body, {
        attributes: true,
        childList: true,
        characterData: true,
        subtree: true
      });
    }
  }

  function handleLoad(): void {
    const doc = frame?.contentDocument;
    if (!doc) return;

    availabilityController.reset();
    bindInteractiveDocument(doc);
    applyPreviewState();
    scheduleResize();
    setTimeout(scheduleResize, 80);
    setTimeout(scheduleResize, 320);
  }
</script>

<div
  bind:this={container}
  class="overflow-hidden border-y-[3px] border-ink-950 bg-ink-50"
>
  <iframe
    bind:this={frame}
    {title}
    srcdoc={visible ? srcdoc : placeholder}
    onload={handleLoad}
    sandbox="allow-scripts allow-same-origin allow-popups allow-modals allow-forms"
    allow="clipboard-write"
    loading="lazy"
    class="block w-full border-0 bg-white"
    style={`height:${displayedHeight}px`}
  ></iframe>
</div>
