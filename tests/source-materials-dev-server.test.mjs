import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import test from 'node:test';
import { createServer } from 'vite';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const sourceMaterialsDirectory = path.join(projectRoot, 'docs', 'source-materials');

test('Vite serves every source-material HTML file as a raw JavaScript module', async (context) => {
  const server = await createServer({
    root: projectRoot,
    configFile: path.join(projectRoot, 'vite.config.ts'),
    logLevel: 'silent',
    server: {
      host: '127.0.0.1',
      port: 0,
      strictPort: false
    }
  });

  await server.listen();
  context.after(async () => {
    await server.close();
  });

  const address = server.httpServer?.address();
  assert.ok(address && typeof address === 'object', 'Vite did not expose a TCP address');

  const allowedDirectories = server.config.server.fs.allow.map((entry) => path.resolve(entry));
  assert.ok(
    allowedDirectories.includes(path.resolve(projectRoot)),
    `Vite fs.allow does not include the project root: ${projectRoot}`
  );

  const files = (await readdir(sourceMaterialsDirectory))
    .filter((file) => file.endsWith('.html'))
    .sort();

  assert.ok(files.length > 0, 'No HTML source materials were found');

  const origin = `http://127.0.0.1:${address.port}`;

  for (const file of files) {
    const moduleUrl = `${origin}/docs/source-materials/${encodeURIComponent(file)}?import&raw`;
    const response = await fetch(moduleUrl);
    const body = await response.text();
    const contentType = response.headers.get('content-type') ?? '';

    assert.equal(
      response.status,
      200,
      `${file} was not served successfully:\n${body.slice(0, 500)}`
    );
    assert.match(
      contentType,
      /(?:java|ecma)script/i,
      `${file} returned an invalid module MIME type: ${contentType}`
    );
    assert.match(body, /export\s+default/, `${file} was not transformed into a raw module`);
  }
});
