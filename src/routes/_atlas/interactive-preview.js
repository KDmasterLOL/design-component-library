import { COMPONENT_AVAILABILITY_STYLE } from './component-availability.js';
import { COMPONENT_COLOR_MODE_STYLE } from './component-color-mode.js';
import { COMPONENT_FONT_STYLE } from './font-options.js';
import { COMPONENT_VARIANT_STYLE } from './component-variant-styles.js';
import { COMPREHENSIVE_VARIANT_STYLE } from './comprehensive-variant-styles.js';
import { ESTABLISHED_COLOR_MODE_STYLE } from './established-color-mode.js';
import { ESTABLISHED_VARIANT_STYLE } from './established-variant-styles.js';

/**
 * @typedef {object} InteractivePreviewConfig
 * @property {string} itemSelector
 * @property {number} itemIndex
 * @property {string[]} previewSelectors
 * @property {string[]} removeSelectors
 * @property {string} [sourceFile]
 * @property {string} [title]
 * @property {string} [family]
 * @property {'free'|'pill'|'circle'|'square'} [shape]
 * @property {boolean} [immediate]
 */

/**
 * @typedef {object} InteractionSnapshot
 * @property {string | null} pressed
 * @property {string | null} expanded
 * @property {string | null} selected
 * @property {boolean} active
 */

const PREVIEW_STYLE = `
html.atlas-preview-mode,
html.atlas-preview-mode body {
  min-width: 0 !important;
  min-height: 0 !important;
  height: auto !important;
  margin: 0 !important;
}

html.atlas-preview-mode body.atlas-preview-body {
  display: block !important;
  box-sizing: border-box !important;
  padding: 20px !important;
  overflow: visible !important;
  background: var(--page, var(--bg, var(--page-bg, #f4f5f7))) !important;
  color: var(--text, var(--ink, #111827));
}

html.atlas-preview-mode [data-atlas-chain] {
  display: block !important;
  box-sizing: border-box !important;
  width: 100% !important;
  min-width: 0 !important;
  min-height: 0 !important;
  height: auto !important;
  max-width: 100% !important;
  margin-inline: auto !important;
  padding: 0 !important;
}

html.atlas-preview-mode [data-atlas-shell] {
  display: block !important;
  width: 100% !important;
  max-width: 920px !important;
  height: auto !important;
  min-height: 0 !important;
  margin: auto !important;
  padding: 0 !important;
  overflow: visible !important;
  border: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
}

html.atlas-preview-mode [data-atlas-preview] {
  box-sizing: border-box !important;
  width: 100% !important;
  min-width: 0 !important;
  height: auto !important;
  max-width: 920px !important;
  margin: auto !important;
}

html.atlas-preview-mode [data-atlas-hidden] {
  display: none !important;
}

html.atlas-preview-mode [data-atlas-auxiliary] {
  z-index: 2147483000;
}

html.atlas-preview-mode [popover][data-atlas-popover-open] {
  display: block !important;
  position: fixed !important;
  inset: 50% auto auto 50% !important;
  max-width: min(92vw, 32rem) !important;
  max-height: 80vh !important;
  transform: translate(-50%, -50%) !important;
}

html.atlas-preview-mode a[href],
html.atlas-preview-mode button,
html.atlas-preview-mode summary,
html.atlas-preview-mode input,
html.atlas-preview-mode select,
html.atlas-preview-mode textarea {
  pointer-events: auto !important;
}

.atlas-preview-status {
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 2147483647;
  max-width: min(360px, calc(100vw - 24px));
  padding: 9px 12px;
  border: 2px solid #111827;
  background: #ffffff;
  color: #111827;
  box-shadow: 3px 3px 0 #111827;
  font: 700 12px/1.35 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 140ms ease, transform 140ms ease;
  pointer-events: none;
}

.atlas-preview-status[data-visible] {
  opacity: 1;
  transform: translateY(0);
}
` + COMPONENT_VARIANT_STYLE + ESTABLISHED_VARIANT_STYLE + COMPREHENSIVE_VARIANT_STYLE + COMPONENT_COLOR_MODE_STYLE + ESTABLISHED_COLOR_MODE_STYLE + COMPONENT_FONT_STYLE + COMPONENT_AVAILABILITY_STYLE;

/**
 * Build a preview that retains the complete source document and its scripts.
 * The injected runtime isolates one specimen only after source initialization.
 */
/**
 * @param {string} sourceHtml
 * @param {InteractivePreviewConfig} config
 * @returns {string}
 */
