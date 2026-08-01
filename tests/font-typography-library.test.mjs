import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Window } from 'happy-dom';
import { componentFamilyForLibrary } from '../src/routes/_atlas/component-variants.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const sourceFile = path.join(projectRoot, 'docs/source-materials/font-typography-library.html');

async function loadLibrary() {
  const html = await readFile(sourceFile, 'utf8');
  const window = new Window({
    url: 'http://localhost/',
    settings: { disableJavaScriptEvaluation: false }
  });
  window.document.write(html);
  window.document.close();
  for (const script of window.document.querySelectorAll('script:not([src])')) {
    window.eval(script.textContent ?? '');
  }
  return window;
}

async function flush(window) {
  await Promise.resolve();
  await new Promise((resolve) => window.setTimeout(resolve, 0));
}

test('font and typography library exposes sixty-five role-based specimens', async () => {
  const window = await loadLibrary();
  const { document } = window;
  const cards = [...document.querySelectorAll('article.card')];

  assert.equal(cards.length, 65);
  assert.ok(cards.every((card) => card.dataset.tags?.trim()), 'every typography specimen needs tags');
  assert.ok(cards.every((card) => card.dataset.name?.trim()), 'every typography specimen needs a stable name');
  assert.ok(cards.every((card) => card.querySelector('.stage')), 'every typography specimen needs a preview stage');

  const names = cards.map((card) => card.dataset.name);
  for (const required of [
    'System UI sans',
    'Long form article prose',
    'Button and action labels',
    'Dashboard numerals',
    'Sun moon and system theme icons',
    'Variable font axes playground',
    'Text spacing stress test',
    'Accessible sans',
    'Coding monospace',
    'Mathematics font',
    'Unicode symbol fallback stack',
    'Material Symbols Rounded',
    'Segoe Fluent Icons',
    'Apple Symbols and SF Symbols',
    'Font Awesome webfont',
    'Bootstrap Icons font',
    'Semantic action icon font matrix'
  ]) {
    assert.ok(names.includes(required), `missing ${required}`);
  }

  await window.happyDOM.abort();
});

test('typography library theme icons and accessibility controls are interactive', async () => {
  const window = await loadLibrary();
  const { document } = window;

  const themeCard = document.querySelector('[data-name="Sun moon and system theme icons"]');
  const themeStage = themeCard.querySelector('.theme-stage');
  const darkButton = themeCard.querySelector('[data-theme-choice="dark"]');
  darkButton.click();
  await flush(window);
  assert.equal(themeStage.dataset.fontTheme, 'dark');
  assert.equal(darkButton.getAttribute('aria-pressed'), 'true');

  const spacingCard = document.querySelector('[data-name="Text spacing stress test"]');
  const spacingStage = spacingCard.querySelector('.spacing-demo');
  const spacingButton = spacingCard.querySelector('.spacing-toggle');
  spacingButton.click();
  await flush(window);
  assert.equal(spacingStage.dataset.spacing, 'stress');
  assert.equal(spacingButton.getAttribute('aria-pressed'), 'true');
  assert.match(spacingButton.textContent, /Restore default spacing/);

  const axesCard = document.querySelector('[data-name="Variable font axes playground"]');
  const axisStage = axesCard.querySelector('.axis-demo');
  const weight = axesCard.querySelector('[data-axis="weight"]');
  weight.value = '725';
  weight.dispatchEvent(new window.Event('input', { bubbles: true }));
  await flush(window);
  assert.equal(axisStage.style.getPropertyValue('--axis-weight'), '725');
  assert.equal(weight.parentElement.querySelector('output').value, '725');

  await window.happyDOM.abort();
});

test('semantic icon matrix exposes common actions and missing-glyph behavior without SVG fallback', async () => {
  const window = await loadLibrary();
  const { document } = window;
  await flush(window);

  const card = document.querySelector('[data-name="Semantic action icon font matrix"]');
  assert.ok(card);
  const categories = [...card.querySelectorAll('[data-icon-category]')];
  assert.deepEqual(categories.map((button) => button.textContent), ['All', 'Navigation', 'Actions', 'State', 'Media', 'Objects']);

  assert.equal(card.querySelectorAll('.semantic-icon-item').length, 15, 'action icons should be the bounded initial view');

  const all = card.querySelector('[data-icon-category="All"]');
  all.click();
  await flush(window);
  const required = ['Arrow down', 'Arrow up', 'Back', 'Globe', 'Info', 'Players', 'Remove', 'Restart', 'Robot', 'Settings'];
  const labels = [...card.querySelectorAll('.semantic-icon-item small')].map((node) => node.textContent);
  assert.equal(labels.length, 60);
  for (const label of required) assert.ok(labels.includes(label), `missing ${label}`);

  const status = card.querySelector('.semantic-icon-status');
  assert.match(status.textContent, /unavailable|icons/i);
  assert.match(card.textContent, /Unsupported fonts or missing semantic mappings render □/);
  assert.equal(card.querySelector('svg'), null);

  const actions = card.querySelector('[data-icon-category="Actions"]');
  actions.click();
  await flush(window);
  assert.equal(card.querySelectorAll('.semantic-icon-item').length, 15);

  const search = card.querySelector('.semantic-icon-search');
  search.value = 'restart';
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
  await flush(window);
  assert.equal(card.querySelectorAll('.semantic-icon-item').length, 1);
  assert.equal(card.querySelector('.semantic-icon-item small').textContent, 'Restart');

  const html = await readFile(sourceFile, 'utf8');
  assert.doesNotMatch(html, /semantic-icons\//);
  assert.match(html, /glyph\.textContent = '□'/);
  assert.match(html, /atlas:fontfamilychange/);
  assert.match(html, /currentIconFontConfig/);
  assert.doesNotMatch(html, /\.semantic-icon-matrix\{[^}]*overflow:auto/);
  assert.doesNotMatch(html, /\.semantic-icon-matrix\{[^}]*max-height/);
  assert.match(html, /@fortawesome\/fontawesome-free@latest/);
  assert.match(html, /bootstrap-icons@latest/);
  assert.match(html, /remixicon@4\.9\.0/);
  assert.match(html, /@phosphor-icons\/web@2\.1\.2/);
  assert.match(html, /@tabler\/icons-webfont@latest/);

  await window.happyDOM.abort();
});

test('font source library is registered as a typography family', async () => {
  const sourceMaterials = await readFile(
    path.join(projectRoot, 'src/routes/_atlas/source-materials.ts'),
    'utf8'
  );
  const comprehensiveStyles = await readFile(
    path.join(projectRoot, 'src/routes/_atlas/comprehensive-variant-styles.js'),
    'utf8'
  );

  assert.match(sourceMaterials, /slug: 'fonts-typography'/);
  assert.match(sourceMaterials, /font-typography-library\.html/);
  assert.match(sourceMaterials, /Sixty-five role-based font/);
  assert.equal(componentFamilyForLibrary('fonts-typography'), 'typography');
  assert.match(comprehensiveStyles, /data-atlas-family="typography"/);
});
