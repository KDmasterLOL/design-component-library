import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { componentVariantDefinitions } from '../src/routes/_atlas/component-variants.js';
import {
  designVariantDocs,
  getDesignVariantDoc
} from '../src/routes/_atlas/design-variant-docs.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

const visualIds = Object.keys(componentVariantDefinitions).filter((id) => id !== 'original');
const physicalIds = ['industrial', 'controller', 'transport', 'appliance', 'architectural', 'accessible', 'tactile'];

test('every registered design variant has complete documentation', () => {
  for (const id of [...visualIds, ...physicalIds]) {
    const doc = getDesignVariantDoc(id);
    assert.ok(doc, `missing documentation for ${id}`);
    assert.ok(doc.label.length > 1, `${id} needs a label`);
    assert.ok(doc.summary.length > 20, `${id} needs a summary`);
    assert.ok(doc.definition.length > 30, `${id} needs a definition`);
    assert.ok(doc.construction.length >= 3, `${id} needs construction rules`);
    assert.ok(doc.motion.length > 15, `${id} needs motion guidance`);
    assert.ok(doc.bestFor.length >= 1, `${id} needs use cases`);
    assert.ok(doc.avoid.length >= 1, `${id} needs failure guidance`);
  }

  assert.equal(new Set(designVariantDocs.map((doc) => doc.id)).size, designVariantDocs.length);
});

test('official design systems expose primary references', () => {
  for (const id of ['material', 'fluent', 'carbon', 'ant', 'apple', 'spectrum', 'primer']) {
    const doc = getDesignVariantDoc(id);
    assert.ok(doc.references.length >= 1, `${id} needs an official reference`);
    assert.match(doc.references[0].url, /^https:\/\//);
  }
});

test('documentation routes render the registry and construction guidance', async () => {
  const [indexPage, detailPage, loader, card, home] = await Promise.all([
    readFile(path.join(projectRoot, 'src/routes/designs/+page.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/designs/[variant]/+page.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/designs/[variant]/+page.ts'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourceSpecimenCard.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/+page.svelte'), 'utf8')
  ]);

  assert.match(indexPage, /designVariantDocs/);
  assert.match(indexPage, /Design systems, visual styles, and interaction treatments/);
  assert.match(detailPage, /How it is designed/);
  assert.match(detailPage, /Common failures/);
  assert.match(detailPage, /Primary references/);
  assert.match(loader, /entries = \(\) => designVariantDocs/);
  assert.match(card, /href=\{`\$\{base\}\/designs\/\$\{selectedVariant/);
  assert.match(home, /href=\{`\$\{base\}\/designs\//);
});
