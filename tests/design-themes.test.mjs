import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  componentFamilyForLibrary,
  componentShapeForSpecimen,
  componentVariantDefinitions,
  isDesignStyleTag,
  sourceDesignForSpecimen,
  variantsForSpecimen
} from '../src/routes/_atlas/component-variants.js';
import { createInteractivePreviewDocument } from '../src/routes/_atlas/interactive-preview.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

test('visual design taxonomy remains separate from semantic component tags', () => {
  for (const value of [
    'Neo brutal',
    'glassmorphism',
    'Soft UI',
    'material',
    'Fluent 2',
    'Carbon',
    'Ant Design',
    'Apple HIG',
    'Spectrum',
    'Primer',
    'Swiss style',
    'editorial',
    'retro',
    'cyberpunk',
    'neon',
    'gradient',
    'holographic',
    'claymorphism',
    'skeuomorphic',
    'blueprint',
    'monochrome',
    'organic',
    'luxury',
    'playful'
  ]) {
    assert.equal(isDesignStyleTag(value), true, `${value} should be visual design, not a tag`);
  }

  for (const value of ['Button', 'Controller', 'Navigation', 'Momentary', 'Accessible', 'Motion']) {
    assert.equal(isDesignStyleTag(value), false, `${value} should remain a component tag`);
  }
});

test('source implementations receive concrete design names', () => {
  assert.equal(sourceDesignForSpecimen({
    family: 'button',
    title: 'Product actions',
    sourceFile: 'button-design-library.html',
    tags: ['Button', 'Action']
  }).label, 'Flat design');

  assert.equal(sourceDesignForSpecimen({
    family: 'physical',
    title: 'Emergency stop mushroom',
    sourceFile: 'controller-physical-button-library.html',
    tags: ['Physical', 'Safety']
  }).label, 'Industrial control');

  assert.equal(sourceDesignForSpecimen({
    family: 'heading',
    title: 'Article title',
    sourceFile: 'heading-design-library.html',
    tags: ['Heading', 'Typography']
  }).label, 'Editorial web');

  assert.equal(sourceDesignForSpecimen({
    family: 'button',
    title: 'Frosted action',
    sourceFile: 'button-design-library.html',
    tags: ['Button'],
    css: '.action { backdrop-filter: blur(18px); } /* glass */'
  }).label, 'Glass');
});

test('every digital component exposes the complete registered variant catalog', () => {
  const expectedDocIds = Object.keys(componentVariantDefinitions).filter((id) => id !== 'original').sort();
  const specimens = [
    { family: 'button', title: 'Product actions', sourceFile: 'button-design-library.html', tags: ['Button', 'Action'] },
    { family: 'button', title: 'Arcade attack control', sourceFile: 'button-design-library.html', tags: ['Button', 'Game'] },
    { family: 'code', title: 'Code with line numbers', sourceFile: 'code-block-design-library-extended.html', tags: ['Code'] },
    { family: 'heading', title: 'Article title', sourceFile: 'heading-design-library.html', tags: ['Heading', 'Typography'] },
    { family: 'popover', title: 'Context menu', sourceFile: 'popover-design-library.html', tags: ['Popover'] }
  ];

  for (const specimen of specimens) {
    const variants = variantsForSpecimen(specimen);
    const docIds = [...new Set(variants.map((variant) => variant.docId))].sort();
    assert.deepEqual(docIds, expectedDocIds, specimen.title);
    assert.equal(variants.length, expectedDocIds.length, `${specimen.title} should replace, not duplicate, its source style`);
    for (const required of ['neon', 'terminal', 'glass', 'material', 'pill-outline', 'liquid', 'morphing']) {
      assert.ok(docIds.includes(required), `${specimen.title} is missing ${required}`);
    }
  }
});

test('shape metadata preserves geometry without filtering the catalog', () => {
  const specimen = {
    family: 'button',
    title: 'Removable chip',
    sourceFile: 'button-design-library.html',
    tags: ['Button', 'Chip'],
    html: '<button style="border-radius:999px">Remove</button>'
  };
  const variants = variantsForSpecimen(specimen);

  assert.equal(componentShapeForSpecimen(specimen), 'pill');
  for (const id of ['carbon', 'primer', 'pixel', 'cyber', 'bauhaus', 'retro', 'pill-outline']) {
    assert.ok(variants.some((variant) => variant.docId === id), `complete selector should include ${id}`);
  }
});

