const STYLE_LIBRARY = 'button-style-surface-library.html';

const STYLE_SHOWCASE_PATTERNS = Object.freeze({
  'button-design-library.html': /^(?:pill outlines|tonal buttons|animated gradient|glassmorphism|soft ui|neo[- ]?brutalism|bauhaus|desktop retro|pixel game|cyberpunk|neon outline|liquid fill|light sweep|magnetic pointer|physical depth|morphing label|text action|skeuomorphic|editorial serif|organic shape|holographic)$/i,
  'code-block-design-library-extended.html': /^(?:editorial paper|neon console|neo[- ]?brutalist|frosted glass|subtle gradient|blueprint)$/i,
  'embedded-content-design-library-v2.html': /^(?:editorial rule|neo[- ]?brutalist|glass|minimal docs switcher|floating glass action dock|editorial composition)$/i,
  'preview.html': /^(?:editorial rule|neo[- ]?brutalist|glass|minimal docs switcher|floating glass action dock|editorial composition)$/i,
  'horizontal-divider-design-library.html': /^(?:holographic|hot neon|pixel bar|blueprint scale)$/i,
  'inline-code-prose-design-library.html': /(?:editorial|glass token|blueprint grid|bookishminimal|marker washeditorial|monospace onlyquieteditorial)/i,
  'popover-design-library.html': /^pixel inventory$/i,
  'vertical-line-design-library.html': /^(?:neon|glass|brutalist|retro)$/i
});

/**
 * Remove generated numbering and normalize whitespace before classification.
 * @param {string} title
 */
export function normalizeSpecimenTitle(title) {
  return String(title)
    .replace(/^\s*\d+\s*(?:[.·:—-])\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Returns true when the specimen exists only to demonstrate a visual style
 * that is already represented by the per-component variant selector.
 * Semantic components remain catalog entries even when their source styling
 * happens to use a recognizable design language.
 *
 * @param {string} title
 * @param {string} sourceFile
 */
export function isStyleShowcaseSpecimen(title, sourceFile) {
  if (sourceFile === STYLE_LIBRARY) return true;
  const pattern = STYLE_SHOWCASE_PATTERNS[sourceFile];
  return pattern ? pattern.test(normalizeSpecimenTitle(title)) : false;
}

export const styleShowcaseSourceFile = STYLE_LIBRARY;
