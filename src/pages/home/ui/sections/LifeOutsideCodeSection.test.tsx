import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { fixtureLifeSectionView } from '@/test/fixtures/lifeOutsideCode';
import { renderWithProviders } from '@/test/render';

import { LifeOutsideCodeSection } from './LifeOutsideCodeSection';

describe('LifeOutsideCodeSection', () => {
  it('renders a named section with exactly one H2 and the approved note', () => {
    const { container } = renderWithProviders(
      <LifeOutsideCodeSection view={fixtureLifeSectionView} />,
    );

    const section = container.querySelector('section#life');

    expect(section).not.toBeNull();
    expect(section).toHaveAttribute('aria-labelledby', 'life-heading');
    expect(section?.querySelectorAll('h2')).toHaveLength(1);

    const heading = screen.getByRole('heading', {
      level: 2,
      name: fixtureLifeSectionView.heading,
    });

    expect(heading).toHaveAttribute('id', 'life-heading');
    expect(screen.getByText(fixtureLifeSectionView.body).tagName).toBe('P');
  });

  it('introduces no link, button, CTA, caption, or media frame', () => {
    const { container } = renderWithProviders(
      <LifeOutsideCodeSection view={fixtureLifeSectionView} />,
    );

    expect(container.querySelector('a')).toBeNull();
    expect(container.querySelector('button')).toBeNull();
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('[data-pending-asset]')).toBeNull();
    expect(container.querySelector('figure, figcaption')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
  });
});
