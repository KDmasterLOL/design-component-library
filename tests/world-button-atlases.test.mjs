import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Window } from 'happy-dom';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const sourceDirectory = path.join(projectRoot, 'docs', 'source-materials');

async function loadAtlas(fileName) {
  const html = await readFile(path.join(sourceDirectory, fileName), 'utf8');
  const window = new Window({
    url: 'http://localhost/',
    settings: { disableJavaScriptEvaluation: false }
  });

  window.document.write(html);
  window.document.close();

  // happy-dom parses parser-inserted scripts without executing them.
  for (const script of window.document.querySelectorAll('script:not([src])')) {
    window.eval(script.textContent ?? '');
  }

  return window;
}

async function flush(window) {
  await Promise.resolve();
  await new Promise((resolve) => window.setTimeout(resolve, 0));
}

test('world button atlases expose the complete generated catalogs', async () => {
  const expectations = [
    ['button-placement-pattern-library.html', 32],
    ['controller-physical-button-library.html', 42]
  ];

  for (const [fileName, expectedCount] of expectations) {
    const window = await loadAtlas(fileName);
    const cards = [...window.document.querySelectorAll('article.card')];

    assert.equal(cards.length, expectedCount, `${fileName} generated an unexpected card count`);
    assert.ok(cards.every((card) => card.dataset.tags?.trim()), `${fileName} contains an untagged card`);
    assert.ok(cards.every((card) => card.querySelector('.stage button')), `${fileName} contains a preview without a button`);

    await window.happyDOM.abort();
  }
});

test('placement atlas supports expandable, toggle and exclusive arrangements', async () => {
  const window = await loadAtlas('button-placement-pattern-library.html');
  const { document } = window;

  const speedDial = [...document.querySelectorAll('article.card')]
    .find((card) => card.dataset.name === 'Expandable speed dial');
  const dialRoot = speedDial.querySelector('.speed-dial');
  speedDial.querySelector('.dial-toggle').click();
  await flush(window);
  assert.equal(dialRoot.hasAttribute('data-open'), true);

  const chipCard = [...document.querySelectorAll('article.card')]
    .find((card) => card.dataset.name === 'Filter chip row');
  const chip = chipCard.querySelector('.chip');
  chip.click();
  await flush(window);
  assert.equal(chip.getAttribute('aria-pressed'), 'true');

  const segmentedCard = [...document.querySelectorAll('article.card')]
    .find((card) => card.dataset.name === 'Segmented toolbar');
  const segmentedButtons = segmentedCard.querySelectorAll('.segmented button');
  segmentedButtons[1].click();
  await flush(window);
  assert.equal(segmentedButtons[0].getAttribute('aria-pressed'), 'false');
  assert.equal(segmentedButtons[1].getAttribute('aria-pressed'), 'true');

  await window.happyDOM.abort();
});

test('physical atlas models momentary, latching, exclusive and rotary controls', async () => {
  const window = await loadAtlas('controller-physical-button-library.html');
  const { document } = window;

  const momentary = document.querySelector('[data-name="Digital direction pad"] [data-momentary]');
  momentary.dispatchEvent(new window.PointerEvent('pointerdown', { bubbles: true }));
  assert.equal(momentary.hasAttribute('data-active'), true);
  momentary.dispatchEvent(new window.PointerEvent('pointerup', { bubbles: true }));
  assert.equal(momentary.hasAttribute('data-active'), false);

  const elevatorButtons = document.querySelectorAll('[data-name="Elevator hall calls"] [aria-pressed]');
  elevatorButtons[0].click();
  await flush(window);
  assert.equal(elevatorButtons[0].getAttribute('aria-pressed'), 'true');
  elevatorButtons[1].click();
  await flush(window);
  assert.equal(elevatorButtons[0].getAttribute('aria-pressed'), 'false');
  assert.equal(elevatorButtons[1].getAttribute('aria-pressed'), 'true');

  const emergencyStop = document.querySelector('[data-name="Emergency stop"] [aria-pressed]');
  emergencyStop.click();
  await flush(window);
  assert.equal(emergencyStop.getAttribute('aria-pressed'), 'true');

  const selector = document.querySelector('[data-name="Three-position selector"] [data-positions]');
  selector.click();
  await flush(window);
  assert.equal(selector.dataset.index, '1');
  assert.match(selector.getAttribute('style') ?? '', /--rotation:\s*0deg/);

  await window.happyDOM.abort();
});

