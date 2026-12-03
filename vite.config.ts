import { fileURLToPath, URL } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const htmlInput = (path: string): string => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  // Static multi-page build: nested product URLs resolve to their HTML entry, not an SPA fallback.
  appType: 'mpa',
  // React Fast Refresh instrumentation adds dev-only branches to every component.
  // Vitest transforms TSX itself, so the plugin is omitted in test runs.
  plugins: process.env.VITEST ? [tailwindcss()] : [react(), tailwindcss()],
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
