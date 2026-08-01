import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  isStyleShowcaseSpecimen,
  normalizeSpecimenTitle
} from '../src/routes/_atlas/specimen-classification.js';
import {
  componentVariantDefinitions,
  variantsForSpecimen
} from '../src/routes/_atlas/component-variants.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

test('style-only showcase specimens are excluded from the component catalog', () => {
  const showcases = [
    ['02. Pill outlines', 'button-design-library.html'],
    ['03. Tonal buttons', 'button-design-library.html'],
    ['09. Glassmorphism', 'button-design-library.html'],
    ['11. Neo-brutalism', 'button-design-library.html'],
    ['17. Liquid fill', 'button-design-library.html'],
    ['18. Light sweep', 'button-design-library.html'],
    ['19. Magnetic pointer', 'button-design-library.html'],
    ['20. Physical depth', 'button-design-library.html'],
    ['21. Morphing label', 'button-design-library.html'],
    ['22. Text action', 'button-design-library.html'],
    ['08 · Neon Console', 'code-block-design-library-extended.html'],
    ['10 · Frosted Glass', 'code-block-design-library-extended.html'],
    ['Minimal docs switcher', 'embedded-content-design-library-v2.html'],
    ['Floating glass action dock', 'preview.html'],
    ['Holographic', 'horizontal-divider-design-library.html'],
    ['Glass tokenmodernsubtle depth', 'inline-code-prose-design-library.html'],
    ['Pixel inventory', 'popover-design-library.html'],
    ['Brutalist', 'vertical-line-design-library.html'],
    ['Any style card', 'button-style-surface-library.html']
  ];

  for (const [title, sourceFile] of showcases) {
    assert.equal(
      isStyleShowcaseSpecimen(title, sourceFile),
      true,
      `${sourceFile}: ${title}`
    );
  }
});

test('semantic components remain even when their context can support styled variants', () => {
  const components = [
    ['01. Product actions', 'button-design-library.html'],
    ['Icon controls', 'button-design-library.html'],
    ['Split action', 'button-design-library.html'],
    ['Segmented control', 'button-design-library.html'],
    ['Code with line numbers', 'code-block-design-library-extended.html'],
    ['Floating action button', 'button-placement-pattern-library.html'],
    ['Article title', 'heading-design-library.html'],
    ['Expandable speed dial', 'button-placement-pattern-library.html'],
    ['Context menu', 'popover-design-library.html']
  ];

  for (const [title, sourceFile] of components) {
    assert.equal(
      isStyleShowcaseSpecimen(title, sourceFile),
      false,
      `${sourceFile}: ${title}`
    );
  }

  assert.equal(normalizeSpecimenTitle('  08 · Animated gradient  '), 'Animated gradient');
});

test('the dedicated button style source is no longer registered as a library', async () => {
  const sourceMaterials = await readFile(
    path.join(projectRoot, 'src/routes/_atlas/source-materials.ts'),
    'utf8'
  );
  const extractor = await readFile(
    path.join(projectRoot, 'src/routes/_atlas/source-atlas.ts'),
    'utf8'
  );

  assert.doesNotMatch(sourceMaterials, /slug: 'button-styles-surfaces'/);
  assert.doesNotMatch(sourceMaterials, /sourceFile: 'button-style-surface-library\.html'/);
  assert.match(extractor, /isStyleShowcaseSpecimen/);
});

test('removed showcase and treatment cards remain available in every component selector', () => {
  const expected = Object.keys(componentVariantDefinitions).filter((id) => id !== 'original').sort();
  const specimens = [
    { family: 'button', title: 'Product actions', sourceFile: 'button-design-library.html', tags: ['Button'] },
    { family: 'code', title: 'Code with line numbers', sourceFile: 'code-block-design-library-extended.html', tags: ['Code'] },
    { family: 'divider', title: 'Section separator', sourceFile: 'horizontal-divider-design-library.html', tags: ['Divider'] },
    { family: 'popover', title: 'Context menu', sourceFile: 'popover-design-library.html', tags: ['Popover'] }
  ];

  for (const specimen of specimens) {
    const ids = [...new Set(variantsForSpecimen(specimen).map((variant) => variant.docId))]
      .filter((id) => Object.hasOwn(componentVariantDefinitions, id))
      .sort();
    assert.deepEqual(ids, expected, specimen.title);
  }

  for (const treatment of ['pill-outline', 'tonal', 'liquid', 'light-sweep', 'magnetic', 'depth-3d', 'morphing']) {
    assert.ok(expected.includes(treatment), `registry is missing ${treatment}`);
  }
});
