const sourceHtmlLoaders = import.meta.glob([
  '../../../docs/source-materials/*.html',
  '!../../../docs/source-materials/button-style-surface-library.html'
], {
  query: '?raw',
  import: 'default'
}) as Record<string, () => Promise<string>>;

function sourceHtml(fileName: string): () => Promise<string> {
  const path = `../../../docs/source-materials/${fileName}`;

  return async () => {
    const loader = sourceHtmlLoaders[path];
    if (!loader) throw new Error(`Source material not found: ${fileName}`);
    return loader();
  };
}

export type SourceLibraryConfig = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  sourceFile: string;
  loadHtml: () => Promise<string>;
  itemSelectors: string[];
  previewSelectors: string[];
  titleSelectors: string[];
  descriptionSelectors: string[];
  tagAttributes: string[];
  tagSelectors: string[];
  removeSelectors: string[];
  familyTags: string[];
  preferredHeight?: number;
};

const commonRemoveSelectors = [
  '.actions',
  '.copy',
  '.copy-css',
  '.copy-pattern',
  '.card-actions',
  '.semantic-note',
  '.rationale',
  '.meta',
  '.card-head',
  '.component-head',
  '.demo-card-head',
  '.showcase-card__header',
  'details',
  'footer'
];

export const sourceLibraries: SourceLibraryConfig[] = [
  {
    slug: 'buttons',
    title: 'Button design library',
    shortTitle: 'Buttons',
    description: 'Action hierarchy, shape, density, material, state, motion and expressive button treatments.',
    sourceFile: 'button-design-library.html',
    loadHtml: sourceHtml('button-design-library.html'),
    itemSelectors: ['article.card'],
    previewSelectors: ['.stage', '.preview', '.demo'],
    titleSelectors: ['.meta h2', '.meta h3', 'h2', 'h3'],
    descriptionSelectors: ['.meta p', '.description'],
    tagAttributes: ['data-tags', 'data-category', 'data-name'],
    tagSelectors: ['.tag', '.badge', '.meta small'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Action', 'Button', 'Interactive'],
    preferredHeight: 250
  },
  {
    slug: 'button-placements',
    title: 'Button placement pattern library',
    shortTitle: 'Button placements',
    description: 'Thirty-two spatial arrangements for actions across app bars, forms, cards, dialogs, overlays, games, watches, televisions and persistent surfaces.',
    sourceFile: 'button-placement-pattern-library.html',
    loadHtml: sourceHtml('button-placement-pattern-library.html'),
    itemSelectors: ['article.card'],
    previewSelectors: ['.stage'],
    titleSelectors: ['.meta h2', 'h2'],
    descriptionSelectors: ['.meta p'],
    tagAttributes: ['data-tags', 'data-name'],
    tagSelectors: ['.tag'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Button', 'Placement', 'Layout', 'Interactive'],
    preferredHeight: 260
  },
  {
    slug: 'controller-physical-buttons',
    title: 'Controller and physical button library',
    shortTitle: 'World controls',
    description: 'Forty-two controller inputs, industrial operators, vehicle controls, appliances, building systems, medical calls and adaptive switches.',
    sourceFile: 'controller-physical-button-library.html',
    loadHtml: sourceHtml('controller-physical-button-library.html'),
    itemSelectors: ['article.card'],
    previewSelectors: ['.stage'],
    titleSelectors: ['.meta h2', 'h2'],
    descriptionSelectors: ['.meta p'],
    tagAttributes: ['data-tags', 'data-name'],
    tagSelectors: ['.tag'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Button', 'Physical', 'Controller', 'Interactive'],
    preferredHeight: 250
  },
  {
    slug: 'code-blocks',
    title: 'Code block design library',
    shortTitle: 'Code blocks',
    description: 'Technical code surfaces, headers, line numbers, syntax treatments, copy controls and terminal variants.',
    sourceFile: 'code-block-design-library-extended.html',
    loadHtml: sourceHtml('code-block-design-library-extended.html'),
    itemSelectors: ['article.item', 'article.card'],
    previewSelectors: ['.code-card', '.preview', '.stage', '.demo'],
    titleSelectors: ['.item-title', '.meta h2', '.meta h3', 'h2', 'h3'],
    descriptionSelectors: ['.item-description', '.meta p', '.description'],
    tagAttributes: ['data-name', 'data-tags', 'data-category'],
    tagSelectors: ['.tag', '.badge', '.item-kicker'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Code', 'Technical', 'Content'],
    preferredHeight: 330
  },
  {
    slug: 'collapse-motion',
    title: 'Collapse and expand motion library',
    shortTitle: 'Collapse motion',
    description: 'Disclosure, accordion and expansion patterns with varied timing, easing and spatial transitions.',
    sourceFile: 'collapse-expand-animation-library.html',
    loadHtml: sourceHtml('collapse-expand-animation-library.html'),
    itemSelectors: ['article.demo-card', 'article.card'],
    previewSelectors: ['.example-stage', '.demo-stage', '.preview', '.demo'],
    titleSelectors: ['.demo-card-title', '.card-title', 'h2', 'h3'],
    descriptionSelectors: ['.demo-card-subtitle', '.rationale', '.description'],
    tagAttributes: ['data-tags', 'data-category', 'data-name'],
    tagSelectors: ['.tag', '.badge', '.eyebrow'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Motion', 'Disclosure', 'Interactive'],
    preferredHeight: 300
  },
  {
    slug: 'embedded-content-v2',
    title: 'Embedded content library v2',
    shortTitle: 'Embeds v2',
    description: 'Responsive media shells, privacy states, placeholders, errors, consent gates and themed embed frames.',
    sourceFile: 'embedded-content-design-library-v2.html',
    loadHtml: sourceHtml('embedded-content-design-library-v2.html'),
    itemSelectors: ['article.demo-card', '.demo-card'],
    previewSelectors: ['.embed-stage', '.demo-stage', '.preview', '.embed', '.embed-shell'],
    titleSelectors: ['.demo-card-title', '.demo-card-head h3', 'h3'],
    descriptionSelectors: ['.demo-card-subtitle', '.description'],
    tagAttributes: ['data-category', 'data-keywords', 'data-tags'],
    tagSelectors: ['.badge', '.tag'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Embed', 'Media', 'Content'],
    preferredHeight: 340
  },
  {
    slug: 'headings',
    title: 'Heading design library',
    shortTitle: 'Headings',
    description: 'Editorial, technical, product, decorative and navigable heading systems across hierarchy levels.',
    sourceFile: 'heading-design-library.html',
    loadHtml: sourceHtml('heading-design-library.html'),
    itemSelectors: ['article.card', '.card'],
    previewSelectors: ['.preview', '.stage', '.demo'],
    titleSelectors: ['.meta h2', '.meta h3', 'h2', 'h3'],
    descriptionSelectors: ['.meta p', '.description'],
    tagAttributes: ['data-categories', 'data-search', 'data-tags', 'data-category', 'data-name'],
    tagSelectors: ['.tag', '.badge'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Typography', 'Heading', 'Content'],
    preferredHeight: 250
  },
  {
    slug: 'fonts-typography',
    title: 'Font and typography design library',
    shortTitle: 'Fonts & typography',
    description: 'Eight purpose-built typography widgets for role-based font sets, editorial pairing, data, code, emoji, icon fonts, variable axes and accessibility spacing.',
    sourceFile: 'font-typography-library.html',
    loadHtml: sourceHtml('font-typography-library.html'),
    itemSelectors: ['article.card[data-atlas-widget]'],
    previewSelectors: ['.stage'],
    titleSelectors: ['.meta h2', 'h2'],
    descriptionSelectors: ['.meta p'],
    tagAttributes: ['data-tags', 'data-name'],
    tagSelectors: ['.tag'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Typography', 'Font', 'Prose', 'Icons'],
    preferredHeight: 300
  },
  {
    slug: 'horizontal-dividers',
    title: 'Horizontal divider design library',
    shortTitle: 'Horizontal lines',
    description: 'Rules, separators, ornaments, labels, gradients, materials and animated horizontal dividers.',
    sourceFile: 'horizontal-divider-design-library.html',
    loadHtml: sourceHtml('horizontal-divider-design-library.html'),
    itemSelectors: ['article.card'],
    previewSelectors: ['.preview', '.stage', '.demo'],
    titleSelectors: ['.meta h3', 'header h3', 'h3'],
    descriptionSelectors: ['.meta p', '.description'],
    tagAttributes: ['data-name', 'data-tags', 'data-category', 'data-cat'],
    tagSelectors: ['.tag', '.badge', '.meta small'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Divider', 'Layout', 'Decoration'],
    preferredHeight: 220
  },
  {
    slug: 'inline-code',
    title: 'Inline code in prose',
    shortTitle: 'Inline code',
    description: 'Neutral, semantic, diagnostic and editorial treatments for code, keyboard input, output and variables.',
    sourceFile: 'inline-code-prose-design-library.html',
    loadHtml: sourceHtml('inline-code-prose-design-library.html'),
    itemSelectors: ['article.card'],
    previewSelectors: ['.demo', '.preview', '.stage'],
    titleSelectors: ['.card-title h3', '.meta h3', 'h3'],
    descriptionSelectors: ['.rationale', '.meta p'],
    tagAttributes: ['data-tags', 'data-category', 'data-name'],
    tagSelectors: ['.tag'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Inline code', 'Typography', 'Technical'],
    preferredHeight: 220
  },
  {
    slug: 'object-links',
    title: 'Semantic object links',
    shortTitle: 'Object links',
    description: 'Sixty-six destination-aware link components for people, content, code, records, data, places and navigation.',
    sourceFile: 'link-widget-library(1).html',
    loadHtml: sourceHtml('link-widget-library(1).html'),
    itemSelectors: ['article.component-card'],
    previewSelectors: ['.demo-stage', '.preview', '.demo'],
    titleSelectors: ['.component-head h3', 'h3'],
    descriptionSelectors: ['.semantic-note p', '.description'],
    tagAttributes: ['data-category', 'data-search'],
    tagSelectors: ['.eyebrow', '.variant-badge'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Link', 'Semantic', 'Navigation'],
    preferredHeight: 250
  },
  {
    slug: 'inline-links',
    title: 'Inline text link style atlas',
    shortTitle: 'Inline links',
    description: 'Theme-derived, editorial, semantic, accessibility and design-system link treatments for prose.',
    sourceFile: 'link-widget-library(2).html',
    loadHtml: sourceHtml('link-widget-library(2).html'),
    itemSelectors: ['article.card'],
    previewSelectors: ['.demo', '.preview', '.stage'],
    titleSelectors: ['.card-head h3', 'h3'],
    descriptionSelectors: ['.meta', '.description'],
    tagAttributes: ['data-cat', 'data-search', 'data-category'],
    tagSelectors: ['.source', '.badge'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Link', 'Typography', 'Prose'],
    preferredHeight: 230
  },
  {
    slug: 'popovers',
    title: 'Popover design library',
    shortTitle: 'Popovers',
    description: 'Tooltips, menus, teaching bubbles, selectors, rich cards, context menus and positioning patterns.',
    sourceFile: 'popover-design-library.html',
    loadHtml: sourceHtml('popover-design-library.html'),
    itemSelectors: ['article.showcase-card', '.showcase-card'],
    previewSelectors: ['.showcase-card__demo', '.showcase-card__stage', '.showcase-stage', '.demo-stage', '.preview', '.stage'],
    titleSelectors: ['.showcase-card__title', '.showcase-card h3', 'h3'],
    descriptionSelectors: ['.showcase-card__description', '.showcase-card p', '.description'],
    tagAttributes: ['data-kind', 'data-search', 'data-category', 'data-tags'],
    tagSelectors: ['.badge', '.tag', '.eyebrow'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Popover', 'Overlay', 'Interactive'],
    preferredHeight: 300
  },
  {
    slug: 'embedded-content-atlas',
    title: 'Embedded content design atlas',
    shortTitle: 'Embed atlas',
    description: 'A second comprehensive embed reference covering shells, ratios, states, providers and privacy patterns.',
    sourceFile: 'preview.html',
    loadHtml: sourceHtml('preview.html'),
    itemSelectors: ['article.demo-card', '.demo-card'],
    previewSelectors: ['.embed-stage', '.demo-stage', '.preview', '.embed', '.embed-shell'],
    titleSelectors: ['.demo-card-title', '.demo-card-head h3', 'h3'],
    descriptionSelectors: ['.demo-card-subtitle', '.description'],
    tagAttributes: ['data-category', 'data-keywords', 'data-tags'],
    tagSelectors: ['.badge', '.tag'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Embed', 'Media', 'Responsive'],
    preferredHeight: 340
  },
  {
    slug: 'vertical-lines',
    title: 'Vertical line design library',
    shortTitle: 'Vertical lines',
    description: 'Minimal, patterned, material, themed, UI, decorative and animated vertical-line treatments.',
    sourceFile: 'vertical-line-design-library.html',
    loadHtml: sourceHtml('vertical-line-design-library.html'),
    itemSelectors: ['article.card'],
    previewSelectors: ['.preview', '.stage', '.demo'],
    titleSelectors: ['header b', 'header h3', 'h3'],
    descriptionSelectors: ['.description'],
    tagAttributes: ['data-cat', 'data-name', 'data-tags'],
    tagSelectors: ['header small', 'footer code'],
    removeSelectors: commonRemoveSelectors,
    familyTags: ['Line', 'Divider', 'Decoration'],
    preferredHeight: 250
  }
];
