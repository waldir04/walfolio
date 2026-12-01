import { statSync } from 'node:fs';
import { join } from 'node:path';

import { afterEach, describe, expect, it, vi } from 'vitest';

import { fixtureVideoRecord } from '@/test/fixtures/videoIntroductions';

import {
  INTRO_VIDEO_RIGHTS,
  isVideoApproved,
  pendingIntroVideos,
  toPublicAssetSrc,
  type Approval,
  type IntroVideoAsset,
  type IntroVideoRecord,
  type PosterAsset,
} from './introVideos';

const publicDirectory = join(process.cwd(), 'public');

const approvedAssets = (record: IntroVideoRecord): readonly IntroVideoAsset[] =>
  [record.en, record.es].filter((asset) => isVideoApproved(asset.approval));

const missingApprovedFiles = (record: IntroVideoRecord): readonly string[] =>
  approvedAssets(record).flatMap((asset) => {
    const sources = [asset.videoSrc, asset.poster?.src ?? null].filter(
      (src): src is string => src !== null,
    );

    return sources.filter((src) => {
      try {
        return statSync(join(publicDirectory, src.replace(/^\//, ''))).size === 0;
      } catch {
        return true;
      }
    });
  });

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('intro video asset record', () => {
  it('declares exactly the en and es own-language records', () => {
    expect(Object.keys(pendingIntroVideos).sort()).toEqual(['en', 'es']);
    expect(pendingIntroVideos.en.language).toBe('en');
    expect(pendingIntroVideos.es.language).toBe('es');
    expect(pendingIntroVideos.en.labelKey).toBe('common.languages.en');
    expect(pendingIntroVideos.es.labelKey).toBe('common.languages.es');
  });

  it('requires an approved record to carry a non-empty approval reference', () => {
    expect(
      isVideoApproved({ status: 'approved', approvalReference: 'owner-approved', notes: null }),
    ).toBe(true);
    expect(isVideoApproved({ status: 'approved', approvalReference: '   ', notes: null })).toBe(
      false,
    );
    expect(
      isVideoApproved({
        status: 'pending',
        approvalReference: null,
        notes: 'awaiting owner delivery',
      }),
    ).toBe(false);
  });

  it('keeps both production versions pending and sources absent', () => {
    for (const version of [pendingIntroVideos.en, pendingIntroVideos.es]) {
      expect(version.approval.status).toBe('pending');
      expect(version.videoSrc).toBeNull();
      expect(version.poster).toBeNull();
      expect(version.videoFormat).toBe('video/mp4');
    }
  });

  it('keeps the future caption and transcript fields null in the MVP', () => {
    for (const version of [pendingIntroVideos.en, pendingIntroVideos.es]) {
      expect(version.captionTrack).toBeNull();
      expect(version.transcript).toBeNull();
      expect(version.durationSeconds).toBeNull();
    }
  });

  it('records the D-006 owner-produced rights position', () => {
    expect(pendingIntroVideos.en.rights).toBe(INTRO_VIDEO_RIGHTS);
    expect(pendingIntroVideos.es.rights).toBe(INTRO_VIDEO_RIGHTS);
  });

  it('requires a poster approval separate from the video approval', () => {
    const poster: PosterAsset = {
      src: '/media/introductions/poster.jpg',
      width: 1920,
      height: 1080,
      aspectRatio: '16 / 9',
      hasLocalizedText: false,
      approval: { status: 'pending', approvalReference: null, notes: 'poster pending' },
    };

    expect(isVideoApproved(poster.approval)).toBe(false);

    const unapproved: Approval = {
      status: 'approved',
      approvalReference: ' ',
      notes: null,
    };

    expect(isVideoApproved(unapproved)).toBe(false);
  });

  it('keeps every approved recording and poster first-party and well-formed', () => {
    const approved = approvedAssets(fixtureVideoRecord);

    expect(approved).toHaveLength(2);

    for (const asset of approved) {
      expect(asset.videoFormat).toBe('video/mp4');
      expect(asset.videoSrc).toMatch(/^\/media\/introductions\/[^/]+\.mp4$/);
      expect(asset.videoSrc).not.toMatch(/^https?:|analytics|tracking|download/i);
      expect(asset.poster).not.toBeNull();

      if (asset.poster === null) {
        throw new Error('An approved fixture recording must have a poster.');
      }

      expect(isVideoApproved(asset.poster.approval)).toBe(true);
      expect(asset.poster.src).toMatch(/\.(jpe?g|png|webp)$/i);
      expect(Number.isInteger(asset.poster.width)).toBe(true);
      expect(Number.isInteger(asset.poster.height)).toBe(true);
      expect(asset.poster.width).toBeGreaterThan(0);
      expect(asset.poster.height).toBeGreaterThan(0);

      const [aspectWidth, aspectHeight] = asset.poster.aspectRatio
        .split('/')
        .map((part) => Number(part.trim()));

      expect(aspectWidth).toBeGreaterThan(0);
      expect(aspectHeight).toBeGreaterThan(0);
      expect((aspectWidth ?? 0) / (aspectHeight ?? 1)).toBeCloseTo(
        asset.poster.width / asset.poster.height,
        5,
      );
    }
  });

  it('runs the file existence check only for approved production records', () => {
    expect(approvedAssets(pendingIntroVideos)).toHaveLength(0);
    expect(missingApprovedFiles(pendingIntroVideos)).toEqual([]);
  });

  it('adds the build base prefix exactly once', () => {
    expect(toPublicAssetSrc('/media/introductions/introduction-en.mp4')).toBe(
      '/media/introductions/introduction-en.mp4',
    );

    vi.stubEnv('BASE_URL', '/portfolio/');

    expect(toPublicAssetSrc('/media/introductions/introduction-en.mp4')).toBe(
      '/portfolio/media/introductions/introduction-en.mp4',
    );
    expect(toPublicAssetSrc('/portfolio/media/introductions/introduction-en.mp4')).toBe(
      '/portfolio/media/introductions/introduction-en.mp4',
    );
  });
});
