import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { AssetView } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { renderWithProviders } from '@/test/render';

import { AngledDivider } from './AngledDivider';
import { AssetSlot } from './AssetSlot';
import { ButtonLink } from './ButtonLink';
import { CapabilityCard } from './CapabilityCard';
import { Container } from './Container';
import { PendingContent } from './PendingContent';
import { ProductCard, type ProductDetailAction } from './ProductCard';
import { RoleCard } from './RoleCard';
import { SectionHeader } from './SectionHeader';
import { SectionShell } from './SectionShell';
import { StatusTag } from './StatusTag';

const link: LinkView = {
  id: 'link',
  label: 'Contact',
  href: '#contact',
  external: false,
  newContext: false,
};

const approvedImage: AssetView = {
  id: 'image',
  role: 'meaningful',
  source: 'approved',
  src: '/photo.png',
  alt: 'A portrait',
  aspectRatio: '3 / 4',
  context: 'hero-portrait',
};

const decorativeImage: AssetView = {
  ...approvedImage,
  id: 'decoration',
  role: 'decorative',
  alt: null,
};

const pendingImage: AssetView = {
  id: 'pending-image',
  role: 'meaningful',
  source: 'pending',
  src: null,
  alt: null,
  aspectRatio: '1 / 1',
  context: 'about-photo',
};

