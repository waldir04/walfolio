import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/render';

import type { CapabilityView } from '../../model/presenters';
import { SkillsSection } from './SkillsSection';

const capability = (id: string, title: string): CapabilityView => ({
  id,
  title,
  description: `${title} description`,
  icon: null,
});

const items: readonly CapabilityView[] = [
  capability('c1', 'Architecture'),
  capability('c2', 'Delivery'),
  capability('c3', 'Mentoring'),
];

const renderSkills = (cards: readonly CapabilityView[], pendingIds: readonly string[] = []) =>
  renderWithProviders(
    <SkillsSection
      heading="Skills & Capabilities"
      eyebrow={null}
      supporting={null}
      items={cards}
      pendingIds={pendingIds}
    />,
  );

describe('SkillsSection', () => {
  it('renders one H3 card per approved capability', () => {
    renderSkills(items);

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3);
    expect(screen.getByRole('heading', { level: 3, name: 'Architecture' })).toBeInTheDocument();
    expect(screen.getAllByText('Architecture description')).toHaveLength(1);
  });

  it('uses equal desktop columns for three and four groups and three for five', () => {
    const { container, rerender } = renderSkills(items);
    const list = container.querySelector('ul');
    expect(list).toHaveClass('desktop:grid-cols-3');

    rerender(
      <SkillsSection
        heading="Skills & Capabilities"
        eyebrow={null}
        supporting={null}
        items={[...items, capability('c4', 'Strategy')]}
        pendingIds={[]}
      />,
    );
    expect(container.querySelector('ul')).toHaveClass('desktop:grid-cols-4');

    rerender(
      <SkillsSection
        heading="Skills & Capabilities"
        eyebrow={null}
        supporting={null}
        items={[...items, capability('c4', 'Strategy'), capability('c5', 'Research')]}
        pendingIds={[]}
      />,
    );
    expect(container.querySelector('ul')).toHaveClass('desktop:grid-cols-3');
  });

  it('carries no percentages, ratings, or sales call to action', () => {
    renderSkills(items);

    expect(document.body.textContent ?? '').not.toMatch(/\d+%|\brating\b/i);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('marks pending capability slots instead of inventing cards', () => {
    renderSkills([], ['capability-1', 'capability-2', 'capability-3']);

    expect(screen.queryByRole('heading', { level: 3 })).toBeNull();
    expect(document.querySelectorAll('[data-pending-content^="capability-"]')).toHaveLength(3);
  });
});
