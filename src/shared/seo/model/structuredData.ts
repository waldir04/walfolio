import { contactDestinations } from '@/shared/config/contact';
import { getUrlPair, pathForLocale, type PageMetadata, type UrlPairId } from '@/shared/config/site';
import { getMessage, type Locale, type Messages } from '@/shared/i18n/messages';

import type { ProductPublication } from './indexability';

/**
 * Allowed JSON-LD builders. Every node is limited to facts present in approved visible content or
 * approved identity records. Email, offers, rating, review, availability, category and operating
 * system are deliberately omitted.
 */

export type WebSiteNode = {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'WebSite';
  readonly name: string;
  readonly url: string;
  readonly inLanguage: Locale;
};

export type PersonNode = {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'Person';
  readonly name: string;
  readonly jobTitle: string;
  readonly url: string;
  readonly sameAs: readonly string[];
};

export type SoftwareApplicationNode = {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'SoftwareApplication';
  readonly name: string;
  readonly description: string;
  readonly url: string;
  readonly inLanguage: Locale;
};

export type JsonLdRecord = WebSiteNode | PersonNode | SoftwareApplicationNode;

const stripTrailingSlash = (value: string): string => value.replace(/\/$/, '');

const absoluteUrl = (origin: string, path: string): string =>
  `${stripTrailingSlash(origin)}${path === '/' ? '/' : path}`;

const productIdForPair = (pairId: UrlPairId): 'walday' | 'walplay' | null => {
  if (pairId === 'walday' || pairId === 'walplay') {
    return pairId;
  }

  return null;
};

export const buildWebSite = (
  messages: Messages,
  origin: string | null,
  locale: Locale,
): WebSiteNode | null => {
  if (origin === null) {
    return null;
  }

  const name = getMessage(messages, 'header.brand');

  if (name.trim() === '') {
    return null;
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name,
    url: absoluteUrl(origin, '/'),
    inLanguage: locale,
  };
};

export const buildPerson = (messages: Messages, origin: string | null): PersonNode | null => {
  if (origin === null) {
    return null;
  }

  const name = getMessage(messages, 'footer.brand');
  const jobTitle = getMessage(messages, 'hero.headline');

  if (name.trim() === '' || jobTitle.trim() === '') {
    return null;
  }

  const sameAs = contactDestinations
    .filter((destination) => destination.kind === 'profile')
    .map((destination) => destination.href);

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle,
    url: absoluteUrl(origin, '/'),
    sameAs,
  };
};

export const buildSoftwareApplication = (
  record: PageMetadata,
  locale: Locale,
  messages: Messages,
  origin: string | null,
  productPublication: ProductPublication,
): SoftwareApplicationNode | null => {
  const productId = productIdForPair(record.pairId);

  if (productId === null || productPublication !== 'published' || origin === null) {
    return null;
  }

  if (record.status !== 'approved') {
    return null;
  }

  const name = getMessage(messages, `ecosystem.products.${productId}.name`);
  const description = getMessage(messages, `ecosystem.products.${productId}.summary`);

  if (name.trim() === '' || description.trim() === '') {
    return null;
  }

  const path = pathForLocale(getUrlPair(productId), locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    url: absoluteUrl(origin, path),
    inLanguage: locale,
  };
};

export const buildStructuredData = (input: {
  readonly record: PageMetadata;
  readonly locale: Locale;
  readonly messages: Messages;
  readonly origin: string | null;
  readonly productPublication: ProductPublication;
}): readonly JsonLdRecord[] => {
  const { record, locale, messages, origin, productPublication } = input;

  if (origin === null || record.pairId === 'notFound') {
    return [];
  }

  if (record.pairId === 'home') {
    const webSite = buildWebSite(messages, origin, locale);
    const person = buildPerson(messages, origin);

    return webSite === null || person === null ? [] : [webSite, person];
  }

  const application = buildSoftwareApplication(
    record,
    locale,
    messages,
    origin,
    productPublication,
  );

  return application === null ? [] : [application];
};
