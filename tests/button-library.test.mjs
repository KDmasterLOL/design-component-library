import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Window } from 'happy-dom';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const sourcePath = path.join(
  projectRoot,
  'docs',
  'source-materials',
  'button-design-library.html'
);

async function loadButtonLibrary() {
  const source = await readFile(sourcePath, 'utf8');
  const window = new Window({ url: 'http://localhost/' });
  window.document.write(source);
  window.document.close();

  for (const script of window.document.querySelectorAll('script:not([src])')) {
    window.eval(script.textContent ?? '');
  }

  return { source, window, document: window.document };
}

test('button atlas exposes forty-four patterns including researched physical controls', async () => {
  const { source, window, document } = await loadButtonLibrary();

  assert.equal(document.querySelectorAll('article.card').length, 44);
  assert.match(source, /44 patterns/);
  assert.ok(document.querySelector('.filter[data-filter="physical"]'));
  assert.ok(document.querySelector('.elevator-panel'));
  assert.ok(document.querySelector('.key-rocker'));
  assert.ok(document.querySelector('.vehicle-switch'));
  assert.ok(document.querySelector('.euro-rocker'));
  assert.ok(document.querySelector('.vandal-panel'));
  assert.ok(document.querySelector('.membrane-pad'));
  assert.ok(document.querySelector('.pendant'));
  assert.ok(document.querySelector('.shutter-control'));

  await window.happyDOM.abort();
});

test('physical call buttons latch and exclusive rockers maintain one active direction', async () => {
  const { window, document } = await loadButtonLibrary();

  const elevatorUp = document.querySelector('.elevator-call');
  elevatorUp.click();
  assert.equal(elevatorUp.getAttribute('aria-pressed'), 'true');
  elevatorUp.click();
  assert.equal(elevatorUp.getAttribute('aria-pressed'), 'false');

  const [rockerUp, rockerDown] = document.querySelectorAll('.euro-rocker button');
  rockerUp.click();
  assert.equal(rockerUp.getAttribute('aria-pressed'), 'true');
  assert.equal(rockerDown.getAttribute('aria-pressed'), 'false');

  rockerDown.click();
  assert.equal(rockerUp.getAttribute('aria-pressed'), 'false');
  assert.equal(rockerDown.getAttribute('aria-pressed'), 'true');

  await window.happyDOM.abort();
});

test('momentary physical controls expose pressed state only while actuated', async () => {
  const { window, document } = await loadButtonLibrary();
  const button = document.querySelector('.key-rocker button');

  button.dispatchEvent(new window.Event('pointerdown', { bubbles: true }));
  assert.equal(button.hasAttribute('data-active'), true);

  button.dispatchEvent(new window.Event('pointerup', { bubbles: true }));
  assert.equal(button.hasAttribute('data-active'), false);

  button.dispatchEvent(new window.KeyboardEvent('keydown', { key: ' ', bubbles: true }));
  assert.equal(button.hasAttribute('data-active'), true);

  button.dispatchEvent(new window.KeyboardEvent('keyup', { key: ' ', bubbles: true }));
  assert.equal(button.hasAttribute('data-active'), false);

  await window.happyDOM.abort();
});
