import { fireEvent, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { NotFoundPage } from '@/pages/not-found';
import { ProductPage } from '@/pages/product';
import { VideoIntroductionsSection } from '@/pages/home/ui/sections/VideoIntroductionsSection';
import { AboutSection } from '@/pages/home/ui/sections/AboutSection';
import { EcosystemSection } from '@/pages/home/ui/sections/EcosystemSection';
import { ExperienceSection } from '@/pages/home/ui/sections/ExperienceSection';
import { SkillsSection } from '@/pages/home/ui/sections/SkillsSection';
import { toEmployerViews, type ProductView } from '@/pages/home/model/presenters';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { previewCatalogues } from '@/preview/i18n';
import { PreviewProductPage } from '@/preview/ui/PreviewProductPage';
import { approvedExperienceEmployers } from '@/test/fixtures/experience';
import { fixtureVideoSectionView } from '@/test/fixtures/videoIntroductions';
import { renderWithProviders } from '@/test/render';
import { runAxe } from '@/test/axe';

import {
  approvedEvidence,
  waldayContentFixture,
  waldayProductFixture,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';

describe('page accessibility', () => {
  it('has no axe violations over the complete page', async () => {
    const { container } = renderWithProviders(<App />);

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeInTheDocument();

    const life = document.getElementById('life');

    expect(life).not.toBeNull();
    expect(life?.querySelectorAll('h2')).toHaveLength(1);
    expect(life?.querySelector('h2')).toHaveAttribute('id', 'life-heading');
  });

  it('exposes the primary navigation destinations without duplicates', () => {
    renderWithProviders(<App />);

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const labels = Array.from(nav.querySelectorAll('a[href^="#"]')).map((anchor) =>
      anchor.textContent?.trim(),
    );

    expect(labels).toEqual([
      'Walfolio',
      'About Me',
      'Skills & Capabilities',
      'Professional Experience',
      'Wal Ecosystem',
      'Contact',
    ]);
  });

  it('keeps the language switcher outside the primary navigation', () => {
    renderWithProviders(<App />);

    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const switcher = screen.getByRole('group', { name: 'Language' });

    expect(nav.contains(switcher)).toBe(false);
  });
});

describe('video introductions accessibility', () => {
  it('has no critical or serious axe violations in the published section', async () => {
    const { container } = renderWithProviders(
      <VideoIntroductionsSection view={fixtureVideoSectionView} />,
    );

    const results = await runAxe(container);
    const criticalOrSerious = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );

    expect(criticalOrSerious).toEqual([]);
    expect(screen.getByRole('group', { name: 'Fixture language group' })).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(screen.getByLabelText('Fixture introduction video — English')).toBeInTheDocument();
  });
});

describe('home page refinement accessibility', () => {
  it('has no axe violations in the open mobile overlay', async () => {
    renderWithProviders(<App />);

    const trigger = screen.getByRole('button', { name: 'Open menu' });
    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Main menu' });
    const results = await runAxe(dialog);

    expect(results.violations).toEqual([]);
    expect(dialog.querySelector('[data-menu-backdrop="true"]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    expect(dialog.querySelector('[data-menu-panel="true"]')).not.toBeNull();
    expect(dialog).toHaveAttribute('data-menu-phase', 'opening');
    expect(dialog.querySelectorAll('ul a')).toHaveLength(4);
    expect(dialog.querySelectorAll('[role="group"][aria-label="Language"]')).toHaveLength(1);
    expect(screen.getAllByRole('button', { name: 'Close menu' })).toHaveLength(1);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(trigger).toHaveAttribute('aria-hidden', 'true');
    expect(dialog.querySelector('[data-flag="us"]')).not.toBeNull();
    expect(dialog.querySelector('[data-flag="es"]')).not.toBeNull();
    expect(dialog.textContent).not.toContain('Walfolio');
    expect(document.querySelectorAll('button[aria-label="Open menu"]')).toHaveLength(0);
    expect(
      document.querySelectorAll('button[aria-label="Close menu"]:not([aria-hidden="true"])'),
    ).toHaveLength(1);
  });

  it('has no axe violations in the expanded experience hierarchy', async () => {
    const messages = resolveMessages('en');
    const employers = toEmployerViews(approvedExperienceEmployers, messages, 'en', []);
    const { container } = renderWithProviders(
      <ExperienceSection
        heading="Professional Experience"
        supporting={null}
        employers={employers}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico' }));

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('button', { name: /Aeroméxico/ }).length).toBeGreaterThan(0);
    expect(container.querySelectorAll('h4')).toHaveLength(5);
  });

  it.each([5, 6] as const)('has no axe violations with %i capability cards', async (count) => {
    const items = Array.from({ length: count }, (_, index) => ({
      id: `c${index + 1}`,
      title: `Capability ${index + 1}`,
      description: 'Fixture capability description.',
      iconName: 'code-2' as const,
      technologies: ['TypeScript'],
    }));
    const { container } = renderWithProviders(
      <SkillsSection
        heading="Skills & Capabilities"
        eyebrow={null}
        supporting={null}
        items={items}
        tools={null}
      />,
    );

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(count);
  });

  it('has no axe violations in the About composition', async () => {
    const { container } = renderWithProviders(
      <AboutSection
        heading="About Me"
        paragraphs={['Fixture About copy.']}
        photo={{
          id: 'about-photo',
          role: 'meaningful',
          source: 'pending',
          src: null,
          alt: null,
          aspectRatio: '1 / 1',
          context: 'about-photo',
        }}
      />,
    );

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getByRole('heading', { level: 2, name: 'About Me' })).toBeInTheDocument();
  });

  it('has no axe violations for ecosystem cards and disabled detail actions', async () => {
    const products: readonly ProductView[] = [
      {
        id: 'walday',
        name: 'Walday',
        description: null,
        availability: null,
        reviewAvailabilityMarker: null,
        detailAction: {
          status: 'pending',
          label: 'Explore project',
          comingSoonLabel: 'Coming soon',
        },
        visual: null,
      },
      {
        id: 'walplay',
        name: 'Walplay',
        description: null,
        availability: null,
        reviewAvailabilityMarker: null,
        detailAction: {
          status: 'pending',
          label: 'Explore project',
          comingSoonLabel: 'Coming soon',
        },
        visual: null,
      },
    ];
    const { container } = renderWithProviders(
      <EcosystemSection heading="Wal Ecosystem" supporting={null} products={products} />,
    );

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(container.querySelectorAll('[aria-disabled="true"]')).toHaveLength(2);
  });

  it('keeps the Life, Contact, and Footer regions accessible in production', async () => {
    const { container } = renderWithProviders(<App />);
    const results = await runAxe(container);

    expect(results.violations).toEqual([]);

    const life = document.getElementById('life');
    expect(life?.querySelectorAll('h2')).toHaveLength(1);
    expect(life?.querySelector('h2')).toHaveAttribute('id', 'life-heading');

    const contact = document.getElementById('contact');
    expect(contact?.querySelector('h2')).toHaveAttribute('id', 'contact-heading');
    expect(contact?.querySelector('form, input, textarea, select')).toBeNull();

    const footer = screen.getByRole('contentinfo');
    expect(footer.querySelectorAll('h2')).toHaveLength(2);
    expect(footer.querySelector('[data-pending-content]')).toBeNull();
  });

  it('has no axe violations for one-language and two-language video sections', async () => {
    const firstVersion = fixtureVideoSectionView.versions.at(0);

    if (firstVersion === undefined) {
      throw new Error('The fixture must expose a first version.');
    }

    const singleLanguageView = {
      ...fixtureVideoSectionView,
      versions: [firstVersion],
      showSelector: false,
    };
    const single = renderWithProviders(<VideoIntroductionsSection view={singleLanguageView} />);
    const singleResults = await runAxe(single.container);

    expect(singleResults.violations).toEqual([]);
    expect(screen.queryByRole('group', { name: 'Fixture language group' })).toBeNull();
    single.unmount();

    const both = renderWithProviders(<VideoIntroductionsSection view={fixtureVideoSectionView} />);
    const bothResults = await runAxe(both.container);

    expect(bothResults.violations).toEqual([]);
    expect(screen.getByRole('group', { name: 'Fixture language group' })).toBeInTheDocument();
  });
});

describe('product and not-found accessibility', () => {
  it.each([
    ['walday', waldayProductFixture, waldayContentFixture],
    ['walplay', walplayProductFixture, walplayContentFixture],
  ] as const)('has no axe violations on the %s product page', async (_id, product, content) => {
    const { container } = renderWithProviders(
      <ProductPage
        productId={product.id}
        product={product}
        content={content}
        evidence={approvedEvidence}
      />,
    );

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole('banner')).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
  });

  it('has no axe violations on the not-found page', async () => {
    const { container } = renderWithProviders(<NotFoundPage />);

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getAllByRole('contentinfo')).toHaveLength(1);
  });
});

