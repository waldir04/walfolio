import type { Messages } from '@/shared/i18n/messages';
import type { AssetView } from '@/shared/ui/AssetSlot';

import type {
  LifeContentRecord,
  LifeImageRecord,
  LifeSectionAvailability,
  LifeSectionView,
} from './lifeContent';

export type ResolveLifeSectionInput = {
  readonly content: LifeContentRecord;
  /** Omitted or unapproved images never render; the section stays published text-only. */
  readonly image?: LifeImageRecord;
  readonly messages: Messages;
};

type LeafRead =
  | { readonly status: 'ok'; readonly value: string }
  | { readonly status: 'missing' }
  | { readonly status: 'blank' };

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

/**
 * Reads a dotted key without throwing. A resolver must map a missing or blank key to an omission
 * reason rather than surfacing a raw key or an empty string.
 */
const readLeaf = (messages: Messages, key: string): LeafRead => {
  let current: unknown = messages;

  for (const segment of key.split('.')) {
    if (!isRecord(current) || !Object.hasOwn(current, segment)) {
      return { status: 'missing' };
    }

    current = current[segment];
  }

  if (typeof current !== 'string') {
    return { status: 'missing' };
  }

  return current.trim() === '' ? { status: 'blank' } : { status: 'ok', value: current };
};

const hasText = (value: string | null): value is string => value !== null && value.trim() !== '';

const hasPositiveDimensions = (image: LifeImageRecord): boolean =>
  typeof image.width === 'number' &&
  Number.isInteger(image.width) &&
  image.width > 0 &&
  typeof image.height === 'number' &&
  Number.isInteger(image.height) &&
  image.height > 0;

const hasRecordedConsent = (image: LifeImageRecord): boolean =>
  image.thirdPartyConsent === 'recorded' || image.thirdPartyConsent === 'not-applicable';

/**
 * Maps an approved and complete image record to a resolved meaningful asset. Every missing or
 * unapproved field drops only the image; it never omits the section.
 */
const resolveImage = (image: LifeImageRecord | undefined, messages: Messages): AssetView | null => {
  if (image === undefined || image.status !== 'approved') {
    return null;
  }

  if (
    !hasText(image.src) ||
    !hasText(image.altKey) ||
    !hasText(image.aspectRatio) ||
    !hasText(image.rights) ||
    !hasText(image.approvalReference) ||
    !hasPositiveDimensions(image) ||
    !hasRecordedConsent(image)
  ) {
    return null;
  }

  const alt = readLeaf(messages, image.altKey);

  if (alt.status !== 'ok') {
    return null;
  }

  return {
    id: image.id,
    role: 'meaningful',
    source: 'approved',
    src: image.src,
    alt: alt.value,
    aspectRatio: image.aspectRatio,
    context: 'life',
  };
};

/**
 * Pure availability gate for the Life Outside Code section. It publishes only approved content with
 * a non-empty approval reference and resolvable, non-blank copy in the active locale.
 */
export const resolveLifeSection = ({
  content,
  image,
  messages,
}: ResolveLifeSectionInput): LifeSectionAvailability => {
  if (content.status === 'pending') {
    return { status: 'omitted', reason: 'content-pending' };
  }

  if (content.status === 'withdrawn') {
    return { status: 'omitted', reason: 'content-withdrawn' };
  }

  if (!hasText(content.approvalReference)) {
    return { status: 'omitted', reason: 'approval-reference-missing' };
  }

  const heading = readLeaf(messages, content.headingKey);
  const body = readLeaf(messages, content.bodyKey);

  if (heading.status === 'missing' || body.status === 'missing') {
    return { status: 'omitted', reason: 'copy-key-missing' };
  }

  if (heading.status === 'blank' || body.status === 'blank') {
    return { status: 'omitted', reason: 'copy-blank' };
  }

  const view: LifeSectionView = {
    heading: heading.value,
    body: body.value,
    image: resolveImage(image, messages),
  };

  return { status: 'published', view };
};
