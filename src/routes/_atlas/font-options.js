/** @typedef {'variant'|'system-sans'|'neo-grotesk'|'humanist'|'geometric'|'rounded'|'condensed'|'accessible-sans'|'text-sans'|'technical-sans'|'display-sans'|'editorial-serif'|'transitional-serif'|'didone-display'|'slab-serif'|'monospace'|'coding-mono'|'terminal-mono'|'data-numeric'|'multilingual-sans'|'cjk-sans'|'arabic-sans'|'math'|'symbols'|'emoji'|'material-symbols'|'fluent-icons'|'apple-symbols'|'font-awesome'|'bootstrap-icons'|'remix-icons'|'phosphor-icons'|'tabler-icons'} ComponentFontId */
/** @typedef {Exclude<ComponentFontId, 'variant'|'math'|'symbols'|'emoji'|'material-symbols'|'fluent-icons'|'apple-symbols'|'font-awesome'|'bootstrap-icons'|'remix-icons'|'phosphor-icons'|'tabler-icons'>} SiteFontId */
/** @typedef {'variant'|'text'|'code'|'data'|'multilingual'|'math'|'symbol'|'emoji'} FontKind */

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
`;
