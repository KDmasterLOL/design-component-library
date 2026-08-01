/** @typedef {'light'|'dark'} SiteTheme */

export const SITE_THEME_STORAGE_KEY = 'source-atlas-site-theme';

/**
 * @param {unknown} value
 * @param {boolean} [prefersDark]
 * @returns {SiteTheme}
 */
export function resolveSiteTheme(value, prefersDark = false) {
  if (value === 'light' || value === 'dark') return value;
  return prefersDark ? 'dark' : 'light';
}

/**
 * @param {Document} document
 * @param {SiteTheme} theme
 */
export function applySiteTheme(document, theme) {
  document.documentElement.dataset.siteTheme = theme;
  document.documentElement.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute('content', theme === 'dark' ? '#090f1a' : '#f8f3e7');
}
