import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { languages, pagePaths, renderPages } from './scripts/render.js';

const root = import.meta.dirname;

// Renders the localized HTML pages into the project root before Vite builds or serves them.
function localizedPages() {
  return {
    name: 'obol-localized-pages',
    async config() {
      await renderPages(root);
    },
    configureServer(server) {
      const sources = [resolve(root, 'locales'), resolve(root, 'templates')];
      server.watcher.add(sources);
      server.watcher.on('change', async file => {
        if (!sources.some(dir => resolve(file).startsWith(dir))) return;
        try {
          await renderPages(root);
          server.ws.send({ type: 'full-reload' });
        } catch (error) {
          server.config.logger.error(String(error?.stack ?? error));
        }
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [localizedPages()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pagePaths(languages).map(path => [path.replace(/\.html$/, ''), resolve(root, path)])),
    },
  },
});
