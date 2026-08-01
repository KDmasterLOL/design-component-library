import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Window } from 'happy-dom';
import {
  COMPONENT_AVAILABILITY_STYLE,
  createAvailabilityController
} from '../src/routes/_atlas/component-availability.js';
import {
  isAvailabilityOnlySpecimen,
  isAvailabilityStateTag,
  supportsAvailability
} from '../src/routes/_atlas/component-variants.js';
import { createInteractivePreviewDocument } from '../src/routes/_atlas/interactive-preview.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));

test('availability is offered only to component families where it is meaningful', () => {
  for (const family of ['button', 'placement', 'disclosure', 'embed', 'link', 'popover']) {
    assert.equal(supportsAvailability({ family, title: 'Example component' }), true, family);
  }

  for (const family of ['physical', 'code', 'heading', 'divider', 'inline-code', 'line']) {
    assert.equal(supportsAvailability({ family, title: 'Example component' }), false, family);
  }

  assert.equal(supportsAvailability({ family: 'button', title: 'Decorative ornament' }), false);
});

test('unavailable and disabled are states rather than tags or standalone specimens', () => {
  for (const tag of ['Disabled', 'Unavailable', 'Not available', 'Disabled state']) {
    assert.equal(isAvailabilityStateTag(tag), true, tag);
  }

  assert.equal(isAvailabilityStateTag('Button'), false);
  assert.equal(isAvailabilityStateTag('Momentary'), false);
  assert.equal(isAvailabilityOnlySpecimen('Disabled secondary button'), true);
  assert.equal(isAvailabilityOnlySpecimen('Media unavailable state'), true);
  assert.equal(isAvailabilityOnlySpecimen('Primary action'), false);
});

test('availability controller disables semantics and restores original attributes', async () => {
  const window = new Window({ url: 'http://localhost/' });
  const { document } = window;
  document.body.innerHTML = `
    <section data-atlas-preview>
      <button id="action">Run</button>
      <a id="link" href="/details" tabindex="2">Details</a>
      <input id="originally-disabled" disabled value="fixed">
      <div id="custom" role="button" aria-disabled="false" tabindex="0">Custom</div>
    </section>
  `;

  const controller = createAvailabilityController();
  const root = document.querySelector('[data-atlas-preview]');
  const action = document.querySelector('#action');
  const link = document.querySelector('#link');
  const original = document.querySelector('#originally-disabled');
  const custom = document.querySelector('#custom');

  controller.apply(document, true);

  assert.equal(document.documentElement.dataset.atlasAvailability, 'unavailable');
  assert.equal(root.hasAttribute('aria-disabled'), false);
  assert.equal(root.hasAttribute('inert'), false);
  assert.equal(action.disabled, true);
  assert.equal(action.getAttribute('aria-disabled'), 'true');
  assert.equal(action.getAttribute('tabindex'), '-1');
  assert.equal(link.getAttribute('aria-disabled'), 'true');
  assert.equal(link.getAttribute('tabindex'), '-1');
  assert.equal(custom.getAttribute('aria-disabled'), 'true');
  assert.equal(original.disabled, true);

  controller.apply(document, false);

  assert.equal(document.documentElement.dataset.atlasAvailability, 'available');
  assert.equal(root.hasAttribute('aria-disabled'), false);
  assert.equal(root.hasAttribute('inert'), false);
  assert.equal(action.disabled, false);
  assert.equal(action.hasAttribute('aria-disabled'), false);
  assert.equal(action.hasAttribute('tabindex'), false);
  assert.equal(link.getAttribute('href'), '/details');
  assert.equal(link.getAttribute('tabindex'), '2');
  assert.equal(custom.getAttribute('aria-disabled'), 'false');
  assert.equal(custom.getAttribute('tabindex'), '0');
  assert.equal(original.disabled, true, 'an originally disabled control must remain disabled');

  await window.happyDOM.abort();
});

test('availability visual treatment is family-specific', () => {
  assert.match(COMPONENT_AVAILABILITY_STYLE, /data-atlas-family="button"/);
  assert.match(COMPONENT_AVAILABILITY_STYLE, /data-atlas-family="link"/);
  assert.match(COMPONENT_AVAILABILITY_STYLE, /data-atlas-family="embed"/);
  assert.match(COMPONENT_AVAILABILITY_STYLE, /data-atlas-variant="material"/);
  assert.match(COMPONENT_AVAILABILITY_STYLE, /data-atlas-variant="neo-brutal"/);
  assert.match(COMPONENT_AVAILABILITY_STYLE, /data-atlas-variant="glass"/);
  assert.match(COMPONENT_AVAILABILITY_STYLE, /content: "Unavailable"/);
  assert.doesNotMatch(COMPONENT_AVAILABILITY_STYLE, /body\.atlas-preview-body::before/);
  assert.doesNotMatch(COMPONENT_AVAILABILITY_STYLE, /\[data-atlas-preview\]::after/);
  assert.doesNotMatch(COMPONENT_AVAILABILITY_STYLE, /grayscale\(/);
  assert.doesNotMatch(COMPONENT_AVAILABILITY_STYLE, /data-atlas-family="physical"/);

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

  assert.match(preview, /data-atlas-availability="unavailable"/);
  assert.match(preview, /data-atlas-state-disabled/);
});

test('availability selector is local to each specimen card', async () => {
  const [card, frame, extractor] = await Promise.all([
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourceSpecimenCard.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/SourcePreviewFrame.svelte'), 'utf8'),
    readFile(path.join(projectRoot, 'src/routes/_atlas/source-atlas.ts'), 'utf8')
  ]);

  assert.match(card, /specimen\.supportsAvailability/);
  assert.match(card, /role="switch"/);
  assert.match(card, /Availability state/);
  assert.match(card, /\{unavailable\}/);
  assert.match(frame, /createAvailabilityController/);
  assert.match(frame, /atlas:availabilitychange/);
  assert.match(frame, /closest\('\[data-atlas-state-disabled\]'\)/);
  assert.doesNotMatch(frame, /closest\('\[data-atlas-preview\]'\)/);
  assert.match(extractor, /isAvailabilityOnlySpecimen/);
  assert.match(extractor, /isAvailabilityStateTag/);
});
