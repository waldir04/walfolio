import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import type { AssetView } from '@/shared/ui/AssetSlot';
import { renderWithProviders } from '@/test/render';

import { AboutSection } from './AboutSection';

const photo: AssetView = {
  id: 'asset-about-photo',
  role: 'meaningful',
  source: 'approved',
  src: '/images/home/about-me.jpeg',
  alt: 'Photograph of Waldir.',
  aspectRatio: '3 / 4',
  context: 'about-photo',
};

const paragraphs = [
  'First About paragraph.',
  'Second About paragraph.',
  'Third About paragraph.',
  'Fourth About paragraph.',
];

describe('AboutSection', () => {
  it('renders the four approved paragraphs in order', () => {
    renderWithProviders(<AboutSection heading="About Me" paragraphs={paragraphs} photo={photo} />);

    const rendered = paragraphs.map((text) => screen.getByText(text));

    expect(rendered).toHaveLength(4);
    for (const paragraph of rendered) {
      expect(paragraph.tagName).toBe('P');
    }
    expect(rendered[0]).toBeInTheDocument();
  });

  it('renders the photo on the left and text on the right at desktop', () => {
    const { container } = renderWithProviders(
      <AboutSection heading="About Me" paragraphs={paragraphs} photo={photo} />,
    );

    const grid = container.querySelector('.md\\:grid-cols-2');
    const image = container.querySelector('img');

    expect(grid).not.toBeNull();
    expect(image).toHaveAttribute('src', '/images/home/about-me.jpeg');
    expect(image).toHaveAttribute('alt', 'Photograph of Waldir.');
    expect(container.querySelector('[data-decoration="about-circles"]')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
  });

  it('renders no statistic cards or unapproved action', () => {
    const { container } = renderWithProviders(
      <AboutSection heading="About Me" paragraphs={paragraphs} photo={photo} />,
    );

    expect(screen.queryByRole('link')).toBeNull();
    expect(container.textContent ?? '').not.toMatch(/\d+\s+years|\d+%/i);
  });
});
