import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { ProductIdentity } from '@/entities/product';
import type { ProductDetailContent } from '../model/content';
import { pageMetadata } from '@/shared/config/site';
import { getMessage } from '@/shared/i18n/messages';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

import { ProductPage } from './ProductPage';

import {
  approvedArchitectureDiagram,
  categorizedTechnical,
  descriptiveProjectLink,
  fourScreenshots,
} from '@/test/fixtures/productRefinement';
import {
  approvedEvidence,
  publishedCatalog,
  waldayContentFixture,
  waldayProductFixture,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';

const messages = resolveMessages('en');

const pendingApproval = {
  status: 'pending' as const,
  approvalReference: null,
  notes: 'Test pending record',
};
const pendingCopy = { key: null, approval: pendingApproval };
const pendingContent: ProductDetailContent = {
  id: 'walday',
  editorialDescription: pendingCopy,
  problem: pendingCopy,
  audience: pendingCopy,
  overview: pendingCopy,
  processIntro: null,
  ecosystem: null,
  capabilities: [],
  architectureDiagram: null,
  technical: [],
  process: [],
  links: [],
  media: null,
  screenshots: [],
  gallerySequences: [],
  galleryPresentation: 'fit',
  metadata: pageMetadata.walday,
  approval: pendingApproval,
};

const sectionIds = (container: HTMLElement): string[] => {
  const main = container.querySelector('main');

  if (main === null) {
    throw new Error('Expected a main landmark');
  }

  return Array.from(main.querySelectorAll(':scope > section')).map((section) => section.id);
};

const renderWalday = (catalog?: readonly ProductIdentity[]) =>
  renderWithProviders(
    <ProductPage
      productId="walday"
      product={waldayProductFixture}
      content={waldayContentFixture}
      evidence={approvedEvidence}
      {...(catalog === undefined ? {} : { catalog })}
    />,
  );

describe('ProductPage', () => {
  it.each([
    ['walday', waldayProductFixture, waldayContentFixture],
    ['walplay', walplayProductFixture, walplayContentFixture],
  ] as const)('renders one banner, main, contentinfo, and H1 for %s', (_id, product, content) => {
    const { container } = renderWithProviders(
      <ProductPage
        product={product}
        content={content}
        evidence={approvedEvidence}
        productId={product.id}
      />,
    );

    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(container.querySelector('#introduction')).not.toBeNull();
    expect(container.querySelector('main #introduction')).not.toBeNull();
  });

  it('composes the approved regions in order for both products', () => {
    const walday = renderWalday();
    expect(sectionIds(walday.container)).toEqual([
      'introduction',
      'overview',
      'gallery',
      'features',
      'technical',
      'process',
      'links',
      'sibling',
    ]);
    walday.unmount();

    const walplay = renderWithProviders(
      <ProductPage
        productId="walplay"
        product={walplayProductFixture}
        content={walplayContentFixture}
        evidence={approvedEvidence}
      />,
    );
    expect(sectionIds(walplay.container)).toEqual([
      'introduction',
      'gallery',
      'features',
      'technical',
      'process',
      'links',
      'sibling',
    ]);
  });

  it('keeps heading levels sequential inside the page', () => {
    renderWalday();

    const levels = Array.from(screen.getByRole('main').querySelectorAll('h1, h2, h3')).map(
      (heading) => Number(heading.tagName[1]),
    );

    expect(levels[0]).toBe(1);
    levels.forEach((level, index) => {
      if (index > 0) {
        expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1);
      }
    });
  });

  it('omits every conditional region and heading when only pending content exists', () => {
    const { container } = renderWithProviders(
      <ProductPage productId="walday" product={waldayProductFixture} content={pendingContent} />,
    );

    expect(sectionIds(container)).toEqual(['introduction', 'sibling']);
    expect(container.querySelectorAll('#introduction h2')).toHaveLength(0);
    expect(within(screen.getByRole('main')).queryByText(/pending owner approval/i)).toBeNull();
  });

  it('renders sibling navigation only when the sibling is published', () => {
    const published = renderWalday(publishedCatalog);
    const sibling = published.container.querySelector('#sibling');

    expect(sibling).not.toBeNull();
    expect(sectionIds(published.container).at(-1)).toBe('sibling');

    if (sibling !== null) {
      expect(
        within(sibling as HTMLElement).getByRole('link', {
          name: `${getMessage(messages, 'product.siblingExplorePrefix')} ${getMessage(
            messages,
            'ecosystem.products.walplay.name',
          )}`,
        }),
      ).toHaveAttribute('href', '/products/walplay');
    }

    published.unmount();

    const unpublished = renderWalday(
      publishedCatalog.map((product) =>
        product.id === 'walplay' ? { ...product, publication: 'unpublished' as const } : product,
      ),
    );
    expect(unpublished.container.querySelector('#sibling')).toBeNull();
  });

  it('composes the complete refined fixture with one gallery and a distinct diagram', () => {
    const refinedContent = {
      ...waldayContentFixture,
      screenshots: fourScreenshots,
      gallerySequences: [],
      technical: categorizedTechnical,
      architectureDiagram: approvedArchitectureDiagram,
      links: [descriptiveProjectLink],
    };
    const { container } = renderWithProviders(
      <ProductPage
        productId="walday"
        product={waldayProductFixture}
        content={refinedContent}
        evidence={approvedEvidence}
      />,
    );

    expect(sectionIds(container)).toEqual([
      'introduction',
      'overview',
      'gallery',
      'features',
      'technical',
      'process',
      'links',
      'sibling',
    ]);

    const gallery = container.querySelector('#gallery');
    expect(gallery).not.toBeNull();
    expect(gallery?.querySelectorAll('[data-gallery-image]')).toHaveLength(4);
    expect(gallery?.querySelector('[role="group"]')).toBeNull();
    expect(container.querySelectorAll('#gallery')).toHaveLength(1);

    expect(
      container.querySelector('[data-architecture-diagram="walday-architecture"]'),
    ).not.toBeNull();
    expect(container.querySelector('#technical')?.textContent).toContain(
      getMessage(messages, 'product.technicalKinds.stack'),
    );
  });

  it('renders the editorial introduction labels and never repeats The Challenge in Technical', () => {
    const { container } = renderWalday();
    const introduction = container.querySelector('#introduction');
    const technical = container.querySelector('#technical');

    expect(introduction).not.toBeNull();
    expect(technical).not.toBeNull();

    if (introduction === null || technical === null) {
      return;
    }

    const intro = within(introduction as HTMLElement);
    expect(intro.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(
      intro.getByRole('heading', {
        level: 2,
        name: getMessage(messages, 'product.challengeHeading'),
      }),
    ).toBeInTheDocument();
    expect(
      intro.getByRole('heading', {
        level: 2,
        name: getMessage(messages, 'product.audienceHeading'),
      }),
    ).toBeInTheDocument();
    expect(introduction.querySelector('a[href] svg')).not.toBeNull();
    expect(
      within(technical as HTMLElement).queryByText(
        getMessage(messages, 'product.challengeHeading'),
      ),
    ).toBeNull();
  });

  it('renders no demo action when only a source link is approved', () => {
    const { container } = renderWalday();
    const links = container.querySelector('#links');

    expect(links).not.toBeNull();

    if (links !== null) {
      const scope = within(links as HTMLElement);
      const source = scope.getByRole('link', { name: /GitHub/ });

      expect(source).toHaveAttribute('data-project-link-card');
      expect(source).toHaveAttribute('href', 'https://example.test/walday/source');
      expect(scope.queryByText(getMessage(messages, 'product.linkKinds.demo'))).toBeNull();
      expect(scope.queryAllByRole('link')).toHaveLength(1);
    }
  });
});
