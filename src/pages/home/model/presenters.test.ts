import { screen } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { getDetailHref, getProduct, products } from '@/entities/product';
import type { Approval } from '@/entities/product';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';
import { ProductCard } from '@/shared/ui/ProductCard';
import { renderWithProviders } from '@/test/render';

import type { AchievementEntry, EmployerEntry, ProductEntry, ProjectEntry } from './content';
import { productEntries } from './content';
import { toEmployerViews, toProductViews } from './presenters';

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
  startDate: { year: 2018, month: 1 },
  endDate: { year: 2022, month: 12 },
  descriptionKey: 'about.heading',
  technologies: ['TypeScript'],
  projects: [project('project-a', 'Aeroméxico')],
  approval: approved,
  ...overrides,
});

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
    expect(views[0]?.projects.map((candidate) => candidate.client)).toEqual([
      'Aeroméxico',
      'Pluto TV',
    ]);
    expect(views[0]?.projects[1]?.achievements.map((item) => item.id)).toEqual(['b-achievement']);
    expect(views[0]?.projects[0]?.achievements.map((item) => item.id)).toEqual(['a-achievement']);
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

const entryFrom = (overrides: Partial<ProductEntry> = {}): ProductEntry => ({
  id: 'walday',
  nameKey: 'ecosystem.products.walday.name',
  descriptionKey: 'ecosystem.heading',
  statusKey: 'ecosystem.availability.inDevelopment',
  detailHref: getDetailHref(getProduct('walday')),
  visual: null,
  approval: approved,
  ...overrides,
});

describe('landing product presenters', () => {
  it('derives identity, status, and path from the shared catalog', () => {
    for (const entry of productEntries) {
      const product = getProduct(entry.id === 'walday' ? 'walday' : 'walplay');

      expect(entry.nameKey).toBe(product.nameKey);
      expect(entry.statusKey).toBe(product.statusKey);
      expect(entry.detailHref).toBe(getDetailHref(product));
      expect(entry.approval).toEqual(product.approval);
    }

    expect(productEntries.every((entry) => entry.detailHref === null)).toBe(true);
    expect(products.every((product) => product.publication === 'unpublished')).toBe(true);
  });

  it('keeps the name and required pending action while omitting unapproved copy', () => {
    const views = toProductViews([entryFrom({ approval: pending })], messages, []);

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
      toProductViews([entryFrom({ approval: pending })], messages, [], 'production')[0],
    ).toMatchObject({ reviewAvailabilityMarker: null });
    expect(
      toProductViews([entryFrom({ approval: pending })], messages, [], 'review')[0],
    ).toMatchObject({
      reviewAvailabilityMarker: getMessage(messages, 'ecosystem.pendingState'),
    });
  });

  it('renders an approved card with a published internal detail link', () => {
    const view = toProductViews([entryFrom({ detailHref: '/products/walday' })], messages, [])[0];

    if (view === undefined) {
      throw new Error('Expected a product view');
    }

    renderWithProviders(
      createElement(ProductCard, {
        name: view.name,
        description: view.description,
        availability: view.availability,
        reviewAvailabilityMarker: view.reviewAvailabilityMarker,
        detailAction: view.detailAction,
        visual: null,
      }),
    );

    const link = screen.getByRole('link', { name: getMessage(messages, 'ecosystem.detailAction') });
    expect(link).toHaveAttribute('href', '/products/walday');
  });

  it('renders a visible disabled non-link action while unpublished', () => {
    const view = toProductViews([entryFrom()], messages, [])[0];

    if (view === undefined) {
      throw new Error('Expected a product view');
    }

    const { container } = renderWithProviders(
      createElement(ProductCard, {
        name: view.name,
        description: view.description,
        availability: view.availability,
        reviewAvailabilityMarker: view.reviewAvailabilityMarker,
        detailAction: view.detailAction,
        visual: null,
      }),
    );

    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    const action = container.querySelector('[data-detail-action="pending"]');
    expect(action).toHaveAttribute('aria-disabled', 'true');
    expect(action).not.toHaveAttribute('href');
    expect(action).toHaveTextContent(getMessage(messages, 'ecosystem.comingSoon'));
  });
});
