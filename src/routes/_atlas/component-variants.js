/** @typedef {'original'|'flat'|'outline'|'pill-outline'|'tonal'|'ghost'|'material'|'fluent'|'carbon'|'ant'|'apple'|'spectrum'|'primer'|'minimal'|'swiss'|'editorial'|'neo-brutal'|'glass'|'soft-ui'|'clay'|'high-contrast'|'monochrome'|'terminal'|'blueprint'|'neon'|'luxury'|'playful'|'retro'|'gradient'|'holographic'|'skeuomorphic'|'organic'|'cyber'|'pixel'|'bauhaus'|'liquid'|'light-sweep'|'magnetic'|'depth-3d'|'morphing'} ComponentVariantId */
/** @typedef {'button'|'placement'|'physical'|'code'|'disclosure'|'embed'|'heading'|'typography'|'divider'|'inline-code'|'link'|'popover'|'line'} ComponentFamily */

/**
 * @typedef {object} ComponentVariantOption
 * @property {ComponentVariantId} id
 * @property {string} label
 * @property {string} description
 * @property {string} swatch
 * @property {string} css
 * @property {string} docId
 */

const DEFINITIONS = Object.freeze({
  original: {
    id: 'original',
    label: 'Flat design',
    description: 'The source implementation, classified as the closest established visual style.',
    swatch: 'linear-gradient(135deg,#f8fafc 0 58%,#2563eb 58%)'
  },
  flat: {
    id: 'flat',
    label: 'Flat design',
    description: 'Two-dimensional surfaces, simple color hierarchy and little or no simulated depth.',
    swatch: 'linear-gradient(135deg,#f8fafc 0 58%,#2563eb 58%)'
  },
  outline: {
    id: 'outline',
    label: 'Outline',
    description: 'Transparent surfaces defined primarily by a visible boundary and text color.',
    swatch: 'linear-gradient(135deg,#ffffff 0 68%,#111827 68% 74%,#ffffff 74%)'
  },
  'pill-outline': {
    id: 'pill-outline',
    label: 'Pill outline',
    description: 'Capsule geometry with a transparent surface and explicit outline treatment.',
    swatch: 'radial-gradient(ellipse at center,#ffffff 0 52%,#111827 53% 59%,#ffffff 60%)'
  },
  tonal: {
    id: 'tonal',
    label: 'Tonal',
    description: 'Low-emphasis colored surfaces derived from the accent hue rather than full saturation.',
    swatch: 'linear-gradient(135deg,#ede9fe 0 62%,#6d55e7 62%)'
  },
  ghost: {
    id: 'ghost',
    label: 'Ghost',
    description: 'Near-invisible resting surface that reveals structure through hover and focus states.',
    swatch: 'linear-gradient(135deg,#ffffff 0 72%,#94a3b8 72% 76%,#ffffff 76%)'
  },
  fluent: {
    id: 'fluent',
    label: 'Fluent 2',
    description: 'Microsoft Fluent 2 styling with restrained depth, standardized corners and adaptive tokens.',
    swatch: 'linear-gradient(135deg,#f5f5f5 0 58%,#0f6cbd 58%)'
  },
  carbon: {
    id: 'carbon',
    label: 'Carbon',
    description: 'IBM Carbon styling with dense enterprise geometry, strong hierarchy and square controls.',
    swatch: 'linear-gradient(135deg,#161616 0 55%,#0f62fe 55%)'
  },
  ant: {
    id: 'ant',
    label: 'Ant Design',
    description: 'Ant Design styling with compact spacing, blue action hierarchy and controlled radii.',
    swatch: 'linear-gradient(135deg,#ffffff 0 58%,#1677ff 58%)'
  },
  apple: {
    id: 'apple',
    label: 'Apple HIG',
    description: 'Apple platform styling with concentric geometry, system materials and prominent controls.',
    swatch: 'linear-gradient(135deg,#f5f5f7 0 58%,#007aff 58%)'
  },
  spectrum: {
    id: 'spectrum',
    label: 'Spectrum',
    description: 'Adobe Spectrum styling with precise control states, neutral surfaces and clear focus treatment.',
    swatch: 'linear-gradient(135deg,#f8f8f8 0 58%,#1473e6 58%)'
  },
  primer: {
    id: 'primer',
    label: 'Primer',
    description: 'GitHub Primer styling with pragmatic borders, compact radii and developer-tool clarity.',
    swatch: 'linear-gradient(135deg,#f6f8fa 0 58%,#0969da 58%)'
  },
  swiss: {
    id: 'swiss',
    label: 'Swiss style',
    description: 'International Typographic Style with strict grid, sans-serif typography and asymmetric clarity.',
    swatch: 'linear-gradient(135deg,#ffffff 0 48%,#e1251b 48% 58%,#111111 58%)'
  },
  monochrome: {
    id: 'monochrome',
    label: 'Monochrome',
    description: 'Black, white and gray hierarchy without decorative color.',
    swatch: 'linear-gradient(135deg,#ffffff 0 50%,#111111 50%)'
  },
  clay: {
    id: 'clay',
    label: 'Claymorphism',
    description: 'Inflated pastel surfaces with rounded volumes, inner highlights and soft depth.',
    swatch: 'linear-gradient(135deg,#a9c8ff,#f5b9df)'
  },
  'neo-brutal': {
    id: 'neo-brutal',
    label: 'Neo brutal',
    description: 'Structural heavy outlines, hard shadows and flat color.',
    swatch: 'linear-gradient(135deg,#ffef5c 0 58%,#ff8db3 58%)'
  },
  glass: {
    id: 'glass',
    label: 'Glass',
    description: 'Translucent layered surfaces with blur and luminous edges.',
    swatch: 'linear-gradient(135deg,#695cffaa,#2edbffaa,#ffffff99)'
  },
  material: {
    id: 'material',
    label: 'Material',
    description: 'Tonal hierarchy, controlled elevation and rounded geometry.',
    swatch: 'linear-gradient(135deg,#6750a4,#eaddff)'
  },
  minimal: {
    id: 'minimal',
    label: 'Minimal',
    description: 'Reduced ornament, neutral color and precise spacing.',
    swatch: 'linear-gradient(135deg,#fff 0 72%,#111 72%)'
  },
  editorial: {
    id: 'editorial',
    label: 'Editorial web',
    description: 'Publication-specific web styling with serif typography, paper surfaces and typographic rules.',
    swatch: 'linear-gradient(135deg,#f4eddd,#1d1a16)'
  },
  terminal: {
    id: 'terminal',
    label: 'Terminal',
    description: 'Monospaced command-line treatment with diagnostic contrast.',
    swatch: 'linear-gradient(135deg,#061009,#62ff83)'
  },
  blueprint: {
    id: 'blueprint',
    label: 'Blueprint',
    description: 'Engineering grid, measured linework and technical annotation.',
    swatch: 'linear-gradient(135deg,#0e4e8f,#9bd5ff)'
  },
  neon: {
    id: 'neon',
    label: 'Neon',
    description: 'Dark entertainment surface with luminous interaction states.',
    swatch: 'linear-gradient(135deg,#120519,#ff4de1,#38d9ff)'
  },
  luxury: {
    id: 'luxury',
    label: 'Luxury',
    description: 'Restrained black, cream, gold and high-contrast serif detail.',
    swatch: 'linear-gradient(135deg,#0c0b0a,#d9bd76)'
  },
  playful: {
    id: 'playful',
    label: 'Playful',
    description: 'Bright color, uneven geometry and cartoon-like tactile depth.',
    swatch: 'linear-gradient(135deg,#ff75c8,#ffef5c,#8be9ff)'
  },
  retro: {
    id: 'retro',
    label: 'Retro',
    description: 'Classic desktop bevels, warm plastic and pixel-era depth.',
    swatch: 'linear-gradient(135deg,#f1d45a,#766043)'
  },
  'soft-ui': {
    id: 'soft-ui',
    label: 'Soft UI',
    description: 'Low-contrast molded surfaces with paired inset/outset shadows.',
    swatch: 'linear-gradient(135deg,#f7fbff,#c6d0dc)'
  },
  'high-contrast': {
    id: 'high-contrast',
    label: 'High contrast',
    description: 'Maximum legibility, large boundaries and explicit state cues.',
    swatch: 'repeating-linear-gradient(135deg,#000 0 10px,#fff 10px 20px)'
  },
  gradient: {
    id: 'gradient',
    label: 'Gradient',
    description: 'Layered multicolor depth designed around the component structure.',
    swatch: 'linear-gradient(135deg,#7157ff,#ff4f9a,#ffb347)'
  },
  holographic: {
    id: 'holographic',
    label: 'Holographic',
    description: 'Iridescent light shifts with restrained reflective depth.',
    swatch: 'linear-gradient(115deg,#8df5ff,#ddadff,#fff7a3,#9fffd7)'
  },
  skeuomorphic: {
    id: 'skeuomorphic',
    label: 'Skeuomorphic',
    description: 'Physical material cues, bevels, highlights and tactile depth.',
    swatch: 'linear-gradient(#fff,#9aa1a8)'
  },
  organic: {
    id: 'organic',
    label: 'Organic',
    description: 'Natural color, soft irregular geometry and material warmth.',
    swatch: 'linear-gradient(135deg,#416f4d,#d8e7c8)'
  },
  cyber: {
    id: 'cyber',
    label: 'Cyber',
    description: 'Angular dark instrumentation with cyan technical accents.',
    swatch: 'linear-gradient(135deg,#061015,#00ffd5)'
  },
  pixel: {
    id: 'pixel',
    label: 'Pixel',
    description: 'Low-resolution geometry and arcade-era hard-edged depth.',
    swatch: 'linear-gradient(135deg,#20134f 0 50%,#65f56b 50%)'
  },
  bauhaus: {
    id: 'bauhaus',
    label: 'Bauhaus',
    description: 'Primary geometry, functional composition and bold flat color.',
    swatch: 'conic-gradient(#e53935 0 25%,#fbc02d 0 50%,#1e5aa8 0 75%,#111 0)'
  },
  liquid: {
    id: 'liquid',
    label: 'Liquid fill',
    description: 'Animated fluid surface that rises or shifts in response to interaction.',
    swatch: 'radial-gradient(circle at 50% 72%,#20c8ff 0 42%,#1665d8 43%)'
  },
  'light-sweep': {
    id: 'light-sweep',
    label: 'Light sweep',
    description: 'Dark or polished surface animated by a moving specular highlight.',
    swatch: 'linear-gradient(110deg,#111827 0 38%,#ffffff 48%,#111827 58%)'
  },
  magnetic: {
    id: 'magnetic',
    label: 'Magnetic',
    description: 'Pointer-responsive treatment that visually pulls the control toward interaction.',
    swatch: 'radial-gradient(circle at 68% 38%,#8be9ff 0 12%,#172235 34%)'
  },
  'depth-3d': {
    id: 'depth-3d',
    label: '3D depth',
    description: 'Pronounced physical travel represented by a thick lower edge and press displacement.',
    swatch: 'linear-gradient(180deg,#ff6578 0 68%,#8f2736 68%)'
  },
  morphing: {
    id: 'morphing',
    label: 'Morphing',
    description: 'Shape, spacing or label presentation changes smoothly between interaction states.',
    swatch: 'linear-gradient(135deg,#6d54ee 0 50%,#8be9ff 50%)'
  }
});