export function createInteractivePreviewDocument(sourceHtml, config) {
  if (typeof sourceHtml !== 'string' || sourceHtml.trim() === '') {
    throw new TypeError('Interactive previews require the original source HTML.');
  }

  const serializedConfig = JSON.stringify({ ...config, immediate: false }).replaceAll('<', '\\u003c');
  const runtimeSource = `\n<script data-atlas-preview-runtime>\n;(${atlasPreviewRuntime.toString()})(document, window, ${serializedConfig});\n<\/script>\n`;
  const styleSource = `\n<style data-atlas-preview-style>${PREVIEW_STYLE}</style>\n`;

  return injectIntoDocument(injectIntoDocument(sourceHtml, 'head', styleSource), 'body', runtimeSource);
}

/**
 * Runtime exported for DOM-level tests. It deliberately has no external
 * dependencies because its source is serialized into each srcdoc document.
 */
/**
 * @param {Document} document
 * @param {Window & typeof globalThis} window
 * @param {InteractivePreviewConfig} config
 * @returns {void}
 */
export function atlasPreviewRuntime(document, window, config) {
  'use strict';

  /** @type {WeakMap<Element, InteractionSnapshot>} */
  const stateBeforeInteraction = new WeakMap();
  /** @type {number | undefined} */
  let statusTimer;

  /**
   * @param {ParentNode} root
   * @param {string[] | undefined} selectors
   * @returns {Element | null}
   */
  function queryFirst(root, selectors) {
    for (const selector of selectors ?? []) {
      try {
        const match = root.querySelector(selector);
        if (match) return match;
      } catch {
        // Invalid source selector: continue with the remaining configured selectors.
      }
    }
    return null;
  }

  /** @param {unknown} root */
  function revealSpecimen(root) {
    if (!(root instanceof window.Element)) return;
    root.removeAttribute('hidden');
    root.removeAttribute('inert');
    root.classList.remove('hidden', 'is-filtered');
  }

  /**
   * @param {Element} root
   * @returns {Set<Element>}
   */
  function referencedElements(root) {
    /** @type {Set<Element>} */
    const elements = new Set();
    /** @param {string | null} id */
    const addById = (id) => {
      if (!id) return;
      const element = document.getElementById(id);
      if (element) elements.add(element);
    };

    root.querySelectorAll('[popovertarget]').forEach((trigger) => {
      addById(trigger.getAttribute('popovertarget'));
    });

    root.querySelectorAll('[aria-controls]').forEach((controller) => {
      for (const id of (controller.getAttribute('aria-controls') ?? '').split(/\s+/)) addById(id);
    });

    root.querySelectorAll('a[href^="#"]').forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href.length > 1) addById(href.slice(1));
    });

    root.querySelectorAll('[popover], dialog').forEach((element) => elements.add(element));

    document
      .querySelectorAll('[role="status"], [aria-live], .toast, .copy-toast, .notification-toast')
      .forEach((element) => elements.add(element));

    return elements;
  }

  /**
   * @param {Element} element
   * @param {Set<Element>} preserved
   * @returns {boolean}
   */
  function containsPreservedElement(element, preserved) {
    for (const candidate of preserved) {
      if (element === candidate || element.contains(candidate)) return true;
    }
    return false;
  }

  /**
   * @param {Element} start
   * @param {Element} stop
   * @param {Set<Element>} preserved
   */
  function markAndPrunePath(start, stop, preserved) {
    let current = start;
    while (current && current !== stop) {
      const parent = current.parentElement;
      if (!parent) break;

      for (const sibling of [...parent.children]) {
        if (sibling === current || containsPreservedElement(sibling, preserved)) continue;
        sibling.remove();
      }

      if (parent !== document.body) parent.setAttribute('data-atlas-chain', '');
      current = parent;
    }
  }

  /** @returns {HTMLElement} */
  function createStatus() {
    /** @type {HTMLElement | null} */
    let status = /** @type {HTMLElement | null} */ (document.querySelector('.atlas-preview-status'));
    if (status) return status;

    status = document.createElement('div');
    status.className = 'atlas-preview-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('data-atlas-auxiliary', '');
    document.body.append(status);
    return status;
  }

  /** @param {string} message */
  function showStatus(message) {
    const status = createStatus();
    status.textContent = message;
    status.setAttribute('data-visible', '');
    if (statusTimer !== undefined) window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => status.removeAttribute('data-visible'), 1500);
  }

  /** @param {unknown} text */
  async function fallbackCopy(text) {
    const value = String(text ?? '');
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.append(textarea);
    textarea.select();

    try {
      const copied = document.execCommand?.('copy') ?? false;
      if (!copied) throw new Error('The browser rejected the copy command.');
      return undefined;
    } finally {
      textarea.remove();
    }
  }

  function installClipboardFallback() {
    const nativeClipboard = window.navigator.clipboard;
    const nativeWrite = nativeClipboard?.writeText?.bind(nativeClipboard);
    /** @param {string} text */
    const writeText = async (text) => {
      if (nativeWrite) {
        try {
          await nativeWrite(String(text));
          return;
        } catch {
          // Permission policies commonly reject clipboard access inside srcdoc.
        }
      }
      await fallbackCopy(text);
    };

    try {
      const clipboard = nativeClipboard ? Object.create(nativeClipboard) : {};
      Object.defineProperty(clipboard, 'writeText', { configurable: true, value: writeText });
      Object.defineProperty(window.navigator, 'clipboard', { configurable: true, value: clipboard });
    } catch {
      // Source handlers that already contain an execCommand fallback still work.
    }
  }

  /** @param {EventTarget | null} target */
  function snapshotInteraction(target) {
    if (!(target instanceof window.Element)) return;
    const button = target.closest('button, [role="button"], [role="tab"]');
    if (!button) return;

    stateBeforeInteraction.set(button, {
      pressed: button.getAttribute('aria-pressed'),
      expanded: button.getAttribute('aria-expanded'),
      selected: button.getAttribute('aria-selected'),
      active: button.classList.contains('active')
    });
  }

  /**
   * @param {Element} button
   * @param {boolean} expanded
   */
  function toggleControlledRegion(button, expanded) {
    const ids = (button.getAttribute('aria-controls') ?? '').split(/\s+/).filter(Boolean);
    for (const id of ids) {
      const region = document.getElementById(id);
      if (!region) continue;
      region.toggleAttribute('hidden', !expanded);
      region.toggleAttribute('inert', !expanded);
      region.setAttribute('aria-hidden', String(!expanded));
    }
  }

  /** @param {EventTarget | null} target */
  function fallbackInteraction(target) {
    if (!(target instanceof window.Element)) return;
    const button = target.closest('button, [role="button"], [role="tab"]');
    if (!button || button.matches(':disabled, [aria-disabled="true"]')) return;

    const before = stateBeforeInteraction.get(button);
    if (!before) return;

    if (button.hasAttribute('aria-pressed') && button.getAttribute('aria-pressed') === before.pressed) {
      button.setAttribute('aria-pressed', String(before.pressed !== 'true'));
    }

    if (button.hasAttribute('aria-expanded') && button.getAttribute('aria-expanded') === before.expanded) {
      const expanded = before.expanded !== 'true';
      button.setAttribute('aria-expanded', String(expanded));
      toggleControlledRegion(button, expanded);
    }

    if (button.matches('[role="tab"]') && button.getAttribute('aria-selected') === before.selected) {
      const tablist = button.closest('[role="tablist"]');
      tablist?.querySelectorAll('[role="tab"]').forEach((tab) => {
        const selected = tab === button;
        tab.setAttribute('aria-selected', String(selected));
        tab.setAttribute('tabindex', selected ? '0' : '-1');
        toggleControlledRegion(tab, selected);
      });
    }

    const segmented = button.closest('.segmented');
    if (segmented && button.classList.contains('active') === before.active) {
      segmented.querySelectorAll('button').forEach((candidate) => {
        candidate.classList.toggle('active', candidate === button);
        candidate.setAttribute('aria-pressed', String(candidate === button));
      });
    }

    const popoverTarget = button.getAttribute('popovertarget');
    if (popoverTarget) {
      const popover = document.getElementById(popoverTarget);
      if (popover && typeof popover.showPopover !== 'function') {
        const open = !popover.hasAttribute('data-atlas-popover-open');
        popover.toggleAttribute('data-atlas-popover-open', open);
        popover.toggleAttribute('hidden', !open);
      }
    }
  }

  function installInteractionFallbacks() {
    document.addEventListener(
      'click',
      (event) => {
        const target = event.target;
        snapshotInteraction(target);

        if (target instanceof window.Element) {
          const link = target.closest('a[href]');
          if (link) {
            event.preventDefault();
            if (!link.getAttribute('href')?.startsWith('#')) showStatus('Navigation is disabled in component previews.');
          }

          if (target.closest('[aria-disabled="true"]')) event.preventDefault();
        }
      },
      true
    );

    document.addEventListener('click', (event) => {
      const target = event.target;
      window.queueMicrotask(() => fallbackInteraction(target));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') snapshotInteraction(event.target);
      if (event.key === 'Escape') {
        document.querySelectorAll('[popover][data-atlas-popover-open]').forEach((popover) => {
          popover.removeAttribute('data-atlas-popover-open');
          popover.setAttribute('hidden', '');
        });
      }
    }, true);

    document.addEventListener('submit', (event) => {
      event.preventDefault();
      showStatus('Form submission is disabled in component previews.');
    });
  }

  function reportSize() {
    const height = Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight ?? 0);
    try {
      window.parent?.postMessage({ type: 'atlas-preview-resize', height }, '*');
    } catch {
      // The parent also observes the iframe DOM directly when same-origin access is available.
    }
  }

  function installResizeReporting() {
    const schedule = () => window.requestAnimationFrame?.(reportSize) ?? window.setTimeout(reportSize, 0);
    if (typeof window.ResizeObserver === 'function') {
      const observer = new window.ResizeObserver(schedule);
      observer.observe(document.documentElement);
      if (document.body) observer.observe(document.body);
    }
    if (typeof window.MutationObserver === 'function' && document.body) {
      const observer = new window.MutationObserver(schedule);
      observer.observe(document.body, { attributes: true, childList: true, subtree: true });
    }
    reportSize();
  }

  /** @param {string} message */
  function showIsolationError(message) {
    document.body.replaceChildren();
    const error = document.createElement('p');
    error.style.cssText = 'margin:auto;padding:24px;border:2px solid #111827;background:#ff8db3;color:#111827;font:700 13px/1.5 system-ui';
    error.textContent = message;
    document.body.append(error);
  }

  function isolate() {
    let items;
    try {
      items = [...document.querySelectorAll(config.itemSelector)];
    } catch {
      showIsolationError(`Invalid specimen selector: ${config.itemSelector}`);
      return;
    }

    const item = items[config.itemIndex];
    if (!item) {
      showIsolationError(`Could not isolate specimen ${config.itemIndex + 1} from ${config.sourceFile ?? 'the source document'}.`);
      return;
    }

    const preview = queryFirst(item, config.previewSelectors) ?? item;
    const preserved = referencedElements(preview);
    referencedElements(item).forEach((element) => preserved.add(element));

    revealSpecimen(item);
    item.setAttribute('data-atlas-item', '');
    preview.setAttribute('data-atlas-preview', '');
    if (preview !== item) item.setAttribute('data-atlas-shell', '');

    markAndPrunePath(preview, item, preserved);
    markAndPrunePath(item, document.body, preserved);

    if (preview === item) {
      for (const selector of config.removeSelectors ?? []) {
        try {
          item.querySelectorAll(selector).forEach((element) => element.setAttribute('data-atlas-hidden', ''));
        } catch {
          // Ignore malformed optional selectors from source metadata.
        }
      }
    }

    for (const auxiliary of preserved) {
      auxiliary.setAttribute('data-atlas-auxiliary', '');
      if (!document.body.contains(auxiliary)) document.body.append(auxiliary);
    }

    document.documentElement.classList.add('atlas-preview-mode');
    document.documentElement.dataset.atlasReady = 'true';
    document.documentElement.dataset.atlasFamily = config.family ?? 'button';
    document.documentElement.dataset.atlasShape = config.shape ?? 'free';
    document.documentElement.dataset.atlasVariant = 'original';
    document.documentElement.dataset.atlasColorMode = 'light';
    document.documentElement.dataset.atlasFont = 'variant';
    document.documentElement.dataset.atlasAvailability = 'available';
    document.body.classList.add('atlas-preview-body');

    document.dispatchEvent(new window.CustomEvent('atlas:ready', {
      detail: { itemIndex: config.itemIndex, sourceFile: config.sourceFile }
    }));
  }

  function initialize() {
    installClipboardFallback();
    installInteractionFallbacks();
    isolate();
    installResizeReporting();
  }

  if (config.immediate) {
    initialize();
    return;
  }

  const schedule = () => {
    const run = () => initialize();
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => window.requestAnimationFrame(run));
    } else {
      window.setTimeout(run, 0);
    }
  };

  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
}

/**
 * @param {string} html
 * @param {string} elementName
 * @param {string} content
 * @returns {string}
 */
function injectIntoDocument(html, elementName, content) {
  const closingTag = new RegExp(`</${elementName}\\s*>`, 'i');
  if (closingTag.test(html)) return html.replace(closingTag, `${content}</${elementName}>`);

  if (elementName === 'head') {
    const openingHtml = /<html\b[^>]*>/i;
    if (openingHtml.test(html)) return html.replace(openingHtml, (match) => `${match}<head>${content}</head>`);
    return `<head>${content}</head>${html}`;
  }

  const closingHtml = /<\/html\s*>/i;
  if (closingHtml.test(html)) return html.replace(closingHtml, `<body>${content}</body></html>`);
  return `${html}<body>${content}</body>`;
}
