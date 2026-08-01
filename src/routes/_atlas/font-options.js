/** @typedef {'variant'|'system-sans'|'neo-grotesk'|'humanist'|'geometric'|'rounded'|'condensed'|'accessible-sans'|'text-sans'|'technical-sans'|'display-sans'|'editorial-serif'|'transitional-serif'|'didone-display'|'slab-serif'|'monospace'|'coding-mono'|'terminal-mono'|'data-numeric'|'multilingual-sans'|'cjk-sans'|'arabic-sans'|'math'|'symbols'|'emoji'|'material-symbols'|'fluent-icons'|'apple-symbols'|'font-awesome'|'bootstrap-icons'|'remix-icons'|'phosphor-icons'|'tabler-icons'} ComponentFontId */
/** @typedef {Exclude<ComponentFontId, 'variant'|'math'|'symbols'|'emoji'|'material-symbols'|'fluent-icons'|'apple-symbols'|'font-awesome'|'bootstrap-icons'|'remix-icons'|'phosphor-icons'|'tabler-icons'>} SiteFontId */
/** @typedef {'variant'|'text'|'code'|'data'|'multilingual'|'math'|'symbol'|'emoji'} FontKind */
/** @typedef {'preview'|'glyphs'|'math'|'emoji'} FontWorkbenchTarget */
/** @typedef {{label:string,family:string,usesInput?:boolean}} FontUsageRole */
/** @typedef {{defaultFont:string,target:FontWorkbenchTarget,targetLabel:string,usage:string,selector:string,roles:FontUsageRole[]}} FontWorkbench */

export const SITE_FONT_STORAGE_KEY = 'source-atlas-site-font';

