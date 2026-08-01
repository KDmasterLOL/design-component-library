import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Window } from 'happy-dom';
import {
  COMPONENT_COLOR_MODE_STYLE,
  colorModeCssFor
} from '../src/routes/_atlas/component-color-mode.js';
import { ESTABLISHED_COLOR_MODE_STYLE } from '../src/routes/_atlas/established-color-mode.js';
import {
  applySiteTheme,
  resolveSiteTheme,
  SITE_THEME_STORAGE_KEY
} from '../src/routes/_atlas/site-theme.js';
import { createInteractivePreviewDocument } from '../src/routes/_atlas/interactive-preview.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

test('site theme resolves stored values and applies document metadata', async () => {
  assert.equal(resolveSiteTheme('dark'), 'dark');
  assert.equal(resolveSiteTheme('light'), 'light');
  assert.equal(resolveSiteTheme('invalid', true), 'dark');
  assert.equal(resolveSiteTheme(null, false), 'light');
  assert.equal(SITE_THEME_STORAGE_KEY, 'source-atlas-site-theme');

  const window = new Window({ url: 'http://localhost/' });
  const { document } = window;
  document.head.innerHTML = '<meta name="theme-color" content="#fff">';

  applySiteTheme(document, 'dark');
  assert.equal(document.documentElement.dataset.siteTheme, 'dark');
  assert.equal(document.documentElement.style.colorScheme, 'dark');
  assert.equal(document.querySelector('meta[name="theme-color"]').content, '#090f1a');

  applySiteTheme(document, 'light');
  assert.equal(document.documentElement.dataset.siteTheme, 'light');
  assert.equal(document.documentElement.style.colorScheme, 'light');
  assert.equal(document.querySelector('meta[name="theme-color"]').content, '#f8f3e7');

  await window.happyDOM.abort();
});

test('component dark mode has family and variant-specific implementations', () => {
  for (const family of ['button', 'placement', 'code', 'disclosure', 'embed', 'heading', 'link', 'popover', 'divider', 'line']) {
    assert.match(COMPONENT_COLOR_MODE_STYLE, new RegExp(`data-atlas-family="${family}"`), family);
  }

  for (const variant of ['neo-brutal', 'material', 'minimal', 'soft-ui', 'skeuomorphic', 'editorial', 'luxury']) {
    assert.match(COMPONENT_COLOR_MODE_STYLE, new RegExp(`data-atlas-variant="${variant}"`), variant);
  }

  for (const variant of ['flat', 'fluent', 'carbon', 'ant', 'apple', 'spectrum', 'primer', 'swiss', 'monochrome', 'clay']) {
    assert.match(ESTABLISHED_COLOR_MODE_STYLE, new RegExp(`data-atlas-variant="${variant}"`), variant);
  }

  assert.match(COMPONENT_COLOR_MODE_STYLE, /data-atlas-color-mode="dark"/);
  assert.doesNotMatch(COMPONENT_COLOR_MODE_STYLE, /filter:\s*invert/);
  assert.match(colorModeCssFor('button', 'dark'), /data-atlas-color-mode="dark"/);
  assert.match(colorModeCssFor('code', 'dark'), /code-card/);
  assert.equal(colorModeCssFor('button', 'light'), '');
});

test('generated previews initialize light mode and contain dark-mode CSS', () => {
  const preview = createInteractivePreviewDocument(
    '<!doctype html><html><body><article class="card"><div class="stage"><button>Run</button></div></article></body></html>',
    {
      immediate: true,
      itemSelector: '.card',
      itemIndex: 0,
      previewSelectors: ['.stage'],
      removeSelectors: [],
      sourceFile: 'test.html',
      family: 'button'
    }
  );

  assert.match(preview, /dataset\.atlasColorMode = 'light'/);
  assert.match(preview, /data-atlas-color-mode="dark"/);
  assert.match(preview, /data-atlas-variant="material"/);
  assert.match(preview, /data-atlas-variant="fluent"/);
  assert.match(preview, /data-atlas-variant="carbon"/);
  assert.match(preview, /data-atlas-variant="apple"/);
  assert.match(preview, /data-atlas-availability="unavailable"/);
});

test('site and per-component toggles are independent and local', async () => {
  const [appHtml, page, controls, atlas, card, frame, styles] = await Promise.all([
    readFile(path.join(projectRoot, 'src/app.html'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/+page.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/AppearanceControls.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourceAtlas.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourceSpecimenCard.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourcePreviewFrame.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/lib/styles.css'), 'utf8')
  ]);

  assert.match(appHtml, /source-atlas-site-theme/);
  assert.match(appHtml, /prefers-color-scheme: dark/);
  assert.match(page, /<AppearanceControls \/>/);
  assert.match(controls, /toggleSiteTheme/);
  assert.match(controls, /Switch site to/);
  assert.match(controls, /localStorage\.setItem\(SITE_THEME_STORAGE_KEY/);
  assert.match(styles, /data-site-theme='dark'/);

  assert.match(card, /let colorMode = \$state<ComponentColorMode>\('light'\)/);
  assert.match(card, /Preview color mode/);
  assert.match(card, /Toggle \$\{specimen\.title\} dark mode/);
  assert.match(card, /\{colorMode\}/);
  assert.match(frame, /dataset\.atlasColorMode = colorMode/);
  assert.match(frame, /atlas:colormodechange/);
  assert.doesNotMatch(atlas, /colorMode=/);
});
