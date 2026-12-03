import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { approvedCapabilityViews } from '@/test/fixtures/capabilities';
import { renderWithProviders } from '@/test/render';

import type { CapabilityView } from '../../model/presenters';
import { SkillsSection } from './SkillsSection';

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
  it('renders five and six capability cards without empty or duplicated cards', () => {
    const five = renderSkills(approvedCapabilityViews(5));

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(5);
    expect(five.container.querySelector('.desktop\\:grid-cols-3')).not.toBeNull();
    five.unmount();

    const six = renderSkills(approvedCapabilityViews(6));

    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(6);
    expect(new Set(screen.getAllByRole('heading', { level: 3 })).size).toBe(6);
    expect(six.container.querySelector('.desktop\\:grid-cols-3')).not.toBeNull();
  });

  it('carries no percentage, level, rating, or skill bar', () => {
    renderSkills(approvedCapabilityViews(6));

    expect(document.body.textContent ?? '').not.toMatch(/\d+%|\blevel\b|\brating\b/i);
    expect(document.querySelectorAll('progress, meter, [role="progressbar"]')).toHaveLength(0);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('marks pending capability slots only when explicitly supplied', () => {
    renderSkills(
      [],
      ['capability-1', 'capability-2', 'capability-3', 'capability-4', 'capability-5'],
    );

    expect(screen.queryByRole('heading', { level: 3 })).toBeNull();
    expect(document.querySelectorAll('[data-pending-content^="capability-"]')).toHaveLength(5);
  });
});
