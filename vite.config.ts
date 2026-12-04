import { fileURLToPath, URL } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Connect, type Plugin } from 'vite';

const htmlInput = (path: string): string => fileURLToPath(new URL(path, import.meta.url));

/**
 * Canonical product URLs omit the trailing slash (`src/shared/config/site.ts`), while an MPA
 * serves each page from a directory index. Production hosts normally redirect, but Vite's dev and
 * preview servers return 404 for the extensionless form. This serves the directory index without
 * changing the canonical URL, so the language switcher works locally.
 */
const directoryIndexes: Readonly<Record<string, string>> = {
  '/products/walday': '/products/walday/index.html',
  '/products/walplay': '/products/walplay/index.html',
  '/es/products/walday': '/es/products/walday/index.html',
  '/es/products/walplay': '/es/products/walplay/index.html',
};

const rewriteDirectoryIndex: Connect.NextHandleFunction = (request, _response, next) => {
  const url = request.url;

  if (url === undefined) {
    next();
    return;
  }

  const queryIndex = url.indexOf('?');
  const pathname = queryIndex === -1 ? url : url.slice(0, queryIndex);
  const target = directoryIndexes[pathname];

  if (target !== undefined) {
    request.url = queryIndex === -1 ? target : `${target}${url.slice(queryIndex)}`;
  }

  next();
};

const mpaDirectoryIndex = (): Plugin => ({
  name: 'mpa-directory-index',
  configureServer(server) {
    server.middlewares.use(rewriteDirectoryIndex);
  },
  configurePreviewServer(server) {
    server.middlewares.use(rewriteDirectoryIndex);
  },
});

export default defineConfig({
  // Static multi-page build: nested product URLs resolve to their HTML entry, not an SPA fallback.
  appType: 'mpa',
  // React Fast Refresh instrumentation adds dev-only branches to every component.
  // Vitest transforms TSX itself, so the plugin is omitted in test runs.
  plugins: process.env.VITEST ? [tailwindcss()] : [react(), tailwindcss(), mpaDirectoryIndex()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: htmlInput('./index.html'),
        mainEs: htmlInput('./es/index.html'),
        walday: htmlInput('./products/walday/index.html'),
        waldayEs: htmlInput('./es/products/walday/index.html'),
        walplay: htmlInput('./products/walplay/index.html'),
        walplayEs: htmlInput('./es/products/walplay/index.html'),
        notFound: htmlInput('./404.html'),
        notFoundEs: htmlInput('./es/404.html'),
      },
    },
  },
});
