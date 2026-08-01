import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { Window } from 'happy-dom';
import {
  atlasPreviewRuntime,
  createInteractivePreviewDocument
} from '../src/routes/_atlas/interactive-preview.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const sourceDirectory = path.join(projectRoot, 'docs', 'source-materials');

function runtimeConfig(overrides = {}) {
  return {
    immediate: true,
    itemSelector: '.card',
    itemIndex: 1,
    previewSelectors: ['.stage'],
    removeSelectors: [],
    sourceFile: 'test-source.html',
    ...overrides
  };
}

async function flushInteractions(window) {
  await Promise.resolve();
  await new Promise((resolve) => window.setTimeout(resolve, 0));
}

test('interactive preview preserves source scripts and appends its runtime after them', () => {
  const sourceScript = 'window.__sourceInteractionInitialized = true;';
  const source = `<!doctype html><html><head><title>Test</title></head><body><article class="card"><div class="stage"><button>Run</button></div></article><script>${sourceScript}</script></body></html>`;

  const preview = createInteractivePreviewDocument(source, runtimeConfig({ itemIndex: 0 }));

  assert.match(preview, /data-atlas-preview-style/);
  assert.match(preview, /data-atlas-preview-runtime/);
  assert.ok(preview.includes(sourceScript), 'The original source script was removed');
  assert.ok(
    preview.indexOf(sourceScript) < preview.indexOf('data-atlas-preview-runtime'),
    'The atlas runtime must execute after the source scripts register their interactions'
  );
});

test('generated srcdoc executes source behavior before isolating the widget', async () => {
  const window = new Window({
    url: 'http://localhost/',
    settings: { disableJavaScriptEvaluation: false }
  });
  const source = `<!doctype html>
    <html>
      <head><title>Executable source</title></head>
      <body>
        <header>Source controls</header>
        <article class="card"><div class="stage"><button>Other</button></div></article>
        <article class="card"><div class="stage"><button id="live-button">Run</button></div></article>
        <script>
          document.querySelector('#live-button').addEventListener('click', () => {
            document.querySelector('#live-button').dataset.sourceRan = 'true';
          });
        <\/script>
      </body>
    </html>`;

  const preview = createInteractivePreviewDocument(source, runtimeConfig());
  window.document.write(preview);
  window.document.close();

  // happy-dom parses document.write() markup but intentionally does not execute
  // parser-inserted scripts. Evaluate them in DOM order to model browser parsing.
  for (const script of window.document.querySelectorAll('script:not([src])')) {
    window.eval(script.textContent ?? '');
  }

  window.dispatchEvent(new window.Event('load'));
  await new Promise((resolve) => window.setTimeout(resolve, 40));

  const button = window.document.querySelector('#live-button');
  assert.ok(button, 'The selected widget was not retained');
  button.click();
  await flushInteractions(window);

  assert.equal(button.dataset.sourceRan, 'true');
  assert.equal(window.document.documentElement.dataset.atlasReady, 'true');
  assert.equal(window.document.querySelector('header'), null);

  await window.happyDOM.abort();
});

