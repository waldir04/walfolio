import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { ProductPage } from '@/pages/product';
import { resolveProductionPageView } from '@/pages/product/model/pageView';
import { resolveMessages } from '@/shared/i18n/es';
import {
  approvedEvidence,
  publishedCatalog,
  waldayContentFixture,
  waldayProductFixture,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';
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
    expect(homeSource).not.toContain('pendingIds');
    expect(homeSource).toMatch(/toProductViews\(productEntries, messages, assets, locale\)/);
  });

  it('keeps production product views free of the review availability marker', () => {
    const { container } = renderWithProviders(<App />);
    const ecosystem = container.querySelector('#ecosystem');

    expect(ecosystem?.querySelector('[data-review-availability]')).toBeNull();
    expect(ecosystem?.querySelectorAll('[data-detail-action="pending"]')).toHaveLength(0);
    expect(ecosystem?.querySelectorAll('article a[href]')).toHaveLength(2);
  });
});

describe('production product gating', () => {
  const messages = resolveMessages('en');

  it('omits the gallery when screenshots are unapproved, unredacted, or missing rights', () => {
    const unapprovedShots = {
      ...waldayContentFixture,
      screenshots: waldayContentFixture.screenshots.map((item) => ({
        ...item,
        approval: { status: 'pending' as const, approvalReference: null, notes: 'WLD-SHOT' },
      })),
    };
    const view = resolveProductionPageView({
      messages,
      productId: 'walday',
      product: waldayProductFixture,
      content: unapprovedShots,
      evidence: approvedEvidence,
    });
    const { container } = renderWithProviders(<ProductPage view={view} />);

    expect(container.querySelector('#gallery')).toBeNull();
    expect(container.querySelector('[data-gallery-image]')).toBeNull();
  });

  it('renders no link row for an unapproved or unverified destination', () => {
    const unapprovedLinks = {
      ...waldayContentFixture,
      links: waldayContentFixture.links.map((link) => ({
        ...link,
        approval: { status: 'pending' as const, approvalReference: null, notes: 'WLD-08' },
      })),
    };
    const view = resolveProductionPageView({
      messages,
      productId: 'walday',
      product: waldayProductFixture,
      content: unapprovedLinks,
      evidence: approvedEvidence,
    });
    const { container } = renderWithProviders(<ProductPage view={view} />);

    expect(container.querySelector('#links')).toBeNull();
    expect(container.querySelector('[data-link-example]')).toBeNull();
  });

  it('conveys status, capability state, and link destination in text, not color alone', () => {
    const view = resolveProductionPageView({
      messages,
      productId: 'walday',
      product: waldayProductFixture,
      content: waldayContentFixture,
      evidence: approvedEvidence,
    });
    const { container } = renderWithProviders(<ProductPage view={view} />);

    expect(container.textContent).toContain('Implemented');
    expect(container.textContent).toContain('Planned');
    expect(container.querySelector('[data-project-link-card]')).not.toBeNull();
    expect(container.querySelector('[data-review-status]')).toBeNull();
  });

  it('enables Source and Demo independently and hides each unavailable kind', () => {
    const both = {
      ...waldayContentFixture,
      links: [
        ...waldayContentFixture.links,
        {
          id: 'walday-link-demo',
          kind: 'demo' as const,
          labelKey: 'product.linkKinds.demo' as const,
          href: 'https://example.test/walday/demo',
          external: true,
          newContext: true,
          lastVerified: '2026-11-30',
          approval: { status: 'approved' as const, approvalReference: 'WLD-DEMO', notes: null },
        },
      ],
    };
    const bothView = resolveProductionPageView({
      messages,
      productId: 'walday',
      product: waldayProductFixture,
      content: both,
      evidence: approvedEvidence,
    });

    expect(bothView.links.filter((row) => row.status === 'link')).toHaveLength(2);

    const sourceOnly = {
      ...both,
      links: both.links.map((link) =>
        link.kind === 'demo'
          ? {
              ...link,
              approval: { status: 'pending' as const, approvalReference: null, notes: 'x' },
            }
          : link,
      ),
    };
    const sourceView = resolveProductionPageView({
      messages,
      productId: 'walday',
      product: waldayProductFixture,
      content: sourceOnly,
      evidence: approvedEvidence,
    });

    expect(sourceView.links.filter((row) => row.status === 'link')).toHaveLength(1);
  });

  it('hides unapproved, unverified, and empty-href destinations', () => {
    const variants = [
      { approval: { status: 'pending' as const, approvalReference: null, notes: 'x' } },
      { lastVerified: null },
      { href: '' },
    ];

    for (const variant of variants) {
      const content = {
        ...walplayContentFixture,
        links: walplayContentFixture.links.map((link) => ({ ...link, ...variant })),
      };
      const view = resolveProductionPageView({
        messages,
        productId: 'walplay',
        content,
        evidence: approvedEvidence,
      });

      expect(view.links).toEqual([]);
    }
  });

  it('exposes the sibling only when it is published', () => {
    const unpublished = resolveProductionPageView({
      messages,
      productId: 'walday',
      product: waldayProductFixture,
      content: waldayContentFixture,
      evidence: approvedEvidence,
      catalog: [waldayProductFixture, { ...walplayProductFixture, publication: 'unpublished' }],
    });

    expect(unpublished.sibling).toBeNull();

    const published = resolveProductionPageView({
      messages,
      productId: 'walday',
      product: waldayProductFixture,
      content: waldayContentFixture,
      evidence: approvedEvidence,
      catalog: publishedCatalog,
    });

    expect(published.sibling?.label).toBe('Explore Walplay');
    expect(published.sibling?.href).toBe('/products/walplay');
  });
});
