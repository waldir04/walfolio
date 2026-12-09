import { screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const state = vi.hoisted<{ view: unknown }>(() => ({ view: null }));

vi.mock('@/features/video-introductions', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/features/video-introductions')>();

  return {
    ...actual,
    resolveVideoSection: () => ({
      status: 'published' as const,
      view: state.view,
    }),
  };
});

import { fixtureVideoSectionView } from '@/test/fixtures/videoIntroductions';
import { renderWithProviders } from '@/test/render';

import { HomePage } from './HomePage';

const elementIndex = (element: Element | null): number => {
  if (element === null) {
    throw new Error('Missing expected element.');
  }

  return Array.from(document.querySelectorAll('*')).indexOf(element);
};

beforeEach(() => {
  state.view = fixtureVideoSectionView;
});

describe('HomePage published video section', () => {
  it('places the section between Ecosystem and Contact with one H2', () => {
    const { container } = renderWithProviders(<HomePage />);

    const ecosystem = document.getElementById('ecosystem');
    const video = document.getElementById('video');
    const contact = document.getElementById('contact');

    expect(elementIndex(ecosystem)).toBeLessThan(elementIndex(video));
    expect(elementIndex(video)).toBeLessThan(elementIndex(contact));

    const section = container.querySelector('section#video');
    expect(section).not.toBeNull();
    expect(section?.querySelectorAll('h2')).toHaveLength(1);
    expect(section?.querySelector('h2')?.id).toBe('video-heading');
  });

  it('adds no navigation entry or in-page link to the section', () => {
    renderWithProviders(<HomePage />);

    expect(document.querySelectorAll('a[href="#video"]')).toHaveLength(0);
    expect(screen.queryByRole('link', { name: /introduction/i })).toBeNull();
  });

  it('renders a single viable language without a selector', () => {
    const firstVersion = fixtureVideoSectionView.versions.at(0);

    if (firstVersion === undefined) {
      throw new Error('The fixture must expose a first version.');
    }

    state.view = {
      ...fixtureVideoSectionView,
      versions: [firstVersion],
      showSelector: false,
    };

    renderWithProviders(<HomePage />);

    expect(screen.queryByRole('group', { name: 'Fixture language group' })).toBeNull();
    expect(screen.getByLabelText('Fixture introduction video — English')).toBeInTheDocument();
    expect(screen.queryByLabelText('Fixture introduction video — Español')).toBeNull();
  });

  it('shows the selector when both languages are viable regardless of the site locale', () => {
    renderWithProviders(<HomePage />, { localeProviderProps: { initialLocale: 'es' } });

    expect(screen.getByRole('group', { name: 'Fixture language group' })).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /English|Español|Inglés/ })).toHaveLength(4);
  });

  it('keeps the heading hierarchy sequential without a skip', () => {
    renderWithProviders(<HomePage />);

    const levels = screen.getAllByRole('heading').map((heading) => Number(heading.tagName[1]));

    levels.forEach((level, index) => {
      if (index > 0) {
        expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1);
      }
    });
  });

  it('renders exactly one video reveal boundary when the section is published', () => {
    const { container } = renderWithProviders(<HomePage />);

    const video = document.getElementById('video');

    expect(video).not.toBeNull();
    expect(video?.querySelectorAll('[data-motion-section="video"]')).toHaveLength(1);
    expect(container.querySelectorAll('[data-motion-section="video"]')).toHaveLength(1);
  });

  it('renders no video boundary, placeholder, wrapper, or reserved space when omitted', () => {
    state.view = null;

    const { container } = renderWithProviders(<HomePage />);

    expect(document.getElementById('video')).toBeNull();
    expect(container.querySelector('[data-motion-section="video"]')).toBeNull();
    expect(container.querySelector('[data-video-placeholder]')).toBeNull();
    expect(document.getElementById('ecosystem')?.nextElementSibling).toBe(
      document.getElementById('life'),
    );
  });
});