describe('gallery and preview accessibility', () => {
  it('has no axe violations on the open production lightbox', async () => {
    const { container } = renderWithProviders(
      <ProductPage
        productId="walplay"
        product={walplayProductFixture}
        content={walplayContentFixture}
        evidence={approvedEvidence}
      />,
    );

    const gallery = container.querySelector('#gallery');

    if (gallery === null) {
      throw new Error('Expected the gallery region');
    }

    const opener = gallery.querySelector<HTMLButtonElement>(
      'button[aria-label^="Enlarge screenshot"]',
    );

    if (opener === null) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const caption =
      opener.closest('figure')?.querySelector('figcaption')?.textContent?.trim() ?? '';
    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const results = await runAxe(dialog);
    const image = within(dialog).getByRole('img');
    const altValue = image.getAttribute('alt') ?? '';

    expect(results.violations).toEqual([]);
    expect(dialog).toHaveAccessibleName('Enlarged screenshot');
    expect(altValue.trim()).not.toBe('');
    expect(within(dialog).queryByText(altValue)).toBeNull();
    expect(within(dialog).getAllByText(/^Screenshot \d+ \/ \d+$/).length).toBeGreaterThanOrEqual(1);
    expect(caption).not.toBe('');
    expect(within(dialog).getByText(caption)).toBeInTheDocument();
  });

  it.each([
    ['walday', 'en'],
    ['walday', 'es'],
    ['walplay', 'en'],
    ['walplay', 'es'],
  ] as const)('has no axe violations on the %s preview page in %s', async (productId, locale) => {
    const { container } = renderWithProviders(<PreviewProductPage productId={productId} />, {
      localeProviderProps: { initialLocale: locale, overridesByLocale: previewCatalogues },
    });

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
  });

  it.each([
    ['walday', 'en'],
    ['walday', 'es'],
    ['walplay', 'en'],
    ['walplay', 'es'],
  ] as const)(
    'keeps headings, diagrams, and gallery landmarks sound for %s in %s',
    (productId, locale) => {
      const { container } = renderWithProviders(<PreviewProductPage productId={productId} />, {
        localeProviderProps: { initialLocale: locale, overridesByLocale: previewCatalogues },
      });

      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      expect(container.querySelectorAll('#gallery')).toHaveLength(1);

      const levels = Array.from(container.querySelectorAll('h1, h2, h3, h4')).map((heading) =>
        Number(heading.tagName[1]),
      );

      levels.forEach((level, index) => {
        if (index > 0) {
          expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1);
        }
      });

      expect(
        container.querySelector('[data-architecture-diagram] .sr-only')?.textContent,
      ).toContain('.');

      const messages = resolveMessages(locale, previewCatalogues[locale]);
      const gallery = container.querySelector('#gallery');
      const opener = gallery?.querySelector<HTMLButtonElement>('button[aria-label]');

      expect(opener?.getAttribute('aria-label')).toContain(
        getMessage(messages, 'product.galleryOpenLabel'),
      );
    },
  );
});

