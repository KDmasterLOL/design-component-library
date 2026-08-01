export type ComponentFontId =
  | 'variant'
  | 'system-sans'
  | 'neo-grotesk'
  | 'humanist'
  | 'geometric'
  | 'rounded'
  | 'condensed'
  | 'accessible-sans'
  | 'text-sans'
  | 'technical-sans'
  | 'display-sans'
  | 'editorial-serif'
  | 'transitional-serif'
  | 'didone-display'
  | 'slab-serif'
  | 'monospace'
  | 'coding-mono'
  | 'terminal-mono'
  | 'data-numeric'
  | 'multilingual-sans'
  | 'cjk-sans'
  | 'arabic-sans'
  | 'math'
  | 'symbols'
  | 'emoji'
  | 'material-symbols'
  | 'fluent-icons'
  | 'apple-symbols'
  | 'font-awesome'
  | 'bootstrap-icons'
  | 'remix-icons'
  | 'phosphor-icons'
  | 'tabler-icons';

export type SiteFontId = Exclude<
  ComponentFontId,
  | 'variant'
  | 'math'
  | 'symbols'
  | 'emoji'
  | 'material-symbols'
  | 'fluent-icons'
  | 'apple-symbols'
  | 'font-awesome'
  | 'bootstrap-icons'
  | 'remix-icons'
  | 'phosphor-icons'
  | 'tabler-icons'
>;

export type FontKind = 'variant' | 'text' | 'code' | 'data' | 'multilingual' | 'math' | 'symbol' | 'emoji';
export type FontWorkbenchTarget = 'preview' | 'glyphs' | 'math' | 'emoji';

export type FontUsageRole = {
  label: string;
  family: string;
  usesInput?: boolean;
};

export type FontWorkbench = {
  defaultFont: string;
  target: FontWorkbenchTarget;
  targetLabel: string;
  usage: string;
  selector: string;
  roles: FontUsageRole[];
};

export type FontOption = {
  id: ComponentFontId;
  label: string;
  shortLabel: string;
  description: string;
  stack: string;
  sample: string;
  kind: FontKind;
  site: boolean;
  selector: string;
};

export const SITE_FONT_STORAGE_KEY: string;
export const fontOptions: readonly FontOption[];
export const siteFontOptions: readonly FontOption[];
export function resolveSiteFont(value: unknown): SiteFontId;
export function resolveComponentFont(value: unknown): ComponentFontId;
export function fontOption(id: ComponentFontId | SiteFontId): FontOption;
export function fontOptionsForSpecimen(specimen: {
  family?: string;
  title?: string;
  tags?: string[];
}): readonly FontOption[];
export function normalizeFontFamilyName(value: unknown, fallback?: string): string;
export function cssFontFamilyValue(value: unknown, fallback?: string): string;
export function fontWorkbenchForSpecimen(specimen: {
  family?: string;
  title?: string;
  tags?: string[];
}): FontWorkbench;
export function applySiteFont(document: Document, fontId: SiteFontId): void;
export const COMPONENT_FONT_STYLE: string;
