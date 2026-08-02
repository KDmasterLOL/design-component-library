import {
  componentFamilyForLibrary,
  componentShapeForSpecimen,
  isAvailabilityOnlySpecimen,
  isAvailabilityStateTag,
  isDesignStyleTag,
  supportsAvailability as supportsAvailabilityState,
  variantsForSpecimen,
  type ComponentFamily,
  type ComponentVariantOption
} from './component-variants.js';
import { createInteractivePreviewDocument } from './interactive-preview.js';
import { isStyleShowcaseSpecimen } from './specimen-classification.js';
import type { SourceLibraryConfig } from './source-materials';

export type CatalogSpecimen = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  html: string;
  css: string;
  previewDocument: string;
  sourceFile: string;
  library: string;
  librarySlug: string;
  family: ComponentFamily;
  shape: 'free' | 'pill' | 'circle' | 'square';
  variants: ComponentVariantOption[];
  supportsAvailability: boolean;
  typographyWorkbench?: string | null;
  searchText: string;
};

const SEMANTIC_TAG_RULES: Array<[RegExp, string]> = [
  [/motion|animated|animation|transition|orbit|scanner|liquid|expand|collapse/i, 'Motion'],
  [/accessible|accessibility|keyboard|focus|wcag|reduced.motion/i, 'Accessible'],
  [/dashboard|product|enterprise|record|dataset|metric/i, 'Product UI'],
  [/technical|engineering|code|developer|api/i, 'Technical'],
  [/semantic|citation|definition|status|diagnostic/i, 'Semantic']
];

const GENERIC_GLOBAL_SELECTORS = [':root', 'html', 'body', '*', '::selection'];

export function extractSpecimens(
  doc: Document,
  config: SourceLibraryConfig,
  sourceHtml: string
): CatalogSpecimen[] {
  const { items, selector: itemSelector } = selectLargestCollection(doc, config.itemSelectors);
  const allStyles = [...doc.querySelectorAll('style')].map((style) => style.textContent ?? '').join('\n\n');

  return items.flatMap((item, index) => {
    const title = firstText(item, config.titleSelectors) || `${config.shortTitle} ${index + 1}`;
    if (
      isAvailabilityOnlySpecimen(title) ||
      isStyleShowcaseSpecimen(title, config.sourceFile)
    ) return [];
    const description = firstText(item, config.descriptionSelectors) || nearestSectionDescription(item) || config.description;
    const preview = extractPreview(doc, item, config);
    const html = extractHtmlSource(item, preview);
    const css = extractCssSource(doc, item, preview, allStyles);
    const rawSearch = config.tagAttributes
      .map((attribute) => item.getAttribute(attribute) ?? '')
      .join(' ');
    const tagSignal = `${title} ${description} ${rawSearch} ${item.textContent ?? ''} ${preview.outerHTML} ${item.dataset.css ?? ''}`;
    const tags = collectTags(item, config, tagSignal);
    const family = componentFamilyForLibrary(config.slug);
    const specimenContext = {
      family,
      title,
      sourceFile: config.sourceFile,
      tags,
      html,
      css
    };
    const shape = componentShapeForSpecimen(specimenContext);
    const variants = variantsForSpecimen(specimenContext);
    const supportsAvailability = supportsAvailabilityState({ family, title, tags });
    const previewDocument = createInteractivePreviewDocument(sourceHtml, {
      itemSelector,
      itemIndex: index,
      previewSelectors: config.previewSelectors,
      removeSelectors: config.removeSelectors,
      sourceFile: config.sourceFile,
      title,
      family,
      shape
    });
    const section = item.closest('section')?.querySelector(':scope > .section-heading h2, :scope > .section-head h2, :scope > h2')?.textContent?.trim() ?? '';

    return [{
      id: `${config.slug}-${index + 1}-${slugify(title)}`,
      title,
      description,
      tags,
      html,
      css,
      previewDocument,
      sourceFile: config.sourceFile,
      library: config.title,
      librarySlug: config.slug,
      family,
      shape,
      variants,
      supportsAvailability,
      typographyWorkbench: item.dataset.atlasWorkbench ?? null,
      searchText: normalizeWhitespace(`${title} ${description} ${tags.join(' ')} ${rawSearch} ${section}`.toLowerCase())
    }];
  });
}