export const fontOptions = Object.freeze([
  { id:'variant', label:'Variant typography', shortLabel:'Variant', description:'Use the typography defined by the selected visual design.', stack:'inherit', sample:'Aa', kind:'variant', site:false, selector:'[data-atlas-preview]' },
  { id:'system-sans', label:'System sans', shortLabel:'System', description:'Native operating-system interface typography with broad platform coverage.', stack:'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', sample:'Aa', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'neo-grotesk', label:'Neo-grotesk sans', shortLabel:'Grotesk', description:'Neutral Helvetica-like typography for product interfaces and documentation.', stack:'Inter, "Helvetica Neue", Helvetica, Arial, ui-sans-serif, sans-serif', sample:'Ag', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'humanist', label:'Humanist sans', shortLabel:'Humanist', description:'Open apertures and differentiated forms for readable labels and guidance.', stack:'"Segoe UI", Frutiger, "Myriad Pro", Calibri, Candara, ui-sans-serif, sans-serif', sample:'Human', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'geometric', label:'Geometric sans', shortLabel:'Geometric', description:'Circular constructed forms for modern products and display-scale controls.', stack:'Avenir, Futura, "Century Gothic", Montserrat, ui-sans-serif, sans-serif', sample:'Geo', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'rounded', label:'Rounded sans', shortLabel:'Rounded', description:'Soft terminals for friendly, educational, and approachable interfaces.', stack:'ui-rounded, "SF Pro Rounded", "Arial Rounded MT Bold", Nunito, system-ui, sans-serif', sample:'Round', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'condensed', label:'Condensed sans', shortLabel:'Condensed', description:'Narrow letterforms for dashboards, transport labels, and dense navigation.', stack:'"Arial Narrow", "Roboto Condensed", "Helvetica Neue Condensed", Impact, sans-serif-condensed, sans-serif', sample:'NARROW', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'accessible-sans', label:'Accessible sans', shortLabel:'Accessible', description:'Highly differentiated characters for low-vision reading and ambiguous-glyph resistance.', stack:'"Atkinson Hyperlegible", Verdana, "DejaVu Sans", Arial, sans-serif', sample:'Il1 O0', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'text-sans', label:'Text sans', shortLabel:'Text sans', description:'Quiet sans-serif forms intended for long articles, help text, and documentation.', stack:'"Source Sans 3", "Noto Sans", "Liberation Sans", Arial, sans-serif', sample:'Reading', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'technical-sans', label:'Technical sans', shortLabel:'Technical', description:'Engineered proportions for industrial interfaces, specifications, and instrumentation.', stack:'"IBM Plex Sans", Bahnschrift, "DIN 2014", "Arial Narrow", Arial, sans-serif', sample:'DIN 42', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'display-sans', label:'Display sans', shortLabel:'Display', description:'Heavy high-impact forms for hero headings, posters, campaigns, and expressive labels.', stack:'"Arial Black", "Avenir Next Heavy", Futura, Impact, system-ui, sans-serif', sample:'DISPLAY', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'editorial-serif', label:'Old-style editorial serif', shortLabel:'Old style', description:'Warm text rhythm for articles, essays, books, and authoritative reading surfaces.', stack:'Charter, "Bitstream Charter", "Iowan Old Style", Georgia, Cambria, ui-serif, serif', sample:'Editorial', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'transitional-serif', label:'Transitional serif', shortLabel:'Transitional', description:'Sharper contrast for formal documentation, reports, and publication interfaces.', stack:'"Source Serif 4", Baskerville, "Libre Baskerville", "Times New Roman", serif', sample:'Report', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'didone-display', label:'Didone display serif', shortLabel:'Didone', description:'High-contrast display typography for luxury, fashion, culture, and editorial openings.', stack:'Didot, "Bodoni MT", "Bodoni 72", "Times New Roman", serif', sample:'VOGUE', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'slab-serif', label:'Slab serif', shortLabel:'Slab', description:'Rectangular serifs for technical, industrial, poster, and emphatic interfaces.', stack:'Rockwell, "Roboto Slab", "Courier Prime", "DejaVu Serif", serif', sample:'SLAB', kind:'text', site:true, selector:'[data-atlas-preview]' },
  { id:'monospace', label:'UI monospace', shortLabel:'Mono', description:'General fixed-width typography for identifiers, measurements, and compact technical UI.', stack:'ui-monospace, "SFMono-Regular", "Cascadia Mono", Consolas, "Liberation Mono", monospace', sample:'0xAF', kind:'code', site:true, selector:'[data-atlas-preview]' },
  { id:'coding-mono', label:'Coding monospace', shortLabel:'Coding', description:'Code-oriented forms with distinct punctuation, tall x-height, and optional ligatures.', stack:'"JetBrains Mono", "Cascadia Code", "Fira Code", "Source Code Pro", Consolas, monospace', sample:'!= =>', kind:'code', site:true, selector:'[data-atlas-preview]' },
  { id:'terminal-mono', label:'Terminal monospace', shortLabel:'Terminal', description:'Conservative fixed-width forms for terminals, logs, shell output, and remote consoles.', stack:'"Cascadia Mono", "DejaVu Sans Mono", "Liberation Mono", Menlo, Consolas, monospace', sample:'$ ls -la', kind:'code', site:true, selector:'[data-atlas-preview]' },
  { id:'data-numeric', label:'Data and numerals', shortLabel:'Data', description:'Stable metrics and tabular numerals for tables, finance, monitoring, and dashboards.', stack:'"IBM Plex Sans", "Roboto Flex", "Segoe UI", Arial, system-ui, sans-serif', sample:'98.42%', kind:'data', site:true, selector:'[data-atlas-preview]' },
  { id:'multilingual-sans', label:'Multilingual sans', shortLabel:'Global', description:'Broad Latin, Cyrillic, Greek, and fallback coverage for multilingual products.', stack:'"Noto Sans", "IBM Plex Sans", Arial, "DejaVu Sans", sans-serif', sample:'Aa Яя Ω', kind:'multilingual', site:true, selector:'[data-atlas-preview]' },
  { id:'cjk-sans', label:'CJK sans fallback', shortLabel:'CJK', description:'Script-aware fallback chain for Chinese, Japanese, and Korean interface content.', stack:'"Noto Sans CJK SC", "Noto Sans CJK JP", "Noto Sans CJK KR", "Microsoft YaHei", "Yu Gothic", "Hiragino Sans", sans-serif', sample:'漢字 한글', kind:'multilingual', site:false, selector:'[data-atlas-preview]' },
  { id:'arabic-sans', label:'Arabic sans fallback', shortLabel:'Arabic', description:'Arabic-capable fallback chain with Latin companions for bilingual interfaces.', stack:'"Noto Sans Arabic", "IBM Plex Sans Arabic", Tahoma, Arial, sans-serif', sample:'العربية', kind:'multilingual', site:false, selector:'[data-atlas-preview]' },
  { id:'math', label:'Mathematics', shortLabel:'Math', description:'Math-oriented glyph construction for operators, nested expressions, and scientific notation.', stack:'"STIX Two Math", "Cambria Math", "Latin Modern Math", math, serif', sample:'∫ ℝ ∑', kind:'math', site:false, selector:'[data-atlas-preview] :is(math,.math-sample,.formula)' },
  { id:'symbols', label:'Unicode symbols', shortLabel:'Symbols', description:'Broad symbol fallback for arrows, controls, geometric marks, and technical glyphs.', stack:'"Noto Sans Symbols 2", "Segoe UI Symbol", "Apple Symbols", "DejaVu Sans", sans-serif', sample:'⚙ ↗ ⌘', kind:'symbol', site:false, selector:'[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])' },
  { id:'emoji', label:'Color emoji', shortLabel:'Emoji', description:'Platform color-emoji fallback for expressive status, reactions, and communication.', stack:'"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji', sample:'🚀 ✅', kind:'emoji', site:false, selector:'[data-atlas-preview] :is(.emoji-glyph,.icon-glyph,[data-emoji])' },
  { id:'material-symbols', label:'Material Symbols', shortLabel:'Material icons', description:'Variable icon-font family with fill, weight, grade, and optical-size axes.', stack:'"Material Symbols Rounded"', sample:'□ □', kind:'symbol', site:false, selector:'[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])' },
  { id:'fluent-icons', label:'Segoe Fluent Icons', shortLabel:'Fluent icons', description:'Windows symbol font for Fluent interface iconography and platform controls.', stack:'"Segoe Fluent Icons", "Segoe MDL2 Assets", "Segoe UI Symbol", sans-serif', sample:'⌂ ⚙', kind:'symbol', site:false, selector:'[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])' },
  { id:'apple-symbols', label:'Apple Symbols', shortLabel:'Apple symbols', description:'Apple-platform symbol fallback aligned with San Francisco and SF Symbols workflows.', stack:'"Apple Symbols", "SF Pro", -apple-system, "Noto Sans Symbols 2", sans-serif', sample:'⌘ ⌥', kind:'symbol', site:false, selector:'[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])' },
  { id:'font-awesome', label:'Font Awesome webfont', shortLabel:'Font Awesome', description:'Webfont-oriented icon family using private-use glyph mappings and CSS classes.', stack:'"Font Awesome 7 Free", "Font Awesome 6 Free"', sample:'□ □', kind:'symbol', site:false, selector:'[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])' },
  { id:'bootstrap-icons', label:'Bootstrap Icons font', shortLabel:'Bootstrap', description:'Bootstrap icon-font family for class-based web controls and semantic actions.', stack:'"bootstrap-icons"', sample:'□ □', kind:'symbol', site:false, selector:'[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])' },
  { id:'remix-icons', label:'Remix Icon font', shortLabel:'Remix', description:'Neutral outlined and filled system icon font designed around a consistent 24-pixel grid.', stack:'"remixicon"', sample:'□ □', kind:'symbol', site:false, selector:'[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])' },
  { id:'phosphor-icons', label:'Phosphor Icons font', shortLabel:'Phosphor', description:'Flexible interface icon font with multiple coordinated weights and semantic symbols.', stack:'"Phosphor"', sample:'□ □', kind:'symbol', site:false, selector:'[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])' },
  { id:'tabler-icons', label:'Tabler Icons webfont', shortLabel:'Tabler', description:'Consistent outline icon webfont designed on a 24-pixel grid with a two-pixel stroke.', stack:'"tabler-icons"', sample:'□ □', kind:'symbol', site:false, selector:'[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])' }
]);