describe('Walday production accessibility', () => {
  it.each(['en', 'es'] as const)('has no axe violations in %s', async (locale) => {
    const { container } = renderWithProviders(<ProductPage productId="walday" />, {
      localeProviderProps: { initialLocale: locale },
    });

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(container.querySelectorAll('[data-architecture-node]')).toHaveLength(4);
    expect(container.querySelectorAll('#gallery [data-gallery-image]')).toHaveLength(4);
  });

  it('has no axe violations on the open Walday width-scroll-zoom lightbox', async () => {
    const { container } = renderWithProviders(<ProductPage productId="walday" />);
    const opener = container.querySelector<HTMLButtonElement>(
      '#gallery button[aria-label^="Enlarge screenshot"]',
    );

    if (opener === null) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const results = await runAxe(dialog);

    expect(results.violations).toEqual([]);
    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'width-scroll-zoom');
    expect(screen.getByRole('region', { name: 'Scrollable screenshot' })).toHaveAttribute(
      'tabindex',
      '0',
    );
    expect(screen.getByRole('button', { name: 'Enlarge image' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Return to fitted view' })).toBeInTheDocument();
    expect(dialog.querySelector('img')?.getAttribute('alt')).not.toBe('');
  });
});

describe('home reveal reduced motion accessibility', () => {
  let originalMatchMedia: typeof window.matchMedia | undefined;

  beforeEach(() => {
    originalMatchMedia = window.matchMedia?.bind(window);

    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: (query: string): MediaQueryList => ({
        matches: true,
        media: query,
        onchange: null,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => false,
      }),
    });
  });

  afterEach(() => {
    if (originalMatchMedia === undefined) {
      Reflect.deleteProperty(window, 'matchMedia');
      return;
    }

    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: originalMatchMedia,
    });
  });

  it('has no critical or serious axe violations and keeps every section visible', async () => {
    const { container } = renderWithProviders(<App />);

    const results = await runAxe(container);
    const criticalOrSerious = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );

    expect(criticalOrSerious).toEqual([]);

    const boundaries = Array.from(container.querySelectorAll<HTMLElement>('[data-motion]'));

    expect(boundaries.length).toBeGreaterThan(0);

    for (const boundary of boundaries) {
      expect(boundary).toHaveAttribute('data-motion-state', 'visible');
      expect(boundary.style.opacity === '' || boundary.style.opacity === '1').toBe(true);
    }
  });
});

