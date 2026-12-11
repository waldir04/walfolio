import { defineConfig, mergeConfig } from 'vitest/config';

import viteConfig from './vite.config';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      css: true,
      setupFiles: ['./src/test/setup.ts'],
      coverage: {
        provider: 'v8',
        // AST-based remapping avoids phantom branch ranges that V8 reports for JSX output.
        experimentalAstAwareRemapping: true,
        include: ['src/**/*.{ts,tsx}'],
        exclude: ['src/**/*.test.{ts,tsx}', 'src/test/**', 'src/main.tsx', 'src/entries/**'],
        thresholds: {
          lines: 80,
          statements: 80,
          functions: 80,
          branches: 80,
        },
      },
    },
  }),
);
