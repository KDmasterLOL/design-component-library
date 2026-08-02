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
  | 'emoji-noto'
  | 'emoji-segoe'
  | 'emoji-apple'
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
  | 'emoji-noto'
  | 'emoji-segoe'
  | 'emoji-apple'
  | 'material-symbols'
  | 'fluent-icons'
  | 'apple-symbols'
  | 'font-awesome'
  | 'bootstrap-icons'
  | 'remix-icons'
  | 'phosphor-icons'
  | 'tabler-icons'
>;

export type FontKind =
  | 'variant'
  | 'text'
  | 'code'
  | 'data'
  | 'multilingual'
  | 'math'
  | 'symbol'
  | 'emoji';

export type FontWorkbenchTarget = 'variant' | 'preview' | 'glyphs' | 'math' | 'emoji';
export type FontWorkbenchKind = 'native' | 'roles' | 'single';

export type FontWorkbenchRole = {
  id: string;
  label: string;
  description: string;
  selector: string;
  optionIds: ComponentFontId[];
  defaultId: ComponentFontId;
};

export type FontWorkbench = {
  kind: FontWorkbenchKind;
  title: string;
  description: string;
  roles: FontWorkbenchRole[];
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
  typographyWorkbench?: string | null;
}): FontWorkbench;
export function applySiteFont(document: Document, fontId: SiteFontId): void;
export const COMPONENT_FONT_STYLE: string;
