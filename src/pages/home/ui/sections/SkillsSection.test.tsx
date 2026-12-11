import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { approvedCapabilityViews } from '@/test/fixtures/capabilities';
import { renderWithProviders } from '@/test/render';

import type { CapabilityView } from '../../model/presenters';
import { SkillsSection } from './SkillsSection';

const tools = {
  heading: 'Development Tools & Practices',
  description: 'Tools and practices for a structured workflow.',
  technologies: ['Kiro Specs', 'Spec-Driven Development (SDD)'],
};

const renderSkills = (cards: readonly CapabilityView[], showTools = false) =>
  renderWithProviders(
    <SkillsSection
      heading="Skills & Capabilities"
      eyebrow={null}
      supporting={null}
      items={cards}
      tools={showTools ? tools : null}
    />,
  );

describe('SkillsSection', () => {
  it('renders six capability cards with six distinct conceptual icons', () => {
    const six = renderSkills(approvedCapabilityViews(6));

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(6);
    expect(six.container.querySelectorAll('[data-capability-icon]')).toHaveLength(6);
    expect(
      new Set(
        Array.from(six.container.querySelectorAll<HTMLElement>('[data-capability-icon]')).map(
          (icon) => icon.getAttribute('data-capability-icon'),
        ),
      ).size,
    ).toBe(6);
  });

  it('carries no percentage, level, rating, or skill bar', () => {
    const { container } = renderSkills(approvedCapabilityViews(6));

    expect(container.textContent ?? '').not.toMatch(/\d+%|\blevel\b|\brating\b/i);
    expect(container.querySelectorAll('progress, meter, [role="progressbar"]')).toHaveLength(0);
    expect(screen.queryByRole('button')).toBeNull();
    expect(container.querySelectorAll('[data-capability-icon]')).toHaveLength(6);
  });

  it('renders the complementary tools area outside the six-card grid with its approved tags', () => {
    const { container } = renderSkills(approvedCapabilityViews(6), true);
    const toolsArea = container.querySelector('[data-development-tools="true"]');

    expect(toolsArea).not.toBeNull();
    expect(toolsArea).toHaveTextContent('Development Tools & Practices');
    expect(toolsArea).toHaveTextContent('Kiro Specs');
    expect(toolsArea).toHaveTextContent('Spec-Driven Development (SDD)');
    expect(container.querySelectorAll('ul li article')).toHaveLength(6);
  });

  it('stretches cards to the shared row height and bottom-aligns trailing metadata', () => {
    const { container } = renderSkills(approvedCapabilityViews(6));
    const grid = container.querySelector('ul');
    const cards = Array.from(container.querySelectorAll('article'));

    expect(grid?.className).not.toContain('items-start');
    expect(cards).toHaveLength(6);

    for (const card of cards) {
      const listItem = card.closest('li');
      const motionWrapper = card.closest('[data-motion-item="true"]');

      expect(card.className).toContain('h-full');
      expect(listItem?.className).toContain('h-full');
      expect(motionWrapper?.className).toContain('h-full');

      expect(card.lastElementChild).toHaveAttribute('data-capability-metadata', 'true');
    }
  });
});