describe('scroll-to-top accessibility', () => {
  afterEach(() => {
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 768 });
  });

  const showControl = (): void => {
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 });
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 600 });
  };

  it.each([
    ['Home', <App />],
    ['Walday', <App page={<ProductPage productId="walday" />} />],
    ['Walplay', <App page={<ProductPage productId="walplay" />} />],
  ])('has no axe violations with the visible control on %s', async (_name, page) => {
    showControl();
    const { container } = renderWithProviders(page);

    const control = screen.getByRole('button', { name: 'Scroll to top' });
    expect(screen.getAllByRole('button', { name: 'Scroll to top' })).toHaveLength(1);
    expect(control.querySelector('svg[aria-hidden="true"][focusable="false"]')).not.toBeNull();

    const results = await runAxe(container);
    expect(results.violations).toEqual([]);
  });
});

describe('Walplay production accessibility', () => {
  it.each(['en', 'es'] as const)('has no axe violations in %s', async (locale) => {
    const { container } = renderWithProviders(<ProductPage productId="walplay" />, {
      localeProviderProps: { initialLocale: locale },
    });

    const results = await runAxe(container);

    expect(results.violations).toEqual([]);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(container.querySelectorAll('[data-architecture-node]')).toHaveLength(5);
    expect(container.querySelectorAll('#gallery [data-gallery-image]')).toHaveLength(7);
  });

  it('has no axe violations on the open Walplay width-scroll-zoom lightbox', async () => {
    const { container } = renderWithProviders(<ProductPage productId="walplay" />);
    const opener = container.querySelector<HTMLButtonElement>(
      '#gallery button[aria-label^="Enlarge screenshot"]',
    );

    if (opener === null) {
      throw new Error('Expected a gallery opener');
    }

    fireEvent.click(opener);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const results = await runAxe(dialog);

    expect(results.violations).toEqual([]);
    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'width-scroll-zoom');
    expect(screen.getByRole('region', { name: 'Scrollable screenshot' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Enlarge image' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Return to fitted view' })).toBeInTheDocument();
    expect(dialog.querySelector('img')?.getAttribute('alt')).not.toBe('');
  });
});
