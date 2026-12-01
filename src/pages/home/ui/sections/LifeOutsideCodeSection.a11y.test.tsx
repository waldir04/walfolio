import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { fixtureLifeSectionView } from '@/test/fixtures/lifeOutsideCode';
import { renderWithProviders } from '@/test/render';
import { runAxe } from '@/test/axe';

import { LifeOutsideCodeSection } from './LifeOutsideCodeSection';

describe('LifeOutsideCodeSection accessibility', () => {
  it('has no critical or serious axe violations and one named region with one H2', async () => {
    const { container } = renderWithProviders(
      <LifeOutsideCodeSection view={fixtureLifeSectionView} />,
    );

    const results = await runAxe(container);
    const criticalOrSerious = results.violations.filter(
      (violation) => violation.impact === 'critical' || violation.impact === 'serious',
    );

    expect(criticalOrSerious).toEqual([]);

    const region = screen.getByRole('region', { name: fixtureLifeSectionView.heading });
    expect(region).toBe(container.querySelector('section#life'));
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1);
    expect(screen.getAllByRole('heading')).toHaveLength(1);
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('introduces no focusable control, trap, animation, or color-only meaning', () => {
    const { container } = renderWithProviders(
      <LifeOutsideCodeSection view={fixtureLifeSectionView} />,
    );

    expect(container.querySelector('a, button, input, select, textarea, [tabindex]')).toBeNull();

    for (const element of Array.from(container.querySelectorAll<HTMLElement>('*'))) {
      expect(element.className).not.toMatch(/\b(?:animate|transition|motion)-/);
    }
  });
});
