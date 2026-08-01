export type SiteTheme = 'light' | 'dark';
export const SITE_THEME_STORAGE_KEY: 'source-atlas-site-theme';
export function resolveSiteTheme(value: unknown, prefersDark?: boolean): SiteTheme;
export function applySiteTheme(document: Document, theme: SiteTheme): void;
