import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { renderWithProviders } from '@/test/render';

const modules = import.meta.glob<string>('../**/*.{ts,tsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const isProductionModule = (path: string): boolean =>
  !path.endsWith('.test.ts') &&
  !path.endsWith('.test.tsx') &&
  !path.includes('/test/') &&
  !path.includes('/preview/') &&
  !path.endsWith('/i18n/en.ts') &&
  !path.endsWith('/i18n/es.ts');

const productionModules = Object.entries(modules).filter(([path]) => isProductionModule(path));

describe('production gating', () => {
  it('never imports the preview graph or test fixtures from production modules', () => {
    expect(productionModules.length).toBeGreaterThan(0);

    for (const [path, source] of productionModules) {
      expect(source, `${path} imports the preview graph`).not.toMatch(
        /\b(?:from|import)\s*\(?\s*['"][^'"]*(?:@\/preview|src\/preview|\/preview\/)[^'"]*['"]/,
      );
      expect(source, `${path} imports test fixtures`).not.toMatch(
        /test\/fixtures|@\/test\/fixtures/,
      );
    }
  });

  it('renders no review-only pending marker or preview asset in production', () => {
    const { container } = renderWithProviders(<App />);

    expect(container.querySelectorAll('[data-pending-content]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-review-availability]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-preview-asset]')).toHaveLength(0);
    expect(container.querySelectorAll('[data-preview-asset-blocked]')).toHaveLength(0);
  });

  it('passes no production pending ids to the resolved home view', () => {
    const homeEntry = Object.entries(modules).find(([path]) =>
      path.endsWith('pages/home/ui/HomePage.tsx'),
    );
    const homeSource = homeEntry?.[1];

    expect(homeSource, 'missing HomePage source').toBeDefined();
    expect(homeSource).not.toContain('PendingContent');
    expect(homeSource).toMatch(/pendingIds:\s*\[\]/);
    expect(homeSource).toContain('toProductViews(productEntries, messages, assets)');
  });

  it('keeps production product views free of the review availability marker', () => {
    const { container } = renderWithProviders(<App />);
    const ecosystem = container.querySelector('#ecosystem');

    expect(ecosystem?.querySelector('[data-review-availability]')).toBeNull();
    expect(ecosystem?.querySelectorAll('[data-detail-action="pending"]')).toHaveLength(2);
  });
});
