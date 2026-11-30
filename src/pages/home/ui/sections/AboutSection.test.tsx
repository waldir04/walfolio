import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { AssetView } from '@/shared/ui/AssetSlot';
import { renderWithProviders } from '@/test/render';

import { AboutSection } from './AboutSection';

const photo: AssetView = {
  id: 'asset-about-photo',
  role: 'meaningful',
  source: 'pending',
  src: null,
  alt: null,
  aspectRatio: '1 / 1',
  context: 'about-photo',
};

describe('AboutSection', () => {
  it('renders approved first-person copy in a media/content split', () => {
    const { container } = renderWithProviders(
      <AboutSection heading="About Me" body="I build calm, resilient products." photo={photo} />,
    );

    expect(screen.getByText('I build calm, resilient products.')).toBeInTheDocument();
    expect(container.querySelector('.md\\:grid-cols-2')).not.toBeNull();
    expect(container.querySelector('[data-pending-asset="asset-about-photo"]')).not.toBeNull();
  });

  it('marks pending copy and hides decorative circles', () => {
    const { container } = renderWithProviders(
      <AboutSection heading="About Me" body={null} photo={photo} />,
    );

    expect(document.querySelector('[data-pending-content="about-copy"]')).not.toBeNull();
    expect(container.querySelector('[data-decoration="about-circles"]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('renders no statistic cards or unapproved action', () => {
    const { container } = renderWithProviders(
      <AboutSection heading="About Me" body={null} photo={photo} />,
    );

    expect(screen.queryByRole('link')).toBeNull();
    expect(container.textContent ?? '').not.toMatch(/\d+\s+years|\d+%/i);
  });
});
