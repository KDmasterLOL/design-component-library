import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

const projectRoot = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  plugins: [tailwindcss(), sveltekit()],
  server: {
    fs: {
      // The atlas imports raw HTML from docs/source-materials at runtime.
      // SvelteKit narrows Vite's default allow list to source directories,
      // so explicitly permit this project root, including docs/.
      allow: [projectRoot]
    }
  }
});
