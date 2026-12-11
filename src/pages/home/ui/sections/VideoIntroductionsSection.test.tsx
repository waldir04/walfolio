import { act, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  fixtureSpanishVideoSectionView,
  fixtureVideoSectionView,
} from '@/test/fixtures/videoIntroductions';
import {
  installIntersectionObserver,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';
import { renderWithProviders } from '@/test/render';

import { VideoIntroductionsSection } from './VideoIntroductionsSection';

const renderSection = () =>
  renderWithProviders(<VideoIntroductionsSection view={fixtureVideoSectionView} />);

const renderSpanishSection = () =>
  renderWithProviders(<VideoIntroductionsSection view={fixtureSpanishVideoSectionView} />, {
    localeProviderProps: { initialLocale: 'es' },
  });

beforeEach(() => {
  installIntersectionObserver();
});

afterEach(() => {
  restoreIntersectionObserver();
  vi.restoreAllMocks();
});

describe('VideoIntroductionsSection', () => {
  it('renders one H2 in the video landmark', () => {
    const { container } = renderSection();

    const section = container.querySelector('section#video');

    expect(section).not.toBeNull();
    expect(section).toHaveAttribute('aria-labelledby', 'video-heading');
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 2 })).toHaveAttribute('id', 'video-heading');
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Fixture introduction heading',
    );
  });

  it('shows both language choices and the selected version label', () => {
    renderSection();

    expect(screen.getByRole('group', { name: 'Fixture language group' })).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(2);
    expect(screen.getByText(/Fixture selected version:/)).toHaveTextContent('English');
  });

  it('switches to the other version paused at its beginning', () => {
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);

    renderSection();

    const firstPlayer = screen.getByLabelText('Fixture introduction video — English');

    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    const secondPlayer = screen.getByLabelText('Fixture introduction video — Español');

    expect(secondPlayer).not.toBe(firstPlayer);
    expect(screen.getByText(/Fixture selected version:/)).toHaveTextContent('Español');
    expect(playSpy).not.toHaveBeenCalled();
  });

  it('does not restart or replace the player when the active language is reselected', () => {
    renderSection();

    const english = screen.getByRole('button', { name: 'English' });
    const firstPlayer = screen.getByLabelText('Fixture introduction video — English');

    fireEvent.click(english);

    expect(screen.getByLabelText('Fixture introduction video — English')).toBe(firstPlayer);
    expect(screen.getByText(/Fixture selected version:/)).toHaveTextContent('English');
  });

  it('discloses the caption limitation and describes the player with it', () => {
    const { container } = renderSection();

    const notice = container.querySelector('#video-caption-notice');

    expect(notice).not.toBeNull();
    expect(notice).toHaveTextContent(fixtureVideoSectionView.captionNotice);
    expect(screen.getByLabelText('Fixture introduction video — English')).toHaveAttribute(
      'aria-describedby',
      'video-caption-notice',
    );
    expect(container.querySelector('track')).toBeNull();
    expect(screen.queryByRole('button', { name: /caption/i })).toBeNull();
    expect(container.textContent ?? '').not.toMatch(/captions available|transcript|WCAG/i);
  });

  it('retains focus on the activated language choice', () => {
    renderSection();

    const spanish = screen.getByRole('button', { name: 'Español' });
    spanish.focus();
    fireEvent.click(spanish);

    expect(spanish).toHaveFocus();
  });

  it('announces a media failure, keeps the section, and remounts on retry', () => {
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);

    const { container } = renderSection();
    const englishPlayer = screen.getByLabelText('Fixture introduction video — English');

    fireEvent.error(englishPlayer);

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('The English fixture introduction could not be loaded.');
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Fixture language group' })).toBeInTheDocument();
    expect(screen.getByText(/Fixture selected version:/)).toHaveTextContent('English');
    expect(container.querySelector('#video-caption-notice')).not.toBeNull();
    expect(screen.queryByLabelText('Fixture introduction video — English')).toBeNull();
    expect(alert).not.toHaveTextContent(/loading|spinner/i);
    expect(container.querySelector('[role="progressbar"], img')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Try the fixture again' }));

    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByLabelText('Fixture introduction video — English')).toBeInTheDocument();
    expect(playSpy).not.toHaveBeenCalled();
  });

  it('isolates the failed version and switches to the other version from the alert', () => {
    renderSection();

    fireEvent.error(screen.getByLabelText('Fixture introduction video — English'));

    expect(screen.getByRole('alert')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Switch fixture version' }));

    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByLabelText('Fixture introduction video — Español')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'English' }));

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/Fixture selected version:/)).toHaveTextContent('English');

    fireEvent.click(screen.getByRole('button', { name: 'Try the fixture again' }));

    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('localizes the alert to the interface language while naming the version in its own language', () => {
    renderSpanishSection();

    fireEvent.click(screen.getByRole('button', { name: 'English' }));
    fireEvent.error(screen.getByLabelText('Fixture introduction video — English'));

    const alert = screen.getByRole('alert');

    expect(alert).toHaveTextContent('La introducción en English no se pudo cargar.');
    expect(screen.getByRole('button', { name: 'Español' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Fixture introduction video — English')).toBeNull();
  });

  it('keeps a neutral frame and version label when the poster is withheld', () => {
    const { container } = renderSection();
    const video = screen.getByLabelText('Fixture introduction video — English');

    expect(video).not.toHaveAttribute('poster');
    expect(video.parentElement).toHaveClass('bg-surface-subtle');
    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByText(/Fixture selected version:/)).toHaveTextContent('English');
  });

  it('never starts playback on load, focus, or viewport entry', () => {
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);

    renderSection();

    const video = screen.getByLabelText('Fixture introduction video — English');

    act(() => {
      video.focus();
      triggerIntersection(true);
    });

    expect(playSpy).not.toHaveBeenCalled();
  });
});