function selectLargestCollection(
  doc: Document,
  selectors: string[]
): { items: HTMLElement[]; selector: string } {
  let selected: HTMLElement[] = [];
  let selectedSelector = selectors[0] ?? 'body';

  for (const selector of selectors) {
    const candidates = [...doc.querySelectorAll<HTMLElement>(selector)].filter(isLikelySpecimen);
    if (candidates.length > selected.length) {
      selected = candidates;
      selectedSelector = selector;
    }
  }

  return { items: selected, selector: selectedSelector };
}

function isLikelySpecimen(element: HTMLElement): boolean {
  if (element.closest('header.hero, .hero, nav, aside')) return false;
  return Boolean(
    element.querySelector('.preview, .stage, .demo, .demo-stage, .example-stage, .code-card, .embed, [popover], [popovertarget]') ||
      element.dataset.tags ||
      element.dataset.name ||
      element.dataset.category ||
      element.dataset.cat ||
      element.dataset.kind
  );
}

function firstText(root: Element, selectors: string[]): string {
  for (const selector of selectors) {
    const text = root.querySelector(selector)?.textContent;
    if (text?.trim()) return normalizeWhitespace(text);
  }
  return '';
}

function nearestSectionDescription(item: Element): string {
  const section = item.closest('section');
  if (!section) return '';
  const text = section.querySelector(':scope > .section-heading p, :scope > .section-head p')?.textContent;
  return text ? normalizeWhitespace(text) : '';
}

function extractPreview(doc: Document, item: HTMLElement, config: SourceLibraryConfig): HTMLElement {
  let source: HTMLElement | null = null;

  for (const selector of config.previewSelectors) {
    source = item.querySelector<HTMLElement>(selector);
    if (source) break;
  }

  const clone = (source ?? item).cloneNode(true) as HTMLElement;

  if (!source) {
    for (const selector of config.removeSelectors) {
      clone.querySelectorAll(selector).forEach((element) => element.remove());
    }
  }

  clone.querySelectorAll('script, .copy, .copy-css, .copy-pattern, [data-action="copy-css"]').forEach((element) => element.remove());
  clone.removeAttribute('hidden');
  clone.classList.remove('hidden', 'is-filtered');
  delete clone.dataset.hidden;
  clone.querySelectorAll<HTMLElement>('.hidden, .is-filtered').forEach((element) => {
    element.classList.remove('hidden', 'is-filtered');
  });

  const triggerTargets = [...clone.querySelectorAll<HTMLElement>('[popovertarget]')]
    .map((trigger) => trigger.getAttribute('popovertarget'))
    .filter((target): target is string => Boolean(target));

  for (const target of triggerTargets) {
    if (clone.querySelector(`#${cssEscape(target)}`)) continue;
    const popover = doc.getElementById(target);
    if (popover) clone.append(popover.cloneNode(true));
  }

  return clone;
}

function extractHtmlSource(item: HTMLElement, preview: HTMLElement): string {
  const exactMarkup = codeFromLabelledDetails(item, /markup|html/i);
  return formatHtml(exactMarkup || preview.outerHTML);
}

function extractCssSource(doc: Document, item: HTMLElement, preview: HTMLElement, fallback: string): string {
  const explicitCss = [
    item.dataset.css,
    item.querySelector<HTMLElement>('[data-css]')?.dataset.css,
    codeFromLabelledDetails(item, /css|style/i),
    [...item.querySelectorAll('pre.code')]
      .map((element) => element.textContent?.trim() ?? '')
      .find((value) => value.includes('{') && value.includes('}'))
  ]
    .filter((value): value is string => Boolean(value?.trim()))
    .join('\n\n');

  const relevantCss = cssForElement(doc, preview);
  const chunks = [...new Set([explicitCss, relevantCss].filter(Boolean))];
  const result = chunks.join('\n\n').trim() || fallback.trim();

  if (result.length <= 48_000) return result;
  return `${result.slice(0, 48_000)}\n\n/* Output shortened in the atlas. Open ${item.ownerDocument.title || 'the source file'} for the complete stylesheet. */`;
}

function codeFromLabelledDetails(item: HTMLElement, label: RegExp): string {
  for (const details of item.querySelectorAll('details')) {
    const summary = details.querySelector('summary')?.textContent ?? '';
    if (!label.test(summary)) continue;
    const code = details.querySelector('pre code, pre')?.textContent?.trim();
    if (code) return code;
  }
  return '';
}