export const siteFontOptions = Object.freeze(fontOptions.filter((option) => option.site));

/** @param {unknown} value @returns {SiteFontId} */
export function resolveSiteFont(value) {
  return /** @type {SiteFontId} */ (siteFontOptions.some((option) => option.id === value) ? value : 'system-sans');
}

/** @param {unknown} value @returns {ComponentFontId} */
export function resolveComponentFont(value) {
  return /** @type {ComponentFontId} */ (fontOptions.some((option) => option.id === value) ? value : 'variant');
}

/** @param {ComponentFontId|SiteFontId} id */
export function fontOption(id) {
  return fontOptions.find((option) => option.id === id) ?? fontOptions[0];
}

/**
 * Keep icon, emoji, math, and script-specific fonts on specimens that can represent them safely.
 * @param {{family?:string,title?:string,tags?:string[]}} specimen
 */
export function fontOptionsForSpecimen(specimen) {
  const signal = `${specimen.family ?? ''} ${specimen.title ?? ''} ${(specimen.tags ?? []).join(' ')}`.toLowerCase();
  if (/semantic action icon font matrix/.test(signal)) {
    const iconIds = new Set(['material-symbols', 'font-awesome', 'bootstrap-icons', 'remix-icons', 'phosphor-icons', 'tabler-icons']);
    return fontOptions.filter((option) => iconIds.has(option.id));
  }
  const includeSymbols = /icon|symbol|theme|status|navigation|media|file/.test(signal);
  const includeEmoji = /emoji|reaction|status|communication/.test(signal);
  const includeMath = /math|formula|scientific|equation|operator/.test(signal);
  const includeCjk = /multilingual|cjk|chinese|japanese|korean|script/.test(signal);
  const includeArabic = /multilingual|arabic|script/.test(signal);

  return fontOptions.filter((option) => {
    if (option.kind === 'symbol') return includeSymbols;
    if (option.kind === 'emoji') return includeEmoji;
    if (option.kind === 'math') return includeMath;
    if (option.id === 'cjk-sans') return includeCjk;
    if (option.id === 'arabic-sans') return includeArabic;
    return true;
  });
}

