import { fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { LocaleProvider } from '@/shared/i18n/locale';
import {
  installIntersectionObserver,
  restoreIntersectionObserver,
} from '@/test/intersectionObserver';

import { previewMetadata } from './config';
import { previewCatalogues } from './i18n';
import { PreviewHomePage } from './ui/PreviewHomePage';

beforeEach(() => {
  installIntersectionObserver();
});

afterEach(() => {
  restoreIntersectionObserver();
});

const renderPreview = (): ReturnType<typeof render> =>
  render(
    <LocaleProvider metadata={previewMetadata} overridesByLocale={previewCatalogues}>
      <PreviewHomePage />
    </LocaleProvider>,
  );

describe('Development preview landing page', () => {
  it('renders the ten ordered regions with preview media and without pending markers', () => {
    const { container } = renderPreview();

    const orderedIds = [
      'header',
      'top',
      'skills',
      'about',
      'experience',
      'ecosystem',
      'video',
      'life',
      'contact',
      'footer',
    ];

    for (const id of orderedIds) {
      expect(document.getElementById(id), `missing #${id}`).not.toBeNull();
    }

    const positions = orderedIds.map((id) =>
      Array.from(document.querySelectorAll('*')).indexOf(document.getElementById(id) as Element),
    );

    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(container.querySelectorAll('main > section')).toHaveLength(8);
    expect(container.querySelectorAll('[data-pending-content]')).toHaveLength(0);
    const videoSection = document.getElementById('video') as HTMLElement;
    const video = videoSection.querySelector('video');

    expect(video).not.toBeNull();
    expect(video?.hasAttribute('controls')).toBe(true);
    expect(video?.getAttribute('src')).toContain('preview-en.mp4');
    expect(container.querySelectorAll('img[data-preview-asset]').length).toBeGreaterThan(0);
    expect(screen.getByRole('group', { name: 'Video language' })).toBeInTheDocument();

    fireEvent.click(within(videoSection).getByRole('button', { name: 'Español' }));

    expect(videoSection.querySelector('video')?.getAttribute('src')).toContain('preview-es.mp4');
  });

  it('switches the preview interface and approved life copy to Spanish in place', () => {
    renderPreview();

    const header = screen.getByRole('banner');

    fireEvent.click(within(header).getByRole('button', { name: 'Español' }));

    expect(document.documentElement.lang).toBe('es');
    expect(document.title).toBe('Walfolio — Vista previa de desarrollo');
    expect(
      screen.getByRole('heading', { level: 2, name: 'Habilidades y capacidades' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'La vida fuera del código' }),
    ).toBeInTheDocument();
    expect(within(header).getByRole('button', { name: /Español/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('keeps the preview noindex and marks it as development-only', () => {
    renderPreview();

    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
      'noindex',
    );
    expect(document.querySelector('[data-preview-banner]')).not.toBeNull();
  });
});