const SOURCE_DESIGNS = Object.freeze({
  industrial: {
    label: 'Industrial control',
    description: 'Established operator-control design with explicit actuation, status and safety cues.',
    swatch: 'linear-gradient(135deg,#f0b429 0 50%,#30343a 50%)'
  },
  controller: {
    label: 'Game controller',
    description: 'Tactile game-controller design organized around physical input groups and muscle memory.',
    swatch: 'linear-gradient(135deg,#2b3140 0 50%,#75e5ff 50%)'
  },
  transport: {
    label: 'Automotive control',
    description: 'Vehicle and cockpit control design built for rapid recognition and constrained spaces.',
    swatch: 'linear-gradient(135deg,#18222d 0 54%,#ff765d 54%)'
  },
  appliance: {
    label: 'Appliance control',
    description: 'Domestic-device control design with compact labels and durable operating states.',
    swatch: 'linear-gradient(135deg,#f2f4f5 0 55%,#7a8792 55%)'
  },
  architectural: {
    label: 'Architectural control',
    description: 'Fixed building-control design for shared public environments and installations.',
    swatch: 'linear-gradient(135deg,#ded8cc 0 55%,#48535c 55%)'
  },
  accessible: {
    label: 'Accessible control',
    description: 'Assistive-control design with generous targets and explicit state communication.',
    swatch: 'repeating-linear-gradient(135deg,#fff 0 10px,#111 10px 20px)'
  },
  tactile: {
    label: 'Tactile control',
    description: 'Physical control design that emphasizes shape, travel and actuation feedback.',
    swatch: 'linear-gradient(#f9fafb,#7d8790)'
  }
});

