import { describe, expect, it } from 'vitest';

import { getProduct, isApproved } from '@/entities/product';
import { ProductPage } from '@/pages/product';
import {
  productContent,
  productEvidence,
  resolveScreenshotSize,
  resolveScreenshotSrc,
} from '@/pages/product/model/content';
import { resolveProductionPageView, type ProductPageView } from '@/pages/product/model/pageView';
import { publicationAgreesWithCatalog } from '@/pages/product/model/publication';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

const messages = resolveMessages('en');
const content = productContent.walday;

const viewFor = (
  locale: 'en' | 'es',
  overrides: Partial<Parameters<typeof resolveProductionPageView>[0]> = {},
): ProductPageView =>
  resolveProductionPageView({
    messages: locale === 'es' ? resolveMessages('es') : messages,
    productId: 'walday',
    locale,
    ...overrides,
  });

const labels = (
  group: { readonly items: readonly { readonly label: string }[] } | undefined,
): string[] => group?.items.map((item) => item.label) ?? [];

describe('Walday production content', () => {
  it('renders the approved introduction, challenge, and audience copy', () => {
    const view = viewFor('en');

    expect(view.description).toContain('Walday is a daily planning application');
    expect(view.problem).toContain('Walday started from a personal need');
    expect(view.audience).toContain('Walday is designed for people who want a clearer');
    expect(view.audience).toContain('without needing to create an account');
    expect(view.overview).toContain('Walday brings together the main elements of daily planning');
  });

  it('renders eight implemented capabilities and two planned capabilities', () => {
    const view = viewFor('en');
    const implemented = view.capabilities.find((group) => group.state === 'implemented');
    const planned = view.capabilities.find((group) => group.state === 'planned');
    const titles = view.capabilities.flatMap((group) => group.items.map((item) => item.title));

    expect(implemented?.items).toHaveLength(8);
    expect(planned?.items).toHaveLength(2);
    expect(titles).toEqual(
      expect.arrayContaining([
        'Task Management',
        'Commitment Management',
        'Daily Agenda',
        'Available Time',
        'Planning Suggestions',
        'Weather Information',
        'Preferences and Personalization',
        'Bilingual Experience',
        'Authentication',
        'Cloud Synchronization and PWA Support',
      ]),
    );
    expect(titles).not.toContain('User Authentication');
  });

  it('renders both technology categories and the architecture narrative', () => {
    const view = viewFor('en');
    const stack = view.technical.find((group) => group.kind === 'stack');
    const architecture = view.technical.find((group) => group.kind === 'architecture');

    expect(stack?.categories.map((category) => category.label)).toEqual(['Frontend', 'Backend']);
    expect(labels(stack?.categories[0])[0]).toContain('React 19');
    expect(labels(stack?.categories[0])[0]).toContain('Tailwind CSS 4');
    expect(labels(stack?.categories[1])[0]).toContain('Node.js 24');
    expect(labels(stack?.categories[1])[0]).toContain('Open-Meteo integration');
    expect(architecture?.items[0]?.body).toContain('frontend application');
    expect(architecture?.items[0]?.body).toContain('lightweight backend API');
    expect(architecture?.items[0]?.body).toContain('local-first approach');
    expect(architecture?.items[0]?.body).toContain('Open-Meteo');
  });

  it('renders the four approved process stages in source order', () => {
    const view = viewFor('en');

    expect(view.process.map((item) => item.title)).toEqual([
      'Discovery & Planning',
      'Design & Architecture',
      'Development',
      'Testing & Refinement',
    ]);
    expect(view.process[0]?.body).toContain('identifying the everyday planning problem');
    expect(view.process[1]?.body).toContain('technical foundations');
    expect(view.process[2]?.body).toContain('built iteratively');
    expect(view.process[3]?.body).toContain('automated frontend and backend tests');
  });

  it('resolves the approved five-paragraph ecosystem copy in both locales', () => {
    for (const locale of ['en', 'es'] as const) {
      const view = viewFor(locale);
      const ecosystem = view.ecosystem;

      expect(ecosystem).not.toBeNull();
      expect(ecosystem?.split(/\n\n/)).toHaveLength(5);

      if (locale === 'en') {
        expect(ecosystem).toContain(
          'Walday is part of the Wal ecosystem, a collection of independent projects',
        );
        expect(ecosystem).toContain(
          'Walplay is another project within the ecosystem, focused on entertainment discovery and personal organization.',
        );
        expect(ecosystem?.trim().endsWith('as they become available.')).toBe(true);
      } else {
        expect(ecosystem).toContain(
          'Walday forma parte del ecosistema Wal, una colección de proyectos independientes',
        );
        expect(ecosystem).toContain(
          'Walplay es otro proyecto del ecosistema, enfocado en el descubrimiento de entretenimiento y la organización personal.',
        );
        expect(ecosystem?.trim().endsWith('a medida que estén disponibles.')).toBe(true);
      }
    }
  });

  it('resolves the approved three-paragraph process introduction in both locales', () => {
    for (const locale of ['en', 'es'] as const) {
      const view = viewFor(locale);
      const intro = view.processIntro;

      expect(intro).not.toBeNull();
      expect(intro?.split(/\n\n/)).toHaveLength(3);

      if (locale === 'en') {
        expect(intro).toContain(
          'Walday was developed through an iterative process that combined product definition, user experience exploration, technical planning, implementation, and continuous improvement.',
        );
        expect(intro).toContain('The project used Spec-Driven Development');
        expect(intro).toContain('integrating product definition, architectural decisions');
      } else {
        expect(intro).toContain(
          'Walday se desarrolló mediante un proceso iterativo que combinó la definición del producto, la exploración de la experiencia de usuario, la planificación técnica, la implementación y la mejora continua.',
        );
        expect(intro).toContain('El proyecto utilizó Spec-Driven Development');
        expect(intro).toContain(
          'integrando la definición del producto, las decisiones de arquitectura',
        );
      }
    }
  });

  it('renders four approved locale-specific screenshots with distinct descriptions', () => {
    const english = viewFor('en');
    const spanish = viewFor('es');
    const englishItems = [english.gallery?.primary, ...(english.gallery?.secondary ?? [])].filter(
      (item) => item !== null && item !== undefined,
    );
    const spanishItems = [spanish.gallery?.primary, ...(spanish.gallery?.secondary ?? [])].filter(
      (item) => item !== null && item !== undefined,
    );
    const alts = englishItems.map((item) => item.alt);
    const captions = englishItems.map((item) => item.caption);

    expect(englishItems).toHaveLength(4);
    expect(spanishItems).toHaveLength(4);
    expect(englishItems[0]?.src).toBe('/projects/walday/en/home.png');
    expect(spanishItems[0]?.src).toBe('/projects/walday/es/home.png');
    expect(englishItems[0]?.loading).toBe('eager');
    expect(englishItems.slice(1).every((item) => item.loading === 'lazy')).toBe(true);
    expect(new Set(alts).size).toBe(4);
    expect(new Set(captions).size).toBe(4);

    for (const locale of ['en', 'es'] as const) {
      for (const item of content.screenshots) {
        const size = resolveScreenshotSize(item, locale);
        const src = resolveScreenshotSrc(item, locale);

        expect(src).toBe(`/projects/walday/${locale}/${item.id.replace('walday-shot-', '')}.png`);
        expect(size.width).toBe(1425);
        expect(size.height).toBeGreaterThan(0);
      }
    }

    const homeScreenshot = content.screenshots.find((item) => item.id === 'walday-shot-home');

    expect(homeScreenshot).toBeDefined();
    expect(
      homeScreenshot === undefined ? null : resolveScreenshotSize(homeScreenshot, 'es').height,
    ).toBe(1527);
  });

  it('exposes a bidirectional layered architecture and a full text alternative', () => {
    const view = viewFor('en');

    expect(view.architecture).not.toBeNull();
    expect(view.architecture?.edges).toHaveLength(3);
    expect(view.architecture?.edges.every((edge) => edge.bidirectional)).toBe(true);
    expect(view.architecture?.textAlternative).toContain('React Frontend');
    expect(view.architecture?.textAlternative).toContain('Local Storage');
    expect(view.architecture?.textAlternative).toContain('Open-Meteo');
    expect(view.architecture?.textAlternative).toContain('connects to');
  });

  it('enables the approved Source and Live Demo links without placeholder content', () => {
    const view = viewFor('en');
    const rows = view.links;

    expect(rows).toHaveLength(2);

    if (rows[0]?.status !== 'link' || rows[1]?.status !== 'link') {
      throw new Error('Expected two enabled link rows');
    }

    expect(rows[0].kindLabel).toBe('Source code');
    expect(rows[0].href).toBe('https://github.com/waldir04/walday');
    expect(rows[0].cardLabel).toBe('GitHub');
    expect(rows[1].kindLabel).toBe('Live product');
    expect(rows[1].cardLabel).toBe('Live Demo');
    expect(rows[1].description).toBe('Explore the deployed application.');
    expect(rows[1].href).toBe('https://walday.waldir04.workers.dev/');

    const demo = content.links.find((link) => link.kind === 'demo');

    expect(demo?.id).toBe('walday-link-demo');
    expect(demo?.href).toBe('https://walday.waldir04.workers.dev/');
    expect(demo?.lastVerified).toBe('2026-12-15');
    expect(demo?.approval).toEqual({
      status: 'approved',
      approvalReference: 'D-025',
      notes: null,
    });

    const { container } = renderWithProviders(<ProductPage productId="walday" />, {
      localeProviderProps: { initialLocale: 'en' },
    });
    const demoLink = container.querySelector<HTMLAnchorElement>(
      '#links a[href="https://walday.waldir04.workers.dev/"]',
    );

    expect(demoLink).not.toBeNull();
    expect(demoLink).toHaveAttribute('data-project-link-card', 'true');
    expect(demoLink).toHaveAttribute('aria-label', 'Live Demo, Walday, opens in a new tab');
    expect(container.querySelector('#links [data-link-example]')).toBeNull();
    expect(container.textContent).not.toContain('Coming soon');
    expect(container.textContent).not.toContain('Placeholder');
  });

  it('resolves approved evidence for every rendered claim', () => {
    const evidenceIds = new Set(productEvidence.map((record) => record.id));
    const claims = [
      ...content.capabilities,
      ...content.technical,
      ...content.process,
      ...(content.architectureDiagram === null ? [] : [content.architectureDiagram]),
    ];

    const waldayEvidence = productEvidence.filter((record) =>
      record.subjectId.startsWith('walday-'),
    );

    expect(waldayEvidence).toHaveLength(18);

    for (const claim of claims) {
      expect(claim.evidenceId).not.toBeNull();
      expect(evidenceIds.has(claim.evidenceId as string)).toBe(true);
      expect(isApproved(claim.approval)).toBe(true);
    }

    for (const record of waldayEvidence) {
      expect(record.source).toContain('docs/content/walday-content-v1.md v1.1');
      expect(record.verifiedOn).toBe('2026-12-04');
      expect(record.approvalReference).toBe('v1.1');
      expect(record.subjectId).not.toBe('');
    }
  });

  it('publishes the route with approved SEO metadata while the readiness aggregate stays open', () => {
    expect(content.metadata.status).toBe('approved');
    expect(content.metadata.approvalReference).toBe('SEO-OD-01');
    expect(getProduct('walday').publication).toBe('published');
    expect(publicationAgreesWithCatalog(getProduct('walday'), false)).toBe(false);
    expect(publicationAgreesWithCatalog(getProduct('walday'), true)).toBe(true);
  });
});