describe('ButtonLink', () => {
  it('uses the accessible teal and 44px target token for the primary variant', () => {
    renderWithProviders(<ButtonLink {...link} variant="primary-accessible" />);

    const anchor = screen.getByRole('link', { name: 'Contact' });
    expect(anchor).toHaveClass('bg-teal-primary-accessible');
    expect(anchor).toHaveClass('min-h-(--layout-target-min)');
  });

  it('renders the secondary and inverted variants', () => {
    const { rerender } = renderWithProviders(<ButtonLink {...link} variant="secondary" />);
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveClass('border-teal-primary');

    rerender(<ButtonLink {...link} variant="inverted" />);
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveClass('bg-white');
  });

  it('announces a new context with rel safety and a hidden suffix', () => {
    renderWithProviders(
      <ButtonLink {...link} href="https://example.test" external newContext variant="inverted" />,
    );

    const anchor = screen.getByRole('link', { name: /Contact/ });
    expect(anchor).toHaveAttribute('target', '_blank');
    expect(anchor).toHaveAttribute('rel', 'noopener noreferrer');
    expect(anchor).toHaveAttribute('data-external', 'true');
    expect(anchor).toHaveAccessibleName('Contact (opens in a new tab)');
  });

  it('marks an external destination without opening a new context', () => {
    renderWithProviders(<ButtonLink {...link} external variant="secondary" />);

    const anchor = screen.getByRole('link', { name: 'Contact' });
    expect(anchor).toHaveAttribute('data-external', 'true');
    expect(anchor).not.toHaveAttribute('target');
    expect(anchor).not.toHaveAttribute('rel');
  });

  it('forwards click handlers', () => {
    const onClick = vi.fn();
    renderWithProviders(<ButtonLink {...link} variant="secondary" onClick={onClick} />);

    fireEvent.click(screen.getByRole('link', { name: 'Contact' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe('AssetSlot', () => {
  it('renders an approved meaningful image with alt, dimensions, and aspect ratio', () => {
    renderWithProviders(
      <AssetSlot asset={approvedImage} width={600} height={800} loading="eager" />,
    );

    const image = screen.getByRole('img', { name: 'A portrait' });
    expect(image).toHaveAttribute('src', '/photo.png');
    expect(image).toHaveAttribute('loading', 'eager');
    expect(image).toHaveAttribute('width', '600');
    expect(image).toHaveAttribute('height', '800');
    expect(image).toHaveStyle({ aspectRatio: '3 / 4' });
  });

  it('hides a decorative approved image from assistive technology', () => {
    const { container } = renderWithProviders(<AssetSlot asset={decorativeImage} />);

    const image = container.querySelector('img');
    expect(image).not.toBeNull();
    expect(image).toHaveAttribute('alt', '');
    expect(image).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders a marked aspect-ratio slot, not an image, for a pending asset', () => {
    const { container } = renderWithProviders(<AssetSlot asset={pendingImage} />);

    expect(screen.queryByRole('img')).toBeNull();
    const slot = container.querySelector('[data-pending-asset="pending-image"]');
    expect(slot).not.toBeNull();
    expect(slot).toHaveAttribute('aria-hidden', 'true');
    expect(slot).toHaveTextContent('Image pending owner approval');
  });
});

describe('decorative and marker primitives', () => {
  it('hides the angled divider and keeps geometry in the SVG', () => {
    const { container } = renderWithProviders(
      <AngledDivider fillClass="fill-(--surface-section-white)" />,
    );

    const wrapper = container.querySelector('[data-decoration="angled-divider"]');
    expect(wrapper).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('svg')).toHaveClass('fill-(--surface-section-white)');
    expect(container.querySelector('svg')).toHaveAttribute('focusable', 'false');
  });

  it('renders a clearly marked pending-content development marker', () => {
    renderWithProviders(<PendingContent id="about-copy" />);

    const marker = document.querySelector('[data-pending-content="about-copy"]');
    expect(marker).not.toBeNull();
    expect(marker).toHaveTextContent('Content pending owner approval');
  });

  it('renders textual status that does not rely on color alone', () => {
    renderWithProviders(<StatusTag>In development</StatusTag>);

    expect(screen.getByText('In development')).toBeInTheDocument();
  });
});

describe('layout and card primitives', () => {
  it('centers content on the container token', () => {
    const { container } = renderWithProviders(<Container>Content</Container>);
    expect(container.firstElementChild).toHaveClass('max-w-(--layout-container)');
  });

  it('renders a section shell with its landmark contract', () => {
    const { container, rerender } = renderWithProviders(
      <SectionShell id="about" labelledBy="about-heading" surface="white" topBoundary="diagonal">
        <h2 id="about-heading">About</h2>
      </SectionShell>,
    );

    const section = container.querySelector('section');
    expect(section).toHaveAttribute('id', 'about');
    expect(section).toHaveAttribute('aria-labelledby', 'about-heading');
    expect(section).toHaveClass('bg-(--surface-section-white)');
    expect(container.querySelector('[data-decoration="angled-divider"]')).not.toBeNull();

    rerender(
      <SectionShell id="skills" labelledBy="skills-heading" surface="light" topBoundary="straight">
        <h2 id="skills-heading">Skills</h2>
      </SectionShell>,
    );

    expect(container.querySelector('[data-decoration="angled-divider"]')).toBeNull();
  });

  it('renders split and centered section headers with optional eyebrow and supporting text', () => {
    const { rerender } = renderWithProviders(
      <SectionHeader
        headingId="h"
        heading="Heading"
        eyebrow="Eyebrow"
        supporting="Support"
        variant="split"
      />,
    );

    expect(screen.getByText('Eyebrow')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Heading' })).toHaveAttribute('id', 'h');
    expect(screen.getByText('Support')).toBeInTheDocument();

    rerender(<SectionHeader headingId="h2" heading="Centered" variant="centered" />);
    expect(screen.queryByText('Eyebrow')).toBeNull();
    expect(screen.queryByText('Support')).toBeNull();
  });

  it('renders capability cards with an optional icon and technology tags', () => {
    const { rerender } = renderWithProviders(
      <CapabilityCard
        title="Architecture"
        description="Designs systems"
        iconName="blocks"
        technologies={['TypeScript', 'React']}
      />,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Architecture' })).toBeInTheDocument();
    expect(document.querySelector('[data-capability-icon="blocks"]')).not.toBeNull();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('React')).toBeInTheDocument();

    rerender(
      <CapabilityCard title="Delivery" description="Ships" iconName={null} technologies={[]} />,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Delivery' })).toBeInTheDocument();
    expect(document.querySelector('[data-capability-icon]')).toBeNull();
  });

  it('renders role cards with optional mark and technologies', () => {
    const { rerender } = renderWithProviders(
      <RoleCard
        organization="Example Org"
        title="Engineer"
        dateRange="Jan 2020 – Present"
        description="Built things"
        technologies={['TypeScript', 'React']}
        mark={decorativeImage}
      />,
    );
    expect(screen.getByText('Example Org')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Engineer' })).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();

    rerender(
      <RoleCard
        organization="Example Org"
        title="Engineer"
        dateRange="Jan 2020 – Present"
        description="Built things"
        technologies={[]}
        mark={null}
      />,
    );
    expect(screen.queryByText('TypeScript')).toBeNull();
  });

  it('renders a product card with a detail link only when a destination exists', () => {
    const pendingAction: ProductDetailAction = {
      status: 'pending',
      label: 'Explore project',
      comingSoonLabel: 'Coming soon',
    };
    const { rerender } = renderWithProviders(
      <ProductCard
        name="Walday"
        description="A daily planner"
        availability="In development"
        reviewAvailabilityMarker={null}
        detailAction={pendingAction}
        visual={pendingImage}
      />,
    );
    expect(screen.getByRole('heading', { level: 3, name: 'Walday' })).toBeInTheDocument();
    expect(screen.getByText('In development')).toBeInTheDocument();
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.getByText(/Coming soon/)).toBeInTheDocument();

    rerender(
      <ProductCard
        name="Walday"
        description="A daily planner"
        availability="In development"
        reviewAvailabilityMarker={null}
        detailAction={{ status: 'published', href: '/walday', label: 'View Walday' }}
        visual={null}
      />,
    );
    expect(screen.getByRole('link', { name: 'View Walday' })).toHaveAttribute('href', '/walday');
  });
});