const EXPLICIT_SOURCE_STYLE_RULES = Object.freeze([
  [/pill outline/i, 'pill-outline'],
  [/\boutline\b/i, 'outline'],
  [/\btonal\b/i, 'tonal'],
  [/\bghost\b|text action/i, 'ghost'],
  [/liquid fill/i, 'liquid'],
  [/light sweep/i, 'light-sweep'],
  [/magnetic pointer|\bmagnetic\b/i, 'magnetic'],
  [/physical depth|\b3d depth\b/i, 'depth-3d'],
  [/morphing/i, 'morphing'],
  [/\bflat(?: design)?\b/i, 'flat'],
  [/material(?: design)?(?: 3)?|\bm3\b/i, 'material'],
  [/fluent(?: 2)?/i, 'fluent'],
  [/\bcarbon\b/i, 'carbon'],
  [/ant design/i, 'ant'],
  [/apple hig|human interface guidelines|liquid glass/i, 'apple'],
  [/adobe spectrum|\bspectrum\b/i, 'spectrum'],
  [/github primer|\bprimer\b/i, 'primer'],
  [/swiss style|international typographic/i, 'swiss'],
  [/neo[- ]?brut|brutalist/i, 'neo-brutal'],
  [/glassmorph|frosted|\bglass\b/i, 'glass'],
  [/soft[ -]?ui|neumorph/i, 'soft-ui'],
  [/claymorph|\bclay\b/i, 'clay'],
  [/\bminimal|quiet|restrained/i, 'minimal'],
  [/editorial|publication|bookish|magazine|serif/i, 'editorial'],
  [/monochrome|black and white/i, 'monochrome'],
  [/terminal|console|command line|\bcli\b/i, 'terminal'],
  [/blueprint/i, 'blueprint'],
  [/\bneon\b/i, 'neon'],
  [/luxury|premium/i, 'luxury'],
  [/playful|cartoon/i, 'playful'],
  [/retro|vintage|classic desktop/i, 'retro'],
  [/high contrast|accessibility-first/i, 'high-contrast'],
  [/gradient/i, 'gradient'],
  [/holographic|iridescent/i, 'holographic'],
  [/skeuomorph/i, 'skeuomorphic'],
  [/organic|biomorphic/i, 'organic'],
  [/cyber/i, 'cyber'],
  [/pixel/i, 'pixel'],
  [/bauhaus/i, 'bauhaus']
]);

