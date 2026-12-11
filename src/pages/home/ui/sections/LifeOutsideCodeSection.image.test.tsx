import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import {
  fixtureImageAlt,
  fixtureLifeImageSectionView,
  fixtureLifeSectionView,
} from '@/test/fixtures/lifeOutsideCode';
import { renderWithProviders } from '@/test/render';

import { LifeOutsideCodeSection } from './LifeOutsideCodeSection';

describe('LifeOutsideCodeSection optional image', () => {
  it('renders no image, media frame, or pending slot without an approved image', () => {
    const { container } = renderWithProviders(
      <LifeOutsideCodeSection view={fixtureLifeSectionView} />,
    );

    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('[data-pending-asset]')).toBeNull();
    expect(container.querySelector('figure')).toBeNull();
  });

  it('renders one lazy image with approved source, alt text, and aspect ratio', () => {
    const { container } = renderWithProviders(
      <LifeOutsideCodeSection view={fixtureLifeImageSectionView} />,
    );

    const images = container.querySelectorAll('img');

    expect(images).toHaveLength(1);
    expect(images[0]).toHaveAttribute('src', fixtureLifeImageSectionView.image?.src);
    expect(images[0]).toHaveAttribute('alt', fixtureImageAlt);
    expect(images[0]).toHaveAttribute('loading', 'lazy');
    expect(images[0]?.style.aspectRatio).toBe(fixtureLifeImageSectionView.image?.aspectRatio);
    expect(container.querySelector('[data-pending-asset]')).toBeNull();
  });

  it('preserves the layout and exposes the alt text after an image load error', () => {
    const { container } = renderWithProviders(
      <LifeOutsideCodeSection view={fixtureLifeImageSectionView} />,
    );

    const section = container.querySelector('section#life');
    const image = screen.getByRole('img', { name: fixtureImageAlt });

    fireEvent.error(image);

    expect(container.querySelector('section#life')).toBe(section);
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('[data-pending-asset]')).toBeNull();
    expect(container.querySelector('figure')).toBeNull();
    expect(screen.getByText(fixtureImageAlt)).toBeInTheDocument();
  });
});