function cssForElement(doc: Document, element: HTMLElement): string {
  const classes = new Set<string>();
  const ids = new Set<string>();
  const tags = new Set<string>();

  for (const node of [element, ...element.querySelectorAll<HTMLElement>('*')]) {
    node.classList.forEach((className) => classes.add(className));
    if (node.id) ids.add(node.id);
    tags.add(node.tagName.toLowerCase());
  }

  const chunks: string[] = [];
  for (const sheet of [...doc.styleSheets]) {
    try {
      const css = filterRules([...sheet.cssRules], classes, ids, tags);
      if (css) chunks.push(css);
    } catch {
      // Cross-origin stylesheets are ignored. The source materials are primarily inline CSS.
    }
  }

  return chunks.join('\n\n');
}

function filterRules(
  rules: CSSRule[],
  classes: Set<string>,
  ids: Set<string>,
  tags: Set<string>
): string {
  const output: string[] = [];

  for (const rule of rules) {
    if (/^@(keyframes|font-face|property)/i.test(rule.cssText)) {
      output.push(rule.cssText);
      continue;
    }

    if ('selectorText' in rule && typeof rule.selectorText === 'string') {
      if (selectorIsRelevant(rule.selectorText, classes, ids, tags)) output.push(rule.cssText);
      continue;
    }

    if ('cssRules' in rule) {
      const groupingRule = rule as CSSGroupingRule;
      const nested = filterRules([...groupingRule.cssRules], classes, ids, tags);
      if (!nested) continue;
      const prefix = rule.cssText.slice(0, rule.cssText.indexOf('{')).trim();
      output.push(`${prefix} {\n${indent(nested)}\n}`);
    }
  }

  return output.join('\n\n');
}

function selectorIsRelevant(
  selector: string,
  classes: Set<string>,
  ids: Set<string>,
  tags: Set<string>
): boolean {
  if (GENERIC_GLOBAL_SELECTORS.some((global) => selector.includes(global))) return true;
  for (const className of classes) if (selector.includes(`.${className}`)) return true;
  for (const id of ids) if (selector.includes(`#${id}`)) return true;
  if (!/[.#]/.test(selector)) {
    const bareTags = selector
      .replace(/\[[^\]]+\]/g, ' ')
      .replace(/::?[a-z-]+(?:\([^)]*\))?/gi, ' ')
      .match(/[a-z][a-z0-9-]*/gi) ?? [];
    if (bareTags.some((tag) => tags.has(tag.toLowerCase()))) return true;
  }
  return false;
}

function collectTags(item: HTMLElement, config: SourceLibraryConfig, searchable: string): string[] {
  const tags = new Set<string>();
  const addTag = (value: string): void => {
    const tag = normalizeTag(value);
    if (tag && !isDesignStyleTag(tag) && !isAvailabilityStateTag(tag)) tags.add(tag);
  };

  config.familyTags.forEach(addTag);

  for (const attribute of config.tagAttributes) {
    const value = item.getAttribute(attribute);
    if (!value || attribute === 'data-search') continue;
    splitTags(value).forEach(addTag);
  }

  for (const selector of config.tagSelectors) {
    item.querySelectorAll(selector).forEach((element) => {
      const value = element.textContent?.trim();
      if (value) addTag(value);
    });
  }

  for (const [pattern, label] of SEMANTIC_TAG_RULES) {
    if (pattern.test(searchable)) addTag(label);
  }

  return [...tags].slice(0, 12);
}

function splitTags(value: string): string[] {
  if (value.includes(',')) return value.split(',').map((tag) => tag.trim());
  if (value.includes('|')) return value.split('|').map((tag) => tag.trim());
  return value
    .split(/\s+/)
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 1 && tag.length < 30);
}

function normalizeTag(value: string): string {
  const clean = normalizeWhitespace(value.replace(/^#+/, '').replace(/[_-]+/g, ' '));
  if (!clean) return '';
  if (/^[A-Z0-9]{2,}$/.test(clean)) return clean;
  return clean.charAt(0).toUpperCase() + clean.slice(1).toLowerCase();
}

function formatHtml(html: string): string {
  return html
    .replace(/>\s+</g, '>\n<')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
}

function indent(value: string): string {
  return value
    .split('\n')
    .map((line) => `  ${line}`)
    .join('\n');
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return entities[character];
  });
}

function cssEscape(value: string): string {
  if (typeof CSS !== 'undefined' && CSS.escape) return CSS.escape(value);
  return value.replace(/[^a-zA-Z0-9_-]/g, '\\$&');
}