const FAMILY_BY_LIBRARY = Object.freeze({
  buttons: 'button',
  'button-placements': 'placement',
  'controller-physical-buttons': 'physical',
  'code-blocks': 'code',
  'collapse-motion': 'disclosure',
  'embedded-content-v2': 'embed',
  headings: 'heading',
  'fonts-typography': 'typography',
  'horizontal-dividers': 'divider',
  'inline-code': 'inline-code',
  'object-links': 'link',
  'inline-links': 'link',
  popovers: 'popover',
  'embedded-content-atlas': 'embed',
  'vertical-lines': 'line'
});

const ALL_VISUAL_VARIANT_IDS = Object.freeze(
  Object.keys(DEFINITIONS).filter((id) => id !== 'original')
);

const STYLE_TAGS = new Set([
  'style', 'surface', 'expressive', 'flat', 'flat design', 'outline', 'pill outline',
  'tonal', 'ghost', 'liquid', 'liquid fill', 'light sweep', 'magnetic', '3d depth',
  'physical depth', 'morphing', 'material', 'material design',
  'fluent', 'fluent 2', 'carbon', 'ant design', 'apple hig', 'spectrum', 'primer',
  'swiss', 'swiss style', 'international typographic style', 'neo brutal',
  'neo brutalism', 'brutal', 'brutalist', 'glass', 'glassmorphism', 'frosted',
  'soft ui', 'neumorphic', 'neumorphism', 'clay', 'claymorphism', 'minimal',
  'editorial', 'editorial web', 'retro', 'vintage', 'pixel', 'cyber', 'cyberpunk',
  'neon', 'gradient', 'holographic', 'iridescent', 'skeuomorphic', 'skeuomorphism',
  'blueprint', 'monochrome', 'dark', 'light', 'colorful', 'organic', 'luxury',
  'playful', 'bauhaus', 'decorative'
]);

