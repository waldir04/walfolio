import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { fixtureCaptionTrack, fixtureVideoSectionView } from '@/test/fixtures/videoIntroductions';
import {
  installIntersectionObserver,
  restoreIntersectionObserver,
  triggerIntersection,
} from '@/test/intersectionObserver';

import playerSource from './VideoPlayer.tsx?raw';
import { VideoPlayer } from './VideoPlayer';

const firstVersion = fixtureVideoSectionView.versions.at(0);

if (firstVersion === undefined) {
  throw new Error('The fixture must expose an English version.');
}

const englishVersion = firstVersion;

const renderPlayer = (
  options: { readonly captionTrack?: typeof fixtureCaptionTrack | null } = {},
) =>
  render(
    <VideoPlayer
      version={englishVersion}
      captionTrack={options.captionTrack ?? null}
      captionNoticeId="video-caption-notice"
    />,
  );

beforeEach(() => {
  installIntersectionObserver();
});

afterEach(() => {
  restoreIntersectionObserver();
  vi.restoreAllMocks();
});

describe('VideoPlayer', () => {
  it('renders one native player with declared dimensions and an accessible name', () => {
    renderPlayer();

    const video = screen.getByLabelText('Fixture introduction video — English');

    expect(video.tagName).toBe('VIDEO');
    expect(video).toHaveAttribute('controls');
    expect(video).toHaveAttribute('preload', 'none');
    expect(video).toHaveAttribute('width', '1920');
    expect(video).toHaveAttribute('height', '1080');
    expect(video).toHaveAttribute('src', '/media/introductions/fixture-video-en.mp4');
    expect(video).toHaveAttribute('aria-describedby', 'video-caption-notice');
  });

  it('renders no track or caption UI when the production track is null', () => {
    const { container } = renderPlayer();

    expect(container.querySelector('track')).toBeNull();
    expect(screen.queryByText(/captions? (on|available)/i)).toBeNull();
  });

  it('renders a fixture-approved caption track without replacing the player', () => {
    const { container } = renderPlayer({ captionTrack: fixtureCaptionTrack });

    const track = container.querySelector('track');

    expect(track).toHaveAttribute('kind', 'captions');
    expect(track).toHaveAttribute('src', fixtureCaptionTrack.src);
    expect(track).toHaveAttribute('srclang', 'en');
    expect(screen.getByLabelText('Fixture introduction video — English').tagName).toBe('VIDEO');
  });

  it('never autoplays, loops, mutes, lazily loads, or supplies a fallback source', () => {
    const { container } = renderPlayer();

    const video = screen.getByLabelText('Fixture introduction video — English');

    expect(video).not.toHaveAttribute('autoplay');
    expect(video).not.toHaveAttribute('loop');
    expect(video).not.toHaveAttribute('muted');
    expect(video).not.toHaveAttribute('loading');
    expect(container.querySelector('source')).toBeNull();
    expect(container.querySelector('a, button')).toBeNull();
  });

  it('exposes no shared duration, progress control, or download affordance', () => {
    const { container } = renderPlayer();

    expect(container.querySelector('progress, input, [role="slider"]')).toBeNull();
    expect(container.querySelectorAll('a')).toHaveLength(0);
    expect(container.textContent ?? '').not.toMatch(/\b\d{1,2}:\d{2}\b/);
  });

  it('withholds the poster until the frame approaches the viewport', () => {
    renderPlayer();

    const video = screen.getByLabelText('Fixture introduction video — English');

    expect(video).not.toHaveAttribute('poster');

    act(() => {
      triggerIntersection(true);
    });

    expect(video).toHaveAttribute('poster', '/media/introductions/fixture-poster-en.jpg');
  });

  it('toggles a fixture caption track for each language without changing the frame', () => {
    for (const language of ['en', 'es'] as const) {
      const version = fixtureVideoSectionView.versions.find((item) => item.language === language);

      if (version === undefined) {
        throw new Error(`The fixture must expose a ${language} version.`);
      }
      const track = { ...fixtureCaptionTrack, language };
      const { container, rerender } = render(
        <VideoPlayer version={version} captionTrack={track} />,
      );

      const frame = container.firstElementChild;
      const video = screen.getByLabelText(`Fixture introduction video — ${version.label}`);

      expect(container.querySelector('track')).toHaveAttribute('srclang', language);

      rerender(<VideoPlayer version={version} captionTrack={null} />);

      expect(container.firstElementChild).toBe(frame);
      expect(container.querySelector('video')).toBe(video);
      expect(container.querySelector('track')).toBeNull();
    }
  });

  it('adds no custom key handler or focus trap to the native player', () => {
    expect(playerSource).not.toMatch(/onKeyDown|tabIndex|focus-trap/i);
  });

  it('replaces only the media element with an announced recovery panel', () => {
    const onRetry = vi.fn();
    const onOtherVersion = vi.fn();
    const { container } = render(
      <VideoPlayer
        version={englishVersion}
        showError
        errorMessage="The English version could not be loaded."
        retryLabel="Try again"
        otherVersionLabel="View Español"
        onRetry={onRetry}
        onOtherVersion={onOtherVersion}
      />,
    );

    expect(container.querySelector('video')).toBeNull();
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('[role="progressbar"]')).toBeNull();

    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('The English version could not be loaded.');

    const actions = screen.getAllByRole('button');
    expect(actions[0]).toHaveTextContent('Try again');
    expect(actions[1]).toHaveTextContent('View Español');

    for (const action of actions) {
      expect(action).toHaveClass('min-h-(--layout-target-min)');
      expect(action).toHaveClass('min-w-(--layout-target-min)');
    }

    fireEvent.click(actions[0] as HTMLElement);
    fireEvent.click(actions[1] as HTMLElement);

    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onOtherVersion).toHaveBeenCalledTimes(1);
    expect(container.firstElementChild).toHaveClass('bg-surface-subtle');
  });

  it('does not call play on mount, focus, or intersection', () => {
    const playSpy = vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);

    renderPlayer();

    const video = screen.getByLabelText('Fixture introduction video — English');
    act(() => {
      video.focus();
      triggerIntersection(true);
    });

    expect(playSpy).not.toHaveBeenCalled();
  });
});
