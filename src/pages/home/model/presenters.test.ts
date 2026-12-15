import { describe, expect, it } from 'vitest';

import { getDetailHref, getProduct, products } from '@/entities/product';
import type { Approval } from '@/entities/product';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';

import type {
  AchievementEntry,
  Asset,
  ContactDestination,
  EmployerEntry,
  ProductEntry,
  ProjectEntry,
} from './content';
import { contactDestinations, productEntries } from './content';
import { resolveAssetView, toContactViews, toEmployerViews, toProductViews } from './presenters';

const messages = resolveMessages('en');
const approved: Approval = { status: 'approved', approvalReference: 'fixture', notes: null };
const pending: Approval = { status: 'pending', approvalReference: null, notes: 'OQ-11' };

const achievement = (id: string, overrides: Partial<AchievementEntry> = {}): AchievementEntry => ({
  id,
  titleKey: 'experience.heading',
  descriptionKey: 'about.heading',
  approval: approved,
  ...overrides,
});

const project = (
  id: string,
  client: string,
  overrides: Partial<ProjectEntry> = {},
): ProjectEntry => ({
  id,
  client,
  contextKey: 'about.heading',
  startDate: { year: 2020, month: 1 },
  endDate: { year: 2021, month: 6 },
  technologies: ['TypeScript'],
  responsibilitiesKey: 'about.heading',
  achievements: [achievement(`${id}-achievement`)],
  approval: approved,
  ...overrides,
});

const employer = (overrides: Partial<EmployerEntry> = {}): EmployerEntry => ({
  id: 'employer-globant',
  organization: 'Globant',
  organizationMark: null,
  titleKey: 'experience.heading',
  location: 'Bogotá, Colombia',
  startDate: { year: 2018, month: 1 },
  endDate: { year: 2022, month: 12 },
  descriptionKey: 'about.heading',
  technologies: ['TypeScript'],
  projects: [project('project-a', 'Aeroméxico')],
  approval: approved,
  ...overrides,
});

const visualAsset: Asset = {
  id: 'asset-walday-visual',
  role: 'meaningful',
  altKey: 'walday.gallery.home.alt',
  source: 'approved',
  rights: 'owner',
  approvalReference: 'D-018',
  aspectRatio: '1425 / 1495',
  context: 'product-visual',
  src: null,
  srcByLocale: {
    en: { src: '/projects/walday/en/home.png', aspectRatio: '1425 / 1495' },
    es: { src: '/projects/walday/es/home.png', aspectRatio: '1425 / 1527' },
  },
};

describe('employer presenters', () => {
  it('keeps employer, project, and achievement association intact', () => {
    const views = toEmployerViews(
      [
        employer({
          projects: [
            project('a', 'Aeroméxico'),
            project('b', 'Pluto TV', {
              achievements: [achievement('b-achievement', { titleKey: 'ecosystem.heading' })],
            }),
          ],
        }),
      ],
      messages,
      'en',
      [],
    );

    expect(views).toHaveLength(1);
    expect(views[0]?.location).toBe('Bogotá, Colombia');
    expect(views[0]?.projects.map((candidate) => candidate.client)).toEqual([
      'Aeroméxico',
      'Pluto TV',
    ]);
    expect(views[0]?.projects[1]?.achievements.map((item) => item.id)).toEqual(['b-achievement']);
    expect(views[0]?.projects[0]?.achievements.map((item) => item.id)).toEqual(['a-achievement']);
  });

  it('omits undocumented dates and location rather than inferring them', () => {
    const views = toEmployerViews(
      [
        employer({
          location: null,
          startDate: null,
          endDate: null,
          projects: [project('a', 'Aeroméxico', { startDate: null, endDate: null })],
        }),
      ],
      messages,
      'en',
      [],
    );

    expect(views[0]?.location).toBeNull();
    expect(views[0]?.dateRange).toBeNull();
    expect(views[0]?.projects[0]?.dateRange).toBeNull();
  });

  it('omits pending employers, projects, and achievements in production', () => {
    const views = toEmployerViews(
      [
        employer({
          approval: pending,
          projects: [
            project('pending-project', 'Client', { approval: pending }),
            project('approved-project', 'Approved Client', {
              achievements: [achievement('pending-achievement', { approval: pending })],
            }),
          ],
        }),
      ],
      messages,
      'en',
      [],
    );

    expect(views).toEqual([]);

    const approvedEmployerViews = toEmployerViews(
      [
        employer({
          projects: [
            project('pending-project', 'Client', { approval: pending }),
            project('approved-project', 'Approved Client', {
              achievements: [achievement('pending-achievement', { approval: pending })],
            }),
          ],
        }),
      ],
      messages,
      'en',
      [],
    );

    expect(approvedEmployerViews[0]?.projects.map((candidate) => candidate.id)).toEqual([
      'approved-project',
    ]);
    expect(approvedEmployerViews[0]?.projects[0]?.achievements).toEqual([]);
  });

  it('does not merge or reorder projects across employers', () => {
    const views = toEmployerViews(
      [
        employer({ id: 'e1', organization: 'First', projects: [project('one', 'Client One')] }),
        employer({ id: 'e2', organization: 'Second', projects: [project('two', 'Client Two')] }),
      ],
      messages,
      'en',
      [],
    );

    expect(views.map((candidate) => candidate.organization)).toEqual(['First', 'Second']);
    expect(views.map((candidate) => candidate.projects.map((item) => item.client))).toEqual([
      ['Client One'],
      ['Client Two'],
    ]);
  });
});