const AVAILABILITY_FAMILIES = new Set([
  'button',
  'placement',
  'disclosure',
  'embed',
  'link',
  'popover'
]);

const AVAILABILITY_STATE_TAG = /^(?:disabled|unavailable|not available|disabled state|unavailable state)$/i;
const AVAILABILITY_ONLY_TITLE = /\b(?:disabled|unavailable|not available)\b/i;

/** @param {string} slug @returns {ComponentFamily} */
export function componentFamilyForLibrary(slug) {
  return /** @type {ComponentFamily} */ (FAMILY_BY_LIBRARY[slug] ?? 'button');
}

/**
 * Infer a concrete name for the implementation supplied by the source material.
 * The internal `original` id only means “no atlas override”; it is never shown as
 * a design name.
 * @param {{family: ComponentFamily, title: string, sourceFile: string, tags: string[], html?: string, css?: string}} specimen
 */
export function sourceDesignForSpecimen(specimen) {
  const signal = `${specimen.title} ${specimen.tags.join(' ')} ${specimen.html ?? ''} ${specimen.css ?? ''}`;

  for (const [pattern, id] of EXPLICIT_SOURCE_STYLE_RULES) {
    if (pattern.test(signal)) return sourceDesignDefinition(id);
  }

  const normalized = signal.toLowerCase();
  if (specimen.family === 'physical') {
    if (/gamepad|controller|face button|d-pad|direction pad|trigger|bumper|paddle|arcade|keyboard|mouse/.test(normalized)) return sourceDesignDefinition('controller');
    if (/emergency|industrial|selector|key switch|pendant|mushroom|guarded|start.stop|foot pedal/.test(normalized)) return sourceDesignDefinition('industrial');
    if (/vehicle|automotive|window|steering|climate|gear|seat|aircraft|marine/.test(normalized)) return sourceDesignDefinition('transport');
    if (/microwave|washing|oven|coffee|thermostat|appliance/.test(normalized)) return sourceDesignDefinition('appliance');
    if (/elevator|doorbell|intercom|access control|wall control/.test(normalized)) return sourceDesignDefinition('architectural');
    if (/nurse|medical|assistive|adaptive|braille|large switch/.test(normalized)) return sourceDesignDefinition('accessible');
    return sourceDesignDefinition('tactile');
  }

  const css = String(specimen.css ?? '').toLowerCase();
  if (/backdrop-filter\s*:|background\s*:[^;]*(?:rgba|hsla)\([^)]*,\s*0?\.[0-9]/.test(css)) return sourceDesignDefinition('glass');
  if (/box-shadow\s*:[^;]*-\d+px/.test(css) && /box-shadow\s*:[^;]*\d+px\s+\d+px/.test(css)) return sourceDesignDefinition('soft-ui');
  if (/box-shadow\s*:[^;]*(?:\d+px\s+){2}0(?:px)?/.test(css) && /border(?:-width)?\s*:\s*[234]px/.test(css)) return sourceDesignDefinition('neo-brutal');
  if (/box-shadow\s*:[^;]*inset/.test(css) && /linear-gradient/.test(css)) return sourceDesignDefinition('skeuomorphic');
  if (/font-family\s*:[^;]*(?:mono|consolas|courier)/.test(css) && /background(?:-color)?\s*:[^;]*(?:#0|#1|rgb\(\s*[0-3]?\d\s*,\s*[0-3]?\d\s*,\s*[0-3]?\d)/.test(css)) return sourceDesignDefinition('terminal');
  if (/font-family\s*:[^;]*(?:georgia|times|serif)/.test(css)) return sourceDesignDefinition('editorial');
  if (/(?:linear|radial|conic)-gradient/.test(css) && (css.match(/#[0-9a-f]{3,8}/g)?.length ?? 0) >= 3) return sourceDesignDefinition('gradient');
  if (/filter\s*:[^;]*(?:drop-shadow|saturate)|text-shadow\s*:[^;]*0\s+0/.test(css)) return sourceDesignDefinition('neon');
  if (/border-radius\s*:\s*(?:999|9999)px/.test(css) && /box-shadow\s*:[^;]*(?:0\s+1px|0\s+2px)/.test(css)) return sourceDesignDefinition('material');
  if (/font-family\s*:[^;]*(?:helvetica|arial|inter|sans-serif)/.test(css) && /(?:display\s*:\s*grid|text-transform\s*:\s*uppercase)/.test(css)) return sourceDesignDefinition('swiss');
  if (/box-shadow\s*:\s*none/.test(css) || (!/box-shadow\s*:/.test(css) && /border\s*:\s*1px/.test(css))) return sourceDesignDefinition('flat');

  if (specimen.family === 'heading' && /article|publication|magazine|story|prose/.test(normalized)) return sourceDesignDefinition('editorial');
  if ((specimen.family === 'heading' || specimen.family === 'divider' || specimen.family === 'line') && /grid|typography|section|title/.test(normalized)) return sourceDesignDefinition('swiss');
  return sourceDesignDefinition('flat');
}

/**
 * Return the complete registered visual-system and treatment catalog.
 * The source implementation remains first under its inferred concrete design name.
 * @param {{family: ComponentFamily, title: string, sourceFile: string, tags: string[], html?: string, css?: string}} specimen
 * @returns {ComponentVariantOption[]}
 */
export function variantsForSpecimen(specimen) {
  const { family } = specimen;
  const sourceDesign = sourceDesignForSpecimen(specimen);
  const sourceVariant = {
    id: 'original',
    label: sourceDesign.label,
    description: sourceDesign.description,
    swatch: sourceDesign.swatch,
    css: '',
    docId: sourceDesign.docId
  };

  if (family === 'typography') return [sourceVariant];

  const uniqueIds = ALL_VISUAL_VARIANT_IDS
    .filter((id) => id !== sourceDesign.variantId);
  return [
    sourceVariant,
    ...uniqueIds.map((id) => variantOption(/** @type {ComponentVariantId} */ (id), family))
  ];
}

export function componentShapeForSpecimen(specimen) {
  const signal = `${specimen.title} ${(specimen.tags ?? []).join(' ')} ${specimen.html ?? ''}`.toLowerCase();
  if (/\b(?:pill|capsule|chip|tag|segmented|rounded full)\b|border-radius\s*:\s*(?:999|9999)px/.test(signal)) return 'pill';
  if (/\b(?:circle|circular|round icon|floating action|fab)\b/.test(signal)) return 'circle';
  if (/\b(?:square|keycap|tile|grid key)\b/.test(signal)) return 'square';
  return 'free';
}

function sourceDesignDefinition(id) {
  const named = SOURCE_DESIGNS[id];
  if (named) {
    return {
      ...named,
      variantId: DEFINITIONS[id]?.id ?? null,
      docId: id
    };
  }
  const variant = DEFINITIONS[id] ?? DEFINITIONS.original;
  return {
    label: variant.label,
    description: variant.description,
    swatch: variant.swatch,
    variantId: variant.id === 'original' ? null : variant.id,
    docId: variant.id === 'original' ? 'flat' : variant.id
  };
}

/**
 * @param {ComponentVariantId} id
 * @param {ComponentFamily} family
 * @returns {ComponentVariantOption}
 */
export function variantOption(id, family) {
  const definition = DEFINITIONS[id] ?? DEFINITIONS.original;
  return {
    ...definition,
    css: variantCssFor(family, /** @type {ComponentVariantId} */ (definition.id)),
    docId: definition.id === 'original' ? 'flat' : definition.id
  };
}

/**
 * Small copyable excerpt matching the family-specific implementation.
 * @param {ComponentFamily} family
 * @param {ComponentVariantId} id
 */
export function variantCssFor(family, id) {
  if (id === 'original') return '';
  const root = `html[data-atlas-family="${family}"][data-atlas-variant="${id}"]`;
  const targets = {
    button: '[data-atlas-preview] :is(button,[role="button"],[role="tab"])',
    placement: '[data-atlas-preview] :is(button,[role="button"],[role="tab"])',
    code: '[data-atlas-preview] :is(pre,.code-card,.code-block,code)',
    disclosure: '[data-atlas-preview] :is(details,summary,[aria-expanded],[aria-controls])',
    embed: '[data-atlas-preview] :is(.embed,.embed-shell,figure,iframe,.player)',
    heading: '[data-atlas-preview] :is(h1,h2,h3,h4,.heading)',
    typography: '[data-atlas-preview] :is(h1,h2,h3,h4,h5,h6,p,span,label,button,input,textarea,select,code,kbd,.type-sample,.icon-glyph)',
    divider: '[data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"])',
    'inline-code': '[data-atlas-preview] :is(code,kbd,samp,var)',
    link: '[data-atlas-preview] a',
    popover: '[data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog)',
    line: '[data-atlas-preview] :is(.line,.vline,[class*="line"])',
    physical: '[data-atlas-preview] button'
  };

  return `${root} ${targets[family] ?? targets.button} {\n  /* ${DEFINITIONS[id].label}: component-specific atlas variant */\n  /* See component-variant-styles.js for the complete implementation. */\n}`;
}

/**
 * Availability is a reversible component state, not a visual variant.
 * @param {{family: ComponentFamily, title: string, tags?: string[]}} specimen
 */
export function supportsAvailability(specimen) {
  return AVAILABILITY_FAMILIES.has(specimen.family) && !/\b(?:static|decorative)\b/i.test(specimen.title);
}

/** @param {string} title */
export function isAvailabilityOnlySpecimen(title) {
  return AVAILABILITY_ONLY_TITLE.test(String(title));
}

/** @param {string} value */
export function isAvailabilityStateTag(value) {
  return AVAILABILITY_STATE_TAG.test(
    String(value).trim().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ')
  );
}

/** @param {string} value */
export function isDesignStyleTag(value) {
  return STYLE_TAGS.has(
    String(value).trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ')
  );
}

export const componentVariantDefinitions = DEFINITIONS;
