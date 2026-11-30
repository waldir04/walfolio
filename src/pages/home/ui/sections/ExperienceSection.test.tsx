import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { AssetView } from '@/shared/ui/AssetSlot';
import { renderWithProviders } from '@/test/render';

import type { RoleView } from '../../model/presenters';
import { ExperienceSection } from './ExperienceSection';

const photo: AssetView = {
  id: 'asset-experience-photo',
  role: 'meaningful',
  source: 'pending',
  src: null,
  alt: null,
  aspectRatio: '3 / 4',
  context: 'experience-photo',
};

const role = (id: string, organization: string): RoleView => ({
  id,
  organization,
  title: `Role ${id}`,
  dateRange: 'Jan 2020 – Present',
  description: `Description for ${id}`,
  technologies: ['TypeScript'],
  mark: null,
});

const renderExperience = (roles: readonly RoleView[], pendingIds: readonly string[] = []) =>
  renderWithProviders(
    <ExperienceSection
      heading="Professional Experience"
      supporting={null}
      roles={roles}
      pendingIds={pendingIds}
      photo={photo}
    />,
  );

describe('ExperienceSection', () => {
  it('renders every approved role in one vertical list', () => {
    renderExperience([role('r1', 'Example Org'), role('r2', 'Second Org')]);

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(screen.getByText('Example Org')).toBeInTheDocument();
    expect(screen.getAllByText('Jan 2020 – Present')).toHaveLength(2);
    expect(screen.getByText('Description for r1')).toBeInTheDocument();
  });

  it('renders a single role and six roles completely', () => {
    const { rerender } = renderExperience([role('r1', 'Example Org')]);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(1);

    rerender(
      <ExperienceSection
        heading="Professional Experience"
        supporting={null}
        roles={[
          role('r1', 'One'),
          role('r2', 'Two'),
          role('r3', 'Three'),
          role('r4', 'Four'),
          role('r5', 'Five'),
          role('r6', 'Six'),
        ]}
        pendingIds={[]}
        photo={photo}
      />,
    );
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(6);
  });

  it('marks pending roles rather than omitting them', () => {
    renderExperience([], ['role-1', 'role-2']);

    expect(document.querySelector('[data-pending-content="role-1"]')).not.toBeNull();
    expect(document.querySelector('[data-pending-content="role-2"]')).not.toBeNull();
  });

  it('uses no fixed height or clipping classes so long content wraps', () => {
    const { container } = renderExperience([
      role('r1', 'A very long organization name that wraps'),
    ]);
    const section = container.querySelector('section');

    expect(section?.className ?? '').not.toMatch(/(?:^|\s)h-(?:\(|\d)|overflow-hidden|line-clamp/);
  });
});