describe('asset resolution', () => {
  it('resolves the active locale source, aspect ratio, and localized alt text', () => {
    const english = resolveAssetView(
      { id: 'asset-walday-visual' },
      [visualAsset],
      resolveMessages('en'),
      'en',
    );
    const spanish = resolveAssetView(
      { id: 'asset-walday-visual' },
      [visualAsset],
      resolveMessages('es'),
      'es',
    );

    expect(english).toMatchObject({
      src: '/projects/walday/en/home.png',
      aspectRatio: '1425 / 1495',
      source: 'approved',
    });
    expect(spanish).toMatchObject({
      src: '/projects/walday/es/home.png',
      aspectRatio: '1425 / 1527',
    });
    expect(english?.alt).toBe(getMessage(resolveMessages('en'), 'walday.gallery.home.alt'));
  });
});

const entryFrom = (overrides: Partial<ProductEntry> = {}): ProductEntry => ({
  id: 'walday',
  nameKey: 'ecosystem.products.walday.name',
  descriptionKey: 'ecosystem.products.walday.summary',
  statusKey: 'ecosystem.availability.available',
  detailHref: getDetailHref(getProduct('walday')),
  visual: null,
  approval: approved,
  ...overrides,
});

describe('landing product presenters', () => {
  it('derives identity, status, summary, and published path from the shared catalog', () => {
    for (const entry of productEntries) {
      const product = getProduct(entry.id === 'walday' ? 'walday' : 'walplay');

      expect(entry.nameKey).toBe(product.nameKey);
      expect(entry.statusKey).toBe(product.statusKey);
      expect(entry.descriptionKey).toBe(product.summaryKey);
      expect(entry.detailHref).toBe(getDetailHref(product));
      expect(entry.approval).toEqual(product.approval);
    }

    expect(productEntries.every((entry) => entry.detailHref !== null)).toBe(true);
    expect(products.every((product) => product.publication === 'published')).toBe(true);
  });

  it('localizes the detail href for the active language', () => {
    const english = toProductViews([entryFrom()], messages, [], 'en')[0];
    const spanish = toProductViews([entryFrom()], resolveMessages('es'), [], 'es')[0];

    expect(english?.detailAction).toEqual({
      status: 'published',
      href: '/products/walday',
      label: getMessage(messages, 'ecosystem.detailAction'),
    });
    expect(spanish?.detailAction).toMatchObject({
      status: 'published',
      href: '/es/products/walday',
    });
  });

  it('shows the approved summary and Available status in both locales', () => {
    const english = toProductViews([entryFrom()], messages, [], 'en')[0];
    const spanish = toProductViews([entryFrom()], resolveMessages('es'), [], 'es')[0];

    expect(english?.description).toBe(getMessage(messages, 'ecosystem.products.walday.summary'));
    expect(english?.availability).toBe(getMessage(messages, 'ecosystem.availability.available'));
    expect(english?.availability).toBe('Available');
    expect(spanish?.availability).toBe('Disponible');
  });

  it('omits unapproved copy and keeps the pending action for an unpublished product', () => {
    const views = toProductViews(
      [entryFrom({ approval: pending, detailHref: null })],
      messages,
      [],
      'en',
    );

    expect(views).toHaveLength(1);
    expect(views[0]?.name).toBe('Walday');
    expect(views[0]?.description).toBeNull();
    expect(views[0]?.availability).toBeNull();
    expect(views[0]?.detailAction).toEqual({
      status: 'pending',
      label: getMessage(messages, 'ecosystem.detailAction'),
      comingSoonLabel: getMessage(messages, 'ecosystem.comingSoon'),
    });
  });

  it('shows the neutral pending marker only in review mode', () => {
    expect(
      toProductViews([entryFrom({ approval: pending })], messages, [], 'en', 'production')[0],
    ).toMatchObject({ reviewAvailabilityMarker: null });
    expect(
      toProductViews([entryFrom({ approval: pending })], messages, [], 'en', 'review')[0],
    ).toMatchObject({
      reviewAvailabilityMarker: getMessage(messages, 'ecosystem.pendingState'),
    });
  });

  it('resolves the locale-specific visual for the product', () => {
    const view = toProductViews(
      [entryFrom({ visual: { id: 'asset-walday-visual' } })],
      messages,
      [visualAsset],
      'es',
    )[0];

    expect(view?.visual?.src).toBe('/projects/walday/es/home.png');
  });
});

describe('contact presenters', () => {
  it('splits approved destinations into primary and complementary actions', () => {
    const view = toContactViews(contactDestinations, messages);

    expect(view.primary.map((action) => action.href)).toEqual([
      'mailto:waldir04@gmail.com',
      'https://www.linkedin.com/in/waldirmartinez',
    ]);
    expect(view.complementary.map((action) => action.href)).toEqual([
      'https://github.com/waldir04',
    ]);
    expect(view.primary[1]).toMatchObject({ newContext: true, external: true });
  });

  it('omits an unapproved destination', () => {
    const first = contactDestinations[0];

    if (first === undefined) {
      throw new Error('Expected a contact destination.');
    }

    const unapproved: ContactDestination = { ...first, approval: pending };

    expect(toContactViews([unapproved], messages).primary).toEqual([]);
  });
});
