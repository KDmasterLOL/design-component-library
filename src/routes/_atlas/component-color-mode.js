/** @typedef {'light'|'dark'} ComponentColorMode */

export const COMPONENT_COLOR_MODE_STYLE = `
html[data-atlas-color-mode="dark"] {
  color-scheme: dark;
  --atlas-dark-bg: #0b1220;
  --atlas-dark-panel: #111a2a;
  --atlas-dark-panel-2: #172235;
  --atlas-dark-text: #edf4ff;
  --atlas-dark-muted: #a8b5c7;
  --atlas-dark-border: #72819a;
}

html[data-atlas-color-mode="dark"] body.atlas-preview-body {
  background: var(--atlas-dark-bg) !important;
  color: var(--atlas-dark-text) !important;
}

html[data-atlas-color-mode="dark"] [data-atlas-preview] {
  color: var(--atlas-dark-text) !important;
}

html[data-atlas-color-mode="dark"] [data-atlas-preview] :is(p,small,label,legend,figcaption,.meta,.description,.subtitle,.caption) {
  color: var(--atlas-dark-muted) !important;
}

html[data-atlas-color-mode="dark"] [data-atlas-preview] :is(input,select,textarea) {
  background: #101a2a !important;
  color: var(--atlas-dark-text) !important;
  border-color: var(--atlas-dark-border) !important;
  caret-color: #8be9ff !important;
}

html[data-atlas-color-mode="dark"] [data-atlas-preview] :is(input,textarea)::placeholder {
  color: #7f8da2 !important;
}

/* Buttons and action placements */
html[data-atlas-family="button"][data-atlas-color-mode="dark"] [data-atlas-preview],
html[data-atlas-family="placement"][data-atlas-color-mode="dark"] [data-atlas-preview] {
  background-color: var(--atlas-dark-panel) !important;
  color: var(--atlas-dark-text) !important;
  border-color: var(--atlas-dark-border) !important;
}

html[data-atlas-family="button"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),
html[data-atlas-family="placement"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]) {
  background-color: #243149 !important;
  color: var(--atlas-dark-text) !important;
  border-color: #8291aa !important;
  text-shadow: none !important;
}

html[data-atlas-family="button"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):hover,
html[data-atlas-family="placement"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):hover {
  background-color: #30415f !important;
}

html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="neo-brutal"] [data-atlas-preview] {
  background: #25336e !important;
  border-color: #f8fbff !important;
  box-shadow: 8px 8px 0 #f8fbff !important;
}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="neo-brutal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]) {
  color: #07111f !important;
  border-color: #f8fbff !important;
  box-shadow: 5px 5px 0 #f8fbff !important;
}

html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="material"] [data-atlas-preview],
html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="material"] [data-atlas-preview] {
  background: #1d1b20 !important;
  color: #e6e1e5 !important;
  border-color: #49454f !important;
}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="material"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),
html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="material"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]) {
  background: #d0bcff !important;
  color: #381e72 !important;
  border-color: transparent !important;
}

html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="minimal"] [data-atlas-preview],
html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="minimal"] [data-atlas-preview] {
  background: #0c0d10 !important;
  border-color: #4e5560 !important;
}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="minimal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]),
html[data-atlas-family="placement"][data-atlas-color-mode="dark"][data-atlas-variant="minimal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]) {
  background: transparent !important;
  color: #f6f7f9 !important;
  border-color: #f6f7f9 !important;
}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="minimal"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]):first-of-type {
  background: #f6f7f9 !important;
  color: #0c0d10 !important;
}

html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="soft-ui"] [data-atlas-preview] {
  background: #222d3a !important;
  box-shadow: 13px 13px 26px #111821,-13px -13px 26px #344355 !important;
}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="soft-ui"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]) {
  background: #222d3a !important;
  color: #c8bfff !important;
  box-shadow: 8px 8px 16px #111821,-8px -8px 16px #344355 !important;
}

html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="skeuomorphic"] [data-atlas-preview] {
  background: linear-gradient(#3a424a,#1f252b) !important;
  border-color: #77818a !important;
}
html[data-atlas-family="button"][data-atlas-color-mode="dark"][data-atlas-variant="skeuomorphic"] [data-atlas-preview] :is(button,[role="button"],[role="tab"]) {
  background: linear-gradient(#59636d,#262d33) !important;
  color: #f2f6f8 !important;
  border-color: #87919a !important;
  box-shadow: inset 0 2px #ffffff30,inset 0 -3px #111820,0 4px 7px #0009 !important;
}

/* Code and inline code */
html[data-atlas-family="code"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(pre,.code-card,.code-block,.terminal) {
  background: #071019 !important;
  color: #d7f6ff !important;
  border-color: #42617a !important;
}
html[data-atlas-family="code"][data-atlas-color-mode="dark"] [data-atlas-preview] code {
  color: #bdeeff !important;
}
html[data-atlas-family="inline-code"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(code,kbd,samp,var) {
  background: #172235 !important;
  color: #d9f4ff !important;
  border-color: #607089 !important;
}

/* Disclosures */
html[data-atlas-family="disclosure"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(details,.accordion,.disclosure,.panel) {
  background: var(--atlas-dark-panel) !important;
  color: var(--atlas-dark-text) !important;
  border-color: var(--atlas-dark-border) !important;
}
html[data-atlas-family="disclosure"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(summary,[aria-expanded],[aria-controls]) {
  background: #243149 !important;
  color: var(--atlas-dark-text) !important;
  border-color: #8291aa !important;
}
html[data-atlas-family="disclosure"][data-atlas-color-mode="dark"][data-atlas-variant="material"] [data-atlas-preview] :is(summary,[aria-expanded],[aria-controls]) {
  background: #4f378b !important;
  color: #eaddff !important;
}

/* Embeds */
html[data-atlas-family="embed"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(.embed,.embed-shell,figure,.player,iframe) {
  background-color: #0c1524 !important;
  color: var(--atlas-dark-text) !important;
  border-color: #566984 !important;
}
html[data-atlas-family="embed"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(figcaption,.caption,.meta) {
  background: #111c2d !important;
  color: var(--atlas-dark-muted) !important;
}

/* Headings */
html[data-atlas-family="heading"][data-atlas-color-mode="dark"] [data-atlas-preview] {
  background: var(--atlas-dark-panel) !important;
  color: var(--atlas-dark-text) !important;
  border-color: var(--atlas-dark-border) !important;
}
html[data-atlas-family="heading"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading) {
  color: var(--atlas-dark-text) !important;
}
html[data-atlas-family="heading"][data-atlas-color-mode="dark"][data-atlas-variant="editorial"] [data-atlas-preview] {
  background: #191713 !important;
  border-color: #c9bca2 !important;
}
html[data-atlas-family="heading"][data-atlas-color-mode="dark"][data-atlas-variant="editorial"] [data-atlas-preview] :is(h1,h2,h3,h4,.heading) {
  color: #f0e3ca !important;
  border-color: #c9bca2 !important;
}
html[data-atlas-family="heading"][data-atlas-color-mode="dark"][data-atlas-variant="luxury"] [data-atlas-preview] {
  background: #090807 !important;
}

/* Links */
html[data-atlas-family="link"][data-atlas-color-mode="dark"] [data-atlas-preview] {
  color: var(--atlas-dark-text) !important;
}
html[data-atlas-family="link"][data-atlas-color-mode="dark"] [data-atlas-preview] a {
  color: #8be9ff !important;
  border-color: currentColor !important;
}
html[data-atlas-family="link"][data-atlas-color-mode="dark"][data-atlas-variant="material"] [data-atlas-preview] a {
  background: #4f378b !important;
  color: #eaddff !important;
}
html[data-atlas-family="link"][data-atlas-color-mode="dark"][data-atlas-variant="editorial"] [data-atlas-preview] a {
  color: #ff9f91 !important;
}

/* Popovers */
html[data-atlas-family="popover"][data-atlas-color-mode="dark"] [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog) {
  background: #121c2c !important;
  color: var(--atlas-dark-text) !important;
  border-color: #708099 !important;
  box-shadow: 0 14px 34px #000a !important;
}
html[data-atlas-family="popover"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(button,[role="button"],[popovertarget]) {
  background: #243149 !important;
  color: var(--atlas-dark-text) !important;
  border-color: #8291aa !important;
}
html[data-atlas-family="popover"][data-atlas-color-mode="dark"][data-atlas-variant="material"] [data-atlas-preview] :is([popover],.popover,.menu,.tooltip,dialog) {
  background: #211f26 !important;
  border-color: #49454f !important;
}

/* Dividers and lines */
html[data-atlas-family="divider"][data-atlas-color-mode="dark"] [data-atlas-preview],
html[data-atlas-family="line"][data-atlas-color-mode="dark"] [data-atlas-preview] {
  background-color: var(--atlas-dark-panel) !important;
  color: var(--atlas-dark-text) !important;
  border-color: var(--atlas-dark-border) !important;
}
html[data-atlas-family="divider"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(hr,.divider,[class*="divider"],[class*="rule"]),
html[data-atlas-family="line"][data-atlas-color-mode="dark"] [data-atlas-preview] :is(.line,.vline,[class*="line"]) {
  border-color: #b9c8db !important;
}
`;

/**
 * Small copyable reference for the selected family and mode.
 * @param {string} family
 * @param {ComponentColorMode} mode
 */
export function colorModeCssFor(family, mode) {
  if (mode === 'light') return '';
  const targets = {
    button: ':is(button,[role="button"],[role="tab"],input,select,textarea)',
    placement: ':is(button,[role="button"],[role="tab"],input,select,textarea)',
    code: ':is(pre,.code-card,.code-block,code)',
    disclosure: ':is(details,summary,[aria-expanded],[aria-controls])',
    embed: ':is(.embed,.embed-shell,figure,.player,iframe)',
    heading: ':is(h1,h2,h3,h4,.heading)',
    divider: ':is(hr,.divider,[class*="divider"],[class*="rule"])',
    'inline-code': ':is(code,kbd,samp,var)',
    link: 'a',
    popover: ':is([popover],.popover,.menu,.tooltip,dialog)',
    line: ':is(.line,.vline,[class*="line"])',
    physical: ':is(button,[role="button"])'
  };
  const target = targets[family] ?? targets.button;
  return `html[data-atlas-color-mode="dark"] [data-atlas-preview] ${target} {\n  /* Family-specific dark appearance. */\n  color-scheme: dark;\n}`;
}
