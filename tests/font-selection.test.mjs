import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  applySiteFont,
  COMPONENT_FONT_STYLE,
  fontOptions,
  fontOptionsForSpecimen,
  resolveComponentFont,
  resolveSiteFont,
  SITE_FONT_STORAGE_KEY,
  siteFontOptions
} from '../src/routes/_atlas/font-options.js';
import { createInteractivePreviewDocument } from '../src/routes/_atlas/interactive-preview.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

test('font registry exposes variant typography plus diverse robust stacks', () => {
  assert.equal(SITE_FONT_STORAGE_KEY, 'source-atlas-site-font');
  assert.equal(fontOptions[0].id, 'variant');
  assert.equal(siteFontOptions.some((option) => option.id === 'variant'), false);

  for (const id of ['system-sans', 'neo-grotesk', 'humanist', 'geometric', 'rounded', 'condensed', 'accessible-sans', 'text-sans', 'technical-sans', 'display-sans', 'editorial-serif', 'transitional-serif', 'didone-display', 'slab-serif', 'monospace', 'coding-mono', 'terminal-mono', 'data-numeric', 'multilingual-sans', 'math', 'symbols', 'emoji', 'material-symbols', 'fluent-icons', 'apple-symbols', 'font-awesome', 'bootstrap-icons', 'remix-icons', 'phosphor-icons', 'tabler-icons']) {
    const option = fontOptions.find((entry) => entry.id === id);
    assert.ok(option, `${id} missing`);
    if (option.kind !== 'symbol') assert.ok(option.stack.includes(','), `${id} should include fallbacks`);
    assert.ok(option.description.length > 24, `${id} needs useful guidance`);
  }

  assert.equal(siteFontOptions.some((option) => option.kind === 'symbol'), false);
  assert.equal(siteFontOptions.some((option) => option.kind === 'emoji'), false);
  assert.equal(siteFontOptions.some((option) => option.kind === 'math'), false);
  assert.equal(resolveSiteFont('invalid'), 'system-sans');
  assert.equal(resolveComponentFont('invalid'), 'variant');
});

test('specialized font families appear only on relevant specimens', () => {
  const ordinary = fontOptionsForSpecimen({ family: 'button', title: 'Product action', tags: ['Button'] });
  const icons = fontOptionsForSpecimen({ family: 'typography', title: 'Icon and symbol set', tags: ['Typography', 'Icons', 'Symbols'] });
  const math = fontOptionsForSpecimen({ family: 'typography', title: 'Mathematics font', tags: ['Math', 'Scientific'] });
  const multilingual = fontOptionsForSpecimen({ family: 'typography', title: 'Multilingual scripts', tags: ['CJK', 'Arabic', 'Multilingual'] });

  assert.equal(ordinary.some((option) => option.kind === 'symbol'), false);
  for (const id of ['symbols', 'material-symbols', 'fluent-icons', 'apple-symbols', 'font-awesome', 'bootstrap-icons']) {
    assert.ok(icons.some((option) => option.id === id), `icon specimen is missing ${id}`);
  }
  assert.ok(math.some((option) => option.id === 'math'));
  assert.ok(multilingual.some((option) => option.id === 'cjk-sans'));
  assert.ok(multilingual.some((option) => option.id === 'arabic-sans'));

  const semanticWidget = fontOptionsForSpecimen({
    family: 'typography',
    title: 'Semantic action icon font matrix',
    tags: ['Typography', 'Icons', 'Icon font', 'Semantic']
  });
  assert.deepEqual(
    semanticWidget.map((option) => option.id),
    ['material-symbols', 'font-awesome', 'bootstrap-icons', 'remix-icons', 'phosphor-icons', 'tabler-icons']
  );
  assert.ok(semanticWidget.every((option) => option.kind === 'symbol'));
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

test('component preview initializes and updates independent font state', () => {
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

test('site font controls remain global while per-card font controls are typography-only', async () => {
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
  assert.match(controls, /Switch site to/);
  assert.match(card, /const isTypographyLibrary = \$derived\(specimen\.family === 'typography'\)/);
  assert.match(card, /\{#if isTypographyLibrary\}[\s\S]*Font selection/);
  assert.match(card, /fontOptionsForSpecimen/);
  assert.match(card, /effectiveFontId = \$derived<ComponentFontId>\(isTypographyLibrary \? fontId : 'variant'\)/);
  assert.match(frame, /dataset\.atlasFont = fontId/);
  assert.match(frame, /atlas:fontchange/);
});