test('typography specimens keep source styling and do not expose design variants', () => {
  const variants = variantsForSpecimen({
    family: 'typography',
    title: 'Accessible sans',
    sourceFile: 'font-typography-library.html',
    tags: ['Typography', 'Font family', 'Accessible']
  });

  assert.equal(variants.length, 1);
  assert.equal(variants[0].id, 'original');
});

test('physical and mechanism-specific specimens also expose the complete catalog', () => {
  const expectedVisualIds = Object.keys(componentVariantDefinitions).filter((id) => id !== 'original');
  const variants = variantsForSpecimen({
    family: 'physical',
    title: 'Emergency stop',
    sourceFile: 'controller-physical-button-library.html',
    tags: ['Physical', 'Safety']
  });

  assert.equal(variants[0].label, 'Industrial control');
  assert.equal(variants[0].docId, 'industrial');
  for (const id of expectedVisualIds) assert.ok(variants.some((variant) => variant.docId === id), `physical selector is missing ${id}`);
  assert.notEqual(variants[0].label, 'Original');
  assert.notEqual(variants[0].label, 'Source design');
});

test('preview CSS is family-specific instead of one generic recolor rule', () => {
  const source = '<!doctype html><html><body><article class="card"><div class="stage"><button>Run</button></div></article></body></html>';
  const preview = createInteractivePreviewDocument(source, {
    immediate: true,
    itemSelector: '.card',
    itemIndex: 0,
    previewSelectors: ['.stage'],
    removeSelectors: [],
    sourceFile: 'test.html',
    family: 'button'
  });

  assert.match(preview, /data-atlas-family="button"\]\[data-atlas-variant="neo-brutal"/);
  assert.match(preview, /data-atlas-family="button"\]\[data-atlas-variant="fluent"/);
  assert.match(preview, /data-atlas-family="button"\]\[data-atlas-variant="carbon"/);
  assert.match(preview, /data-atlas-family="button"\]\[data-atlas-variant="apple"/);
  assert.match(preview, /data-atlas-family="code"\]\[data-atlas-variant="terminal"/);
  assert.match(preview, /data-atlas-family="heading"\]\[data-atlas-variant="editorial"/);
  assert.match(preview, /data-atlas-family="popover"\]\[data-atlas-variant="glass"/);
  assert.match(preview, /data-atlas-variant="pill-outline"/);
  assert.match(preview, /data-atlas-variant="liquid"/);
  assert.match(preview, /data-atlas-shape="pill"/);
  assert.doesNotMatch(preview, /data-atlas-design/);
});

test('atlas UI places selectors inside cards and no longer exposes a global design selector', async () => {
  const [atlas, frame, card, extractor, styles] = await Promise.all([
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourceAtlas.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourcePreviewFrame.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourceSpecimenCard.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/source-atlas.ts'), 'utf8'),
    readFile(path.join(projectRoot, 'src/lib/styles.css'), 'utf8')
  ]);

  assert.doesNotMatch(atlas, /Visual design selector/);
  assert.doesNotMatch(atlas, /activeDesign/);
  assert.match(card, /\{#if !isTypographyLibrary && specimen\.variants\.length > 1\}[\s\S]*<details class="specimen-variant-panel/);
  assert.match(card, /specimen\.variants/);
  assert.doesNotMatch(card, /Original|Source design|Unique source design/);
  assert.match(card, /<details class="specimen-variant-panel/);
  assert.match(card, /\{selectedVariant\?\.label\}/);
  assert.doesNotMatch(card, /registered visual systems and interaction treatments/);
  assert.match(styles, /\.specimen-variant-panel:hover \.specimen-variant-grid[\s\S]*transition-delay: 420ms/);
  assert.match(styles, /@container variant-panel \(min-width: 46rem\)[\s\S]*repeat\(4, minmax\(0, 1fr\)\)/);
  assert.match(card, /\/designs\/\$\{selectedVariant/);
  assert.match(frame, /dataset\.atlasVariant = variantId/);
  assert.match(frame, /atlas:variantchange/);
  assert.match(extractor, /variantsForSpecimen/);
  assert.match(extractor, /componentFamilyForLibrary/);
});

test('source libraries map to stable component families', () => {
  assert.equal(componentFamilyForLibrary('buttons'), 'button');
  assert.equal(componentFamilyForLibrary('code-blocks'), 'code');
  assert.equal(componentFamilyForLibrary('headings'), 'heading');
  assert.equal(componentFamilyForLibrary('popovers'), 'popover');
  assert.equal(componentFamilyForLibrary('controller-physical-buttons'), 'physical');
});
