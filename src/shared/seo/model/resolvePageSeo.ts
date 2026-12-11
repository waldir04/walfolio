import {
  buildCanonicalLink,
  getUrlPair,
  indexabilityApprovals,
  pageMetadata,
  type AlternateLink,
  type IndexabilityApproval,
  type IndexablePairId,
  type PageKey,
  type PageMetadata,
} from '@/shared/config/site';
import { getMessage, type Locale, type Messages } from '@/shared/i18n/messages';

import { resolveRobots, type ProductPublication } from './indexability';
import { buildStructuredData, type JsonLdRecord } from './structuredData';

/**
 * Resolves one page/locale record into the complete immutable document-head payload.
 *
 * Guards are atomic: no origin suppresses every absolute URL; no approved share image (including
 * alt approval) suppresses the whole Open Graph record; `noindex` suppresses canonical,
 * alternates, Open Graph and URL-bearing JSON-LD. Resolution is pure and never touches the DOM.
 */

export type OpenGraphRecord = {
  readonly title: string;
  readonly description: string;
  readonly type: 'website';
  readonly url: string;
  readonly image: string;
  readonly imageWidth: 1200;
  readonly imageHeight: 630;
  readonly imageAlt: string;
  readonly locale: 'en_US' | 'es_ES';
  readonly localeAlternate: 'en_US' | 'es_ES';
};

export type ResolvedPageSeo = {
  readonly lang: Locale;
  readonly title: string;
  readonly description: string | null;
  readonly robots: 'index' | 'noindex';
  readonly canonical: string | null;
  readonly alternates: readonly AlternateLink[];
  readonly openGraph: OpenGraphRecord | null;
  readonly structuredData: readonly JsonLdRecord[];
};

export type ResolvePageSeoInput = {
  readonly record: PageMetadata;
  readonly locale: Locale;
  readonly messages: Messages;
  readonly origin: string | null;
  /** `published` only for a product pair whose catalog publication is published. */
  readonly productPublication?: ProductPublication;
};

const metadataKey = (pairId: IndexablePairId, locale: Locale): PageKey => {
  if (pairId === 'home') {
    return locale === 'es' ? 'homeEs' : 'home';
  }

  if (pairId === 'walday') {
    return locale === 'es' ? 'waldayEs' : 'walday';
  }

  if (pairId === 'walplay') {
    return locale === 'es' ? 'walplayEs' : 'walplay';
  }

  return locale === 'es' ? 'notFoundEs' : 'notFound';
};

const pairRecords = (pairId: IndexablePairId): readonly [PageMetadata, PageMetadata] => [
  pageMetadata[metadataKey(pairId, 'en')],
  pageMetadata[metadataKey(pairId, 'es')],
];

const approvalFor = (pairId: IndexablePairId): IndexabilityApproval =>
  pairId === 'notFound'
    ? { approved: false, approvalReference: null }
    : indexabilityApprovals[pairId];

const isIndexablePair = (pairId: PageMetadata['pairId']): pairId is IndexablePairId =>
  pairId === 'home' || pairId === 'walday' || pairId === 'walplay' || pairId === 'notFound';

const absoluteUrl = (origin: string, path: string): string =>
  buildCanonicalLink(origin, path) ?? `${origin}${path}`;

const buildAlternates = (pairId: IndexablePairId, origin: string): readonly AlternateLink[] => {
  const pair = getUrlPair(pairId);
  const english = buildCanonicalLink(origin, pair.enPath);
  const spanish = buildCanonicalLink(origin, pair.esPath);

  if (english === null || spanish === null) {
    return [];
  }

  return [
    { hreflang: 'en', href: english },
    { hreflang: 'es', href: spanish },
    { hreflang: 'x-default', href: english },
  ];
};

const resolveOpenGraph = (input: {
  readonly record: PageMetadata;
  readonly locale: Locale;
  readonly messages: Messages;
  readonly origin: string | null;
  readonly robots: 'index' | 'noindex';
  readonly title: string;
  readonly description: string | null;
  readonly canonical: string | null;
}): OpenGraphRecord | null => {
  const { record, locale, messages, origin, robots, title, description, canonical } = input;

  if (robots !== 'index' || origin === null || canonical === null) {
    return null;
  }

  if (record.status !== 'approved' || record.share === null || description === null) {
    return null;
  }

  const { image } = record.share;
  const altApproval = image.altApprovalReference;

  if (image.altKey === null || altApproval === null || altApproval.trim() === '') {
    return null;
  }

  const imageAlt = getMessage(messages, image.altKey);

  return {
    title,
    description,
    type: 'website',
    url: canonical,
    image: absoluteUrl(origin, image.src),
    imageWidth: image.width,
    imageHeight: image.height,
    imageAlt,
    locale: locale === 'es' ? 'es_ES' : 'en_US',
    localeAlternate: locale === 'es' ? 'en_US' : 'es_ES',
  };
};

export const resolvePageSeo = (input: ResolvePageSeoInput): ResolvedPageSeo => {
  const { record, locale, messages, origin } = input;
  const pair = getUrlPair(record.pairId);

  if (pair.preview) {
    return {
      lang: locale,
      title: getMessage(messages, record.titleKey),
      description:
        record.status === 'approved' ? getMessage(messages, record.descriptionKey) : null,
      robots: 'noindex',
      canonical: null,
      alternates: [],
      openGraph: null,
      structuredData: [],
    };
  }

  if (!isIndexablePair(record.pairId)) {
    throw new Error(`Unknown indexable pair id "${record.pairId}".`);
  }

  if (record.path !== pair.enPath && record.path !== pair.esPath) {
    throw new Error(`SEO record path "${record.path}" does not belong to pair "${record.pairId}".`);
  }

  const title = getMessage(messages, record.titleKey);
  const description =
    record.status === 'approved' ? getMessage(messages, record.descriptionKey) : null;

  const robots = resolveRobots({
    pair,
    pairId: record.pairId,
    approval: approvalFor(record.pairId),
    records: pairRecords(record.pairId),
    productPublication: input.productPublication ?? null,
    messages,
  });

  const canonical =
    robots === 'index' && origin !== null ? buildCanonicalLink(origin, record.path) : null;

  const alternates =
    robots === 'index' && origin !== null ? buildAlternates(record.pairId, origin) : [];

  const openGraph = resolveOpenGraph({
    record,
    locale,
    messages,
    origin,
    robots,
    title,
    description,
    canonical,
  });

  const structuredData =
    robots === 'index'
      ? buildStructuredData({
          record,
          locale,
          messages,
          origin,
          productPublication: input.productPublication ?? null,
        })
      : [];

  return {
    lang: locale,
    title,
    description,
    robots,
    canonical,
    alternates,
    openGraph,
    structuredData,
  };
};
