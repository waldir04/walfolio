import type { ReactElement } from 'react';

import type { CaptionTrack } from '../model/introVideos';
import type { VideoVersionView } from '../model/sectionContent';

import { useNearViewport } from './useNearViewport';

export type VideoPlayerProps = {
  readonly version: VideoVersionView;
  /** Production passes `null`; a fixture-approved track exercises the future-path test only. */
  readonly captionTrack?: CaptionTrack | null;
  readonly captionNoticeId?: string;
  readonly showError?: boolean;
  readonly errorMessage?: string;
  readonly retryLabel?: string;
  readonly otherVersionLabel?: string;
  readonly onError?: () => void;
  readonly onRetry?: () => void;
  readonly onOtherVersion?: () => void;
};

const frameClassName = 'relative w-full rounded-media bg-surface-subtle shadow-small';

const errorActionClassName =
  'inline-flex min-h-(--layout-target-min) min-w-(--layout-target-min) items-center justify-center rounded-button px-(--space-3) py-(--space-2) font-nav';

/**
 * One native media element per selected version and retry attempt. It never starts playback on its
 * own, repeats, or mutes itself, uses `preload="none"`, and withholds the poster until the frame
 * approaches the viewport. Production passes `captionTrack={null}`, so no caption UI is authored in the MVP. On a
 * media error the frame is replaced by an announced recovery panel; a poster failure simply leaves
 * the neutral token frame, never a substitute image.
 */
export const VideoPlayer = ({
  version,
  captionTrack = null,
  captionNoticeId,
  showError = false,
  errorMessage = '',
  retryLabel = '',
  otherVersionLabel = '',
  onError,
  onRetry,
  onOtherVersion,
}: VideoPlayerProps): ReactElement => {
  const { ref, nearViewport } = useNearViewport();

  return (
    <div ref={ref} className={frameClassName} style={{ aspectRatio: version.poster.aspectRatio }}>
      {showError ? (
        <div
          role="alert"
          className="flex h-full flex-col justify-center gap-(--space-4) p-(--space-5)"
        >
          <p className="text-md text-navy-800">{errorMessage}</p>
          <div className="flex flex-wrap gap-(--space-3)">
            <button
              type="button"
              onClick={onRetry}
              className={`${errorActionClassName} bg-navy-800 text-white`}
            >
              {retryLabel}
            </button>
            {onOtherVersion === undefined ? null : (
              <button
                type="button"
                onClick={onOtherVersion}
                className={`${errorActionClassName} border border-border-subtle bg-white text-navy-800`}
              >
                {otherVersionLabel}
              </button>
            )}
          </div>
        </div>
      ) : (
        <video
          controls
          preload="none"
          width={version.poster.width}
          height={version.poster.height}
          poster={nearViewport ? version.poster.src : undefined}
          src={version.videoSrc}
          aria-label={version.playerName}
          aria-describedby={captionNoticeId}
          onError={onError}
          className="block h-full w-full rounded-media"
        >
          {captionTrack === null ? null : (
            <track kind="captions" src={captionTrack.src} srcLang={captionTrack.language} />
          )}
        </video>
      )}
    </div>
  );
};