const GENERIC_FONT_FAMILIES = new Set([
  'serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui',
  'ui-serif', 'ui-sans-serif', 'ui-monospace', 'ui-rounded', 'math', 'emoji',
  'fangsong', 'sans-serif-condensed'
]);

/**
 * The typography workbench intentionally accepts one family, not a scrollable preset list.
 * Comma-separated input is reduced to the first family and unsafe CSS delimiters are removed.
 * @param {unknown} value
 * @param {string} fallback
 */
export function normalizeFontFamilyName(value, fallback = 'system-ui') {
  const firstFamily = String(value ?? '')
    .split(',')[0]
    .replace(/[{};\n\r\\]/g, ' ')
    .replace(/^['"]|['"]$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 96);
  return firstFamily || fallback;
}

/** @param {unknown} value @param {string} fallback */
export function cssFontFamilyValue(value, fallback = 'system-ui') {
  const family = normalizeFontFamilyName(value, fallback);
  return GENERIC_FONT_FAMILIES.has(family.toLowerCase())
    ? family
    : `"${family.replace(/"/g, '')}"`;
}

/**
 * Describe how one editable family is used by a typography specimen.
 * @param {{family?:string,title?:string,tags?:string[]}} specimen
 * @returns {FontWorkbench}
 */
export function fontWorkbenchForSpecimen(specimen) {
  const signal = `${specimen.family ?? ''} ${specimen.title ?? ''} ${(specimen.tags ?? []).join(' ')}`.toLowerCase();
  const role = (label, family, usesInput = false) => ({ label, family, usesInput });

  if (/semantic action icon font matrix/.test(signal)) {
    return {
      defaultFont: 'Material Symbols Rounded',
      target: 'glyphs',
      targetLabel: 'Semantic icon glyphs',
      usage: 'Compare one icon font across navigation, action, state, media, and object semantics. Text labels retain the interface font.',
      selector: '[data-atlas-preview] :is(.semantic-icon-glyph,.icon-glyph,.theme-icon,.symbol-glyph,[data-icon])',
      roles: [
        role('Action icons', 'Selected icon font', true),
        role('Accessible labels', 'system-ui'),
        role('Search and filters', 'system-ui'),
        role('Status metadata', 'ui-monospace')
      ]
    };
  }

  if (/icon|symbol|theme/.test(signal)) {
    let defaultFont = 'Noto Sans Symbols 2';
    if (/material symbols sharp/.test(signal)) defaultFont = 'Material Symbols Sharp';
    else if (/material symbols/.test(signal)) defaultFont = 'Material Symbols Rounded';
    else if (/fluent/.test(signal)) defaultFont = 'Segoe Fluent Icons';
    else if (/apple|sf symbols/.test(signal)) defaultFont = 'Apple Symbols';
    else if (/font awesome/.test(signal)) defaultFont = 'Font Awesome 7 Free';
    else if (/bootstrap/.test(signal)) defaultFont = 'bootstrap-icons';

    return {
      defaultFont,
      target: 'glyphs',
      targetLabel: 'Icon and symbol glyphs',
      usage: 'Apply the entered family only to icon glyphs. Labels and supporting prose remain readable in the interface font.',
      selector: '[data-atlas-preview] :is(.icon-glyph,.theme-icon,.symbol-glyph,.semantic-icon-glyph,[data-icon])',
      roles: [
        role('Icons', 'Selected icon font', true),
        role('Labels', 'system-ui'),
        role('Tooltips', 'system-ui'),
        role('Codepoints', 'ui-monospace')
      ]
    };
  }

  if (/emoji/.test(signal)) {
    return {
      defaultFont: 'Noto Color Emoji',
      target: 'emoji',
      targetLabel: 'Emoji glyphs',
      usage: 'Use one color-emoji family for expressive glyphs while preserving ordinary text typography.',
      selector: '[data-atlas-preview] :is(.emoji-glyph,[data-emoji])',
      roles: [role('Emoji', 'Selected emoji font', true), role('Labels', 'system-ui'), role('Body text', 'system-ui')]
    };
  }

  if (/math|formula|scientific|equation/.test(signal)) {
    return {
      defaultFont: 'STIX Two Math',
      target: 'math',
      targetLabel: 'Mathematical expressions',
      usage: 'Apply the family to formulas and technical symbols without replacing surrounding interface copy.',
      selector: '[data-atlas-preview] :is(math,.math-sample,.formula)',
      roles: [role('Formula', 'Selected math font', true), role('Explanation', 'system-ui'), role('Code', 'ui-monospace')]
    };
  }

  let defaultFont = 'Inter';
  if (/\b(?:code|coding)\b/.test(signal)) defaultFont = 'JetBrains Mono';
  else if (/\b(?:terminal|logs?)\b/.test(signal)) defaultFont = 'Cascadia Mono';
  else if (/\b(?:data|numeric|table|dashboard|metric|metrics)\b/.test(signal)) defaultFont = 'IBM Plex Sans';
  else if (/cjk|chinese|japanese|korean/.test(signal)) defaultFont = 'Noto Sans CJK SC';
  else if (/arabic|rtl/.test(signal)) defaultFont = 'Noto Sans Arabic';
  else if (/serif|article|editorial|prose|reading|report/.test(signal)) defaultFont = 'Charter';
  else if (/accessible|low vision/.test(signal)) defaultFont = 'Atkinson Hyperlegible';
  else if (/technical|industrial/.test(signal)) defaultFont = 'IBM Plex Sans';
  else if (/display|marketing|hero|brand/.test(signal)) defaultFont = 'Avenir';
  else if (/rounded|friendly/.test(signal)) defaultFont = 'SF Pro Rounded';
  else if (/condensed|dense/.test(signal)) defaultFont = 'Roboto Condensed';

  const roles = /pairing/.test(signal)
    ? [
        role('Primary display/body', 'Selected font', true),
        role('Interface labels', 'system-ui'),
        role('Code and IDs', 'ui-monospace'),
        role('Icons', 'Noto Sans Symbols 2')
      ]
    : /\b(?:article|prose|reading|editorial)\b/.test(signal)
      ? [
          role('Reading text', 'Selected font', true),
          role('Navigation and metadata', 'system-ui'),
          role('Inline code', 'ui-monospace'),
          role('Editorial symbols', 'Noto Sans Symbols 2')
        ]
    : /\b(?:component|button|form|navigation|tab|tabs|chip|chips|status)\b/.test(signal)
      ? [
          role('Component text', 'Selected font', true),
          role('Supporting text', 'system-ui'),
          role('Numerals', 'tabular-nums'),
          role('Icons', 'Noto Sans Symbols 2')
        ]
      : /\b(?:data|numeric|table|dashboard|metric|metrics)\b/.test(signal)
        ? [
            role('Metrics and table values', 'Selected font', true),
            role('Column labels', 'system-ui'),
            role('Identifiers', 'ui-monospace'),
            role('Status icons', 'Noto Sans Symbols 2')
          ]
        : [
            role('Primary specimen text', 'Selected font', true),
            role('Interface controls', 'system-ui'),
            role('Code and metadata', 'ui-monospace'),
            role('Symbols', 'Noto Sans Symbols 2')
          ];

  return {
    defaultFont,
    target: 'preview',
    targetLabel: 'Complete specimen preview',
    usage: 'Apply one family to the demonstrated typography role while the role map shows suitable companions for the rest of an interface.',
    selector: '[data-atlas-preview]',
    roles
  };
}

/** @param {Document} document @param {SiteFontId} fontId */
export function applySiteFont(document, fontId) {
  const resolved = resolveSiteFont(fontId);
  const option = fontOption(resolved);
  document.documentElement.dataset.siteFont = resolved;
  document.documentElement.style.setProperty('--site-font-family', option.stack);
}

const textRules = fontOptions
  .filter((option) => !['variant','symbol','emoji','math'].includes(option.kind))
  .map((option) => `html[data-atlas-font="${option.id}"] { --atlas-font-family: ${option.stack}; }`)
  .join('\n');

const specialRules = fontOptions
  .filter((option) => ['symbol','emoji','math'].includes(option.kind))
  .map((option) => `html[data-atlas-font="${option.id}"] { --atlas-font-family: ${option.stack}; }\nhtml[data-atlas-font="${option.id}"] ${option.selector} { font-family: var(--atlas-font-family) !important; }`)
  .join('\n');

export const COMPONENT_FONT_STYLE = `
html[data-atlas-font]:not([data-atlas-font="variant"]):not([data-atlas-font="math"]):not([data-atlas-font="symbols"]):not([data-atlas-font="emoji"]):not([data-atlas-font="material-symbols"]):not([data-atlas-font="fluent-icons"]):not([data-atlas-font="apple-symbols"]):not([data-atlas-font="font-awesome"]):not([data-atlas-font="bootstrap-icons"]):not([data-atlas-font="remix-icons"]):not([data-atlas-font="phosphor-icons"]):not([data-atlas-font="tabler-icons"]) body,
html[data-atlas-font]:not([data-atlas-font="variant"]):not([data-atlas-font="math"]):not([data-atlas-font="symbols"]):not([data-atlas-font="emoji"]):not([data-atlas-font="material-symbols"]):not([data-atlas-font="fluent-icons"]):not([data-atlas-font="apple-symbols"]):not([data-atlas-font="font-awesome"]):not([data-atlas-font="bootstrap-icons"]):not([data-atlas-font="remix-icons"]):not([data-atlas-font="phosphor-icons"]):not([data-atlas-font="tabler-icons"]) body * {
  font-family: var(--atlas-font-family) !important;
}

${textRules}
${specialRules}

html[data-atlas-font="condensed"] body { font-stretch: condensed; }
html[data-atlas-font="monospace"] body,
html[data-atlas-font="coding-mono"] body { font-variant-ligatures: contextual; }
html[data-atlas-font="data-numeric"] body { font-variant-numeric: tabular-nums lining-nums; }

html[data-atlas-custom-font="true"][data-atlas-font-target="preview"] body,
html[data-atlas-custom-font="true"][data-atlas-font-target="preview"] body * {
  font-family: var(--atlas-custom-font-family) !important;
}

html[data-atlas-custom-font="true"][data-atlas-font-target="glyphs"] body :is(.icon-glyph,.theme-icon,.symbol-glyph,.semantic-icon-glyph,[data-icon]),
html[data-atlas-custom-font="true"][data-atlas-font-target="math"] body :is(math,.math-sample,.formula),
html[data-atlas-custom-font="true"][data-atlas-font-target="emoji"] body :is(.emoji-glyph,[data-emoji]) {
  font-family: var(--atlas-custom-font-family) !important;
}
`;
