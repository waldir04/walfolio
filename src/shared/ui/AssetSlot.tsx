import type { ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import { cx } from '@/shared/lib/cx';

export type AssetRole = 'meaningful' | 'decorative';
export type AssetSource = 'approved' | 'pending' | 'preview';

/** A resolved asset, supplied by the page composition. */
export type AssetView = {
  readonly id: string;
  readonly role: AssetRole;
  readonly source: AssetSource;
  readonly src: string | null;
  readonly alt: string | null;
  readonly aspectRatio: string;
  readonly context: string;
};

export type AssetSlotProps = {
  readonly asset: AssetView;
  readonly className?: string;
  readonly loading?: 'lazy' | 'eager';
  readonly width?: number;
  readonly height?: number;
  /** Reports a failed approved-image load so callers can preserve layout without a substitute. */
  readonly onError?: () => void;
};

/**
 * Renders an `<img>` only for an approved asset with a real source, declaring its aspect ratio.
 * Decorative assets are hidden from assistive technology; meaningful assets require alt text.
 * Pending assets render a marked, aspect-ratio slot — never a stock, AI, or fabricated visual.
 * `preview` assets are a development-only path for the review entry and fail closed in a
 * production build.
 */
export const AssetSlot = ({
  asset,
  className,
  loading = 'lazy',
  width,
  height,
  onError,
}: AssetSlotProps): ReactElement => {
  const messages = useMessages();

  if (asset.source === 'preview') {
    if (!import.meta.env.DEV || asset.src === null) {
      return <span aria-hidden="true" data-preview-asset-blocked={asset.id} />;
    }

    const decorative = asset.role === 'decorative';

    return (
      <img
        src={asset.src}
        alt={decorative ? '' : (asset.alt ?? '')}
        width={width}
        height={height}
        loading={loading}
        onError={onError}
        aria-hidden={decorative ? true : undefined}
        data-preview-asset={asset.id}
        style={{ aspectRatio: asset.aspectRatio }}
        className={cx('h-auto w-full rounded-media object-cover', className)}
      />
    );
  }

  if (asset.source === 'approved' && asset.src !== null) {
    const decorative = asset.role === 'decorative';

    return (
      <img
        src={asset.src}
        alt={decorative ? '' : (asset.alt ?? '')}
        width={width}
        height={height}
        loading={loading}
        onError={onError}
        aria-hidden={decorative ? true : undefined}
        style={{ aspectRatio: asset.aspectRatio }}
        className={cx('h-auto w-full rounded-media object-cover', className)}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      data-pending-asset={asset.id}
      className={cx(
        'flex items-center justify-center rounded-media border border-dashed border-magenta-accent bg-surface-card-alt p-(--space-4) text-center text-sm text-text-muted',
        className,
      )}
      style={{ aspectRatio: asset.aspectRatio }}
    >
      {messages.common.pendingAsset}
    </div>
  );
};