test('every source-material script is retained in generated interactive previews', async () => {
  const files = (await readdir(sourceDirectory)).filter((file) => file.endsWith('.html')).sort();
  assert.ok(files.length > 0);

  for (const file of files) {
    const source = await readFile(path.join(sourceDirectory, file), 'utf8');
    const scripts = [...source.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map((match) => match[1]);
    const preview = createInteractivePreviewDocument(source, runtimeConfig({
      itemIndex: 0,
      sourceFile: file
    }));

    for (const script of scripts) {
      const distinctivePart = script.trim().slice(0, 160);
      if (distinctivePart) {
        assert.ok(
          preview.includes(distinctivePart),
          `${file}: an original interaction script was not retained`
        );
      }
    }
  }
});

test('runtime isolates one widget while retaining existing source event listeners', async () => {
  const window = new Window({ url: 'http://localhost/' });
  const { document } = window;
  document.body.innerHTML = `
    <header id="library-header">Library controls</header>
    <main>
      <article class="card" id="first-card"><div class="stage"><button>First</button></div></article>
      <article class="card" id="selected-card">
        <h2>Metadata</h2>
        <div class="stage">
          <button id="source-button" aria-pressed="false">Toggle</button>
          <div id="initially-hidden" hidden>Hidden state</div>
        </div>
      </article>
    </main>
    <div class="toast" role="status">Ready</div>
  `;

  const button = document.querySelector('#source-button');
  let sourceClickCount = 0;
  button.addEventListener('click', () => {
    sourceClickCount += 1;
  });

  atlasPreviewRuntime(document, window, runtimeConfig());
  button.click();
  await flushInteractions(window);

  assert.equal(sourceClickCount, 1, 'Moving/isolation must not discard source event listeners');
  assert.equal(button.getAttribute('aria-pressed'), 'true', 'Semantic fallback should toggle an otherwise static pressed button');
  assert.equal(document.querySelector('#library-header'), null);
  assert.equal(document.querySelector('#first-card'), null);
  assert.ok(document.querySelector('#selected-card')?.isConnected);
  assert.ok(document.querySelector('.toast')?.isConnected, 'Status surfaces must remain available to source handlers');
  assert.equal(document.querySelector('#initially-hidden')?.hasAttribute('hidden'), true, 'Initial widget state must not be forced open');
  assert.equal(document.documentElement.dataset.atlasReady, 'true');

  await window.happyDOM.abort();
});

test('semantic fallback does not double-toggle state already handled by source JavaScript', async () => {
  const window = new Window({ url: 'http://localhost/' });
  const { document } = window;
  document.body.innerHTML = `
    <article class="card">
      <div class="stage"><button id="toggle" aria-pressed="false">Toggle</button></div>
    </article>
  `;

  const button = document.querySelector('#toggle');
  button.addEventListener('click', () => {
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  });

  atlasPreviewRuntime(document, window, runtimeConfig({ itemIndex: 0 }));
  button.click();
  await flushInteractions(window);

  assert.equal(button.getAttribute('aria-pressed'), 'true');
  await window.happyDOM.abort();
});

test('semantic fallback operates disclosure regions and fallback popovers', async () => {
  const window = new Window({ url: 'http://localhost/' });
  const { document } = window;
  document.body.innerHTML = `
    <article class="card">
      <div class="stage">
        <button id="disclosure" aria-expanded="false" aria-controls="panel">Details</button>
        <div id="panel" hidden inert>Panel content</div>
        <button id="popover-trigger" popovertarget="menu">Menu</button>
      </div>
      <div id="menu" popover hidden>Popover content</div>
    </article>
  `;

  atlasPreviewRuntime(document, window, runtimeConfig({ itemIndex: 0 }));

  const disclosure = document.querySelector('#disclosure');
  const panel = document.querySelector('#panel');
  disclosure.click();
  await flushInteractions(window);

  assert.equal(disclosure.getAttribute('aria-expanded'), 'true');
  assert.equal(panel.hasAttribute('hidden'), false);
  assert.equal(panel.hasAttribute('inert'), false);

  const trigger = document.querySelector('#popover-trigger');
  const popover = document.querySelector('#menu');
  if (typeof trigger.showPopover !== 'function') {
    trigger.click();
    await flushInteractions(window);
    assert.equal(popover.hasAttribute('data-atlas-popover-open'), true);
    assert.equal(popover.hasAttribute('hidden'), false);
  }

  await window.happyDOM.abort();
});

test('preview iframe explicitly permits source scripts and fits the isolated specimen', async () => {
  const component = await readFile(
    path.join(projectRoot, 'src', 'routes', '_atlas', 'SourcePreviewFrame.svelte'),
    'utf8'
  );

  assert.match(component, /sandbox="[^"]*allow-scripts[^"]*"/);
  assert.match(component, /allow="clipboard-write"/);
  assert.match(component, /ResizeObserver/);
  assert.match(component, /MutationObserver/);
  assert.match(component, /\[data-atlas-item\], \[data-atlas-preview\], \[data-atlas-shell\]/);
  assert.doesNotMatch(component, /style=\{`min-height:\$\{height\}px`\}/);
  assert.doesNotMatch(component, /Math\.max\(documentHeight, height\)/);
});

test('interactive preview document does not force viewport-height content', () => {
  const source = '<!doctype html><html><body><article class="card"><div class="stage">Content</div></article></body></html>';
  const preview = createInteractivePreviewDocument(source, runtimeConfig({ itemIndex: 0 }));

  assert.match(preview, /min-height: 0 !important/);
  assert.match(preview, /body\.atlas-preview-body \{[\s\S]*display: block !important/);
  assert.doesNotMatch(preview, /min-height: 100% !important/);
  assert.doesNotMatch(preview, /place-items: center !important/);
});
