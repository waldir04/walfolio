import { fileURLToPath, URL } from 'node:url';

import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  // React Fast Refresh instrumentation adds dev-only branches to every component.
  // Vitest transforms TSX itself, so the plugin is omitted in test runs.
  plugins: process.env.VITEST ? [tailwindcss()] : [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
