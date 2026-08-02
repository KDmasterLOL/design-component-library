import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  applySiteFont,
  COMPONENT_FONT_STYLE,
  fontOption,
  fontOptions,
  fontOptionsForSpecimen,
  fontWorkbenchForSpecimen,
  resolveComponentFont,
  resolveSiteFont,
  SITE_FONT_STORAGE_KEY,
  siteFontOptions
} from '../src/routes/_atlas/font-options.js';
import { createInteractivePreviewDocument } from '../src/routes/_atlas/interactive-preview.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

test('font registry exposes robust text, code, icon, and platform emoji choices', () => {
  assert.equal(SITE_FONT_STORAGE_KEY, 'source-atlas-site-font');
  assert.equal(fontOptions[0].id, 'variant');
  assert.equal(siteFontOptions.some((option) => option.id === 'variant'), false);

  for (const id of [
    'system-sans',
    'neo-grotesk',
    'humanist',
    'geometric',
    'accessible-sans',
    'editorial-serif',
    'didone-display',
    'coding-mono',
    'terminal-mono',
    'data-numeric',
    'emoji-noto',
    'emoji-segoe',
    'emoji-apple',
    'material-symbols',
    'font-awesome',
    'bootstrap-icons',
    'remix-icons',
    'phosphor-icons',
    'tabler-icons'
  ]) {
    const option = fontOptions.find((entry) => entry.id === id);
    assert.ok(option, `${id} missing`);
    assert.ok(option.description.length > 24, `${id} needs useful guidance`);
  }

  assert.equal(siteFontOptions.some((option) => option.kind === 'symbol'), false);
  assert.equal(siteFontOptions.some((option) => option.kind === 'emoji'), false);
  assert.equal(siteFontOptions.some((option) => option.kind === 'math'), false);
  assert.equal(resolveSiteFont('invalid'), 'system-sans');
  assert.equal(resolveComponentFont('invalid'), 'variant');
});

test('specialized registries do not offer icon and emoji fonts to ordinary specimens', () => {
  const ordinary = fontOptionsForSpecimen({ family: 'button', title: 'Product action', tags: ['Button'] });
  const emoji = fontOptionsForSpecimen({ family: 'typography', title: 'Color emoji stack', tags: ['Emoji'] });
  const icons = fontOptionsForSpecimen({
    family: 'typography',
    title: 'Semantic action icon font matrix',
    tags: ['Typography', 'Icons', 'Semantic']
  });

  assert.equal(ordinary.some((option) => option.kind === 'symbol'), false);
  assert.equal(ordinary.some((option) => option.kind === 'emoji'), false);
  assert.ok(emoji.some((option) => option.id === 'emoji-noto'));
  assert.ok(emoji.every((option) => option.kind !== 'symbol'));
  assert.deepEqual(
    icons.map((option) => option.id),
    ['material-symbols', 'font-awesome', 'bootstrap-icons', 'remix-icons', 'phosphor-icons', 'tabler-icons']
  );
  assert.ok(icons.every((option) => option.kind === 'symbol'));
});

test('source-declared typography workbenches expose compact role grids', () => {
  const uiScale = fontWorkbenchForSpecimen({ typographyWorkbench: 'ui-scale' });
  assert.equal(uiScale.kind, 'roles');
  assert.deepEqual(uiScale.roles.map((role) => role.id), ['headings', 'body', 'labels']);
  assert.ok(uiScale.roles.every((role) => role.optionIds.length >= 3 && role.optionIds.length <= 4));

  const editorial = fontWorkbenchForSpecimen({ typographyWorkbench: 'editorial-pairing' });
  assert.equal(editorial.kind, 'roles');
  assert.notEqual(
    editorial.roles.find((role) => role.id === 'heading')?.defaultId,
    editorial.roles.find((role) => role.id === 'body')?.defaultId
  );

  const icons = fontWorkbenchForSpecimen({ typographyWorkbench: 'icons' });
  assert.equal(icons.kind, 'single');
  assert.equal(icons.roles.length, 1);
  assert.ok(icons.roles[0].optionIds.every((id) => fontOption(id).kind === 'symbol'));

  const emoji = fontWorkbenchForSpecimen({ typographyWorkbench: 'emoji' });
  assert.equal(emoji.kind, 'single');
  assert.equal(emoji.roles.length, 1);
  assert.ok(emoji.roles[0].optionIds.every((id) => fontOption(id).kind === 'emoji'));

  const native = fontWorkbenchForSpecimen({ typographyWorkbench: 'native' });
  assert.equal(native.kind, 'native');
  assert.deepEqual(native.roles, []);
});

test('site font application updates dataset and CSS variable', () => {
  const root = {
    dataset: {},
    style: {
      values: new Map(),
      setProperty(name, value) { this.values.set(name, value); }
    }
  };
  const document = { documentElement: root };

  applySiteFont(document, 'editorial-serif');
  assert.equal(root.dataset.siteFont, 'editorial-serif');
  assert.match(root.style.values.get('--site-font-family'), /Charter|Georgia/);
});

test('component preview still initializes independent global font state', () => {
  const preview = createInteractivePreviewDocument(
    '<!doctype html><html><body><article class="card"><button>Run</button></article></body></html>',
    {
      immediate: true,
      itemSelector: '.card',
      itemIndex: 0,
      previewSelectors: ['.card'],
      removeSelectors: [],
      sourceFile: 'test.html',
      family: 'button'
    }
  );

  assert.match(preview, /dataset\.atlasFont = 'variant'/);
  assert.match(preview, /data-atlas-font="monospace"/);
  assert.match(COMPONENT_FONT_STYLE, /data-atlas-font="editorial-serif"/);
  assert.match(COMPONENT_FONT_STYLE, /font-family: var\(--atlas-font-family\) !important/);
});

test('typography cards use purpose-specific radio grids and role CSS assignments', async () => {
  const [appHtml, home, card, frame, controls, docsIndex, docsPage] = await Promise.all([
    readFile(path.join(projectRoot, 'src/app.html'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/+page.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourceSpecimenCard.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourcePreviewFrame.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/AppearanceControls.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/designs/+page.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/designs/[variant]/+page.svelte'), 'utf8')
  ]);

  assert.match(appHtml, /source-atlas-site-font/);
  assert.match(appHtml, /--site-font-family/);
  assert.match(home, /<AppearanceControls \/>/);
  assert.match(docsIndex, /<AppearanceControls \/>/);
  assert.match(docsPage, /<AppearanceControls \/>/);
  assert.match(controls, /aria-label="Site font"/);
  assert.match(card, /fontWorkbench\.kind !== 'native'/);
  assert.match(card, /type="radio"/);
  assert.match(card, /fontSelections/);
  assert.match(card, /fontAssignments/);
  assert.doesNotMatch(card, /type="text"[\s\S]*font-family/);
  assert.doesNotMatch(card, /Font usage workbench/);
  assert.doesNotMatch(card, /overflow-x-auto/);
  assert.match(frame, /data-atlas-font-workbench/);
  assert.match(frame, /fontAssignments/);
  assert.match(frame, /font-family: \$\{assignment\.family\} !important/);
  assert.match(frame, /atlas:fontfamilychange/);
});
