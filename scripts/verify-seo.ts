import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { JSDOM } from 'jsdom';

/**
 * Build-time SEO verification gate.
 *
 * Loads the same TypeScript record and resolver modules the app uses through Vite SSR, then proves
 * the shipped `dist/` artifacts agree with them: approved unique records, complete-but-atomic head
 * tags, allowed JSON-LD, generated site files, share-image dimensions and preview isolation. Every
 * missing approval is reported by name and fails the build; no value is invented to pass.
 */

type Locale = 'en' | 'es';

type RecordStatus = 'pending' | 'approved';

type ShareImageRecord = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly altKey: string | null;
  readonly altApprovalReference: string | null;
};

type PageMetadata = {
  readonly pairId: string;
  readonly path: string;
  readonly status: RecordStatus;
  readonly titleKey: string;
  readonly descriptionKey: string | null;
  readonly approvalReference: string | null;
  readonly share: {
    readonly image: ShareImageRecord;
  } | null;
};

type AlternateLink = { readonly hreflang: string; readonly href: string };

type JsonLdNode = Record<string, unknown> & {
  readonly '@context': string;
  readonly '@type': string;
};

type ResolvedPageSeo = {
  readonly lang: Locale;
  readonly title: string;
  readonly description: string | null;
  readonly robots: 'index' | 'noindex';
  readonly canonical: string | null;
  readonly alternates: readonly AlternateLink[];
  readonly openGraph: {
    readonly title: string;
    readonly description: string;
    readonly url: string;
    readonly image: string;
    readonly imageAlt: string;
  } | null;
  readonly structuredData: readonly JsonLdNode[];
};

type SiteModule = {
  readonly pageMetadata: Readonly<Record<string, PageMetadata>>;
  readonly getUrlPair: (id: string) => { readonly enPath: string; readonly esPath: string };
  readonly pathForLocale: (
    pair: { readonly enPath: string; readonly esPath: string },
    locale: Locale,
  ) => string;
  readonly siteOrigin: { readonly baseUrl: string | null };
};

type I18nModule = {
  readonly resolveMessages: (locale: Locale) => unknown;
};

type SeoModule = {
  readonly resolvePageSeo: (input: {
    readonly record: PageMetadata;
    readonly locale: Locale;
    readonly messages: unknown;
    readonly origin: string | null;
    readonly productPublication: 'published' | 'unpublished' | null;
  }) => ResolvedPageSeo;
};

type CatalogModule = {
  readonly getProduct: (id: 'walday' | 'walplay') => {
    readonly publication: 'published' | 'unpublished';
  };
};

type SiteFilesModule = {
  readonly buildRobots: (origin: string | null) => string;
  readonly buildSitemap: (
    pages: readonly { readonly canonical: string; readonly alternates: readonly AlternateLink[] }[],
    origin: string | null,
  ) => string;
};

type ImageDimensionsModule = {
  readonly readImageDimensions: (
    bytes: Uint8Array,
  ) => { readonly width: number; readonly height: number } | null;
};

const PUBLISHED = [
  { pairId: 'home', locale: 'en', outFile: 'index.html' },
  { pairId: 'home', locale: 'es', outFile: 'es/index.html' },
  { pairId: 'walday', locale: 'en', outFile: 'products/walday/index.html' },
  { pairId: 'walday', locale: 'es', outFile: 'es/products/walday/index.html' },
  { pairId: 'walplay', locale: 'en', outFile: 'products/walplay/index.html' },
  { pairId: 'walplay', locale: 'es', outFile: 'es/products/walplay/index.html' },
] as const;

const metadataKey = (pairId: string, locale: Locale): string => {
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

const origin = (): string => {
  const value = process.env.SEO_ORIGIN;
  return value ?? 'https://walfolio.waldir04.workers.dev';
};

const FORBIDDEN_PROPERTIES = new Set([
  'aggregateRating',
  'review',
  'rating',
  'offers',
  'price',
  'availability',
  'priceCurrency',
  'installUrl',
  'downloadUrl',
]);

const collectForbidden = (value: unknown, found: string[]): void => {
  if (Array.isArray(value)) {
    value.forEach((item) => collectForbidden(item, found));
    return;
  }

  if (typeof value !== 'object' || value === null) {
    return;
  }

  for (const [key, child] of Object.entries(value)) {
    if (FORBIDDEN_PROPERTIES.has(key)) {
      found.push(key);
    }

    collectForbidden(child, found);
  }
};

const checkAbsoluteUrls = (node: unknown, expectedOrigin: string, failures: string[]): void => {
  if (Array.isArray(node)) {
    node.forEach((item) => checkAbsoluteUrls(item, expectedOrigin, failures));
    return;
  }

  if (typeof node !== 'object' || node === null) {
    return;
  }

  for (const [key, value] of Object.entries(node)) {
    if ((key === 'url' || key === 'image') && typeof value === 'string') {
      if (!value.startsWith(`${expectedOrigin}/`)) {
        failures.push(`JSON-LD ${key} "${value}" is not absolute under the approved origin`);
      }
    }

    if (key === 'sameAs' && Array.isArray(value)) {
      for (const href of value) {
        if (typeof href !== 'string' || !href.startsWith('https://')) {
          failures.push(`JSON-LD sameAs entry "${String(href)}" is not an absolute HTTPS URL`);
        }
      }
    }

    checkAbsoluteUrls(value, expectedOrigin, failures);
  }
};

const run = async (): Promise<void> => {
  const failures: string[] = [];
  const { createServer } = await import('vite');
  const server = await createServer({
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true },
  });

  try {
    const site = (await server.ssrLoadModule('/src/shared/config/site.ts')) as SiteModule;
    const i18n = (await server.ssrLoadModule('/src/shared/i18n/es.ts')) as I18nModule;
    const seo = (await server.ssrLoadModule(
      '/src/shared/seo/model/resolvePageSeo.ts',
    )) as SeoModule;
    const catalog = (await server.ssrLoadModule(
      '/src/entities/product/model/catalog.ts',
    )) as CatalogModule;
    const siteFiles = (await server.ssrLoadModule(
      '/src/shared/seo/model/siteFiles.ts',
    )) as SiteFilesModule;
    const images = (await server.ssrLoadModule(
      '/src/shared/seo/model/imageDimensions.ts',
    )) as ImageDimensionsModule;

    const approvedOrigin = site.siteOrigin.baseUrl;

    if (approvedOrigin === null) {
      failures.push('Site origin is not approved; no absolute URL may be emitted.');
    }

    const resolvedPages: {
      readonly key: string;
      readonly resolved: ResolvedPageSeo;
      readonly record: PageMetadata;
      readonly outFile: string;
    }[] = [];

    const titles: { readonly key: string; readonly value: string }[] = [];
    const descriptions: { readonly key: string; readonly value: string }[] = [];

    for (const target of PUBLISHED) {
      const key = metadataKey(target.pairId, target.locale);
      const record = site.pageMetadata[key];

      if (record === undefined) {
        failures.push(`Missing metadata record "${key}"`);
        continue;
      }

      const pair = site.getUrlPair(target.pairId);
      const expectedPath = site.pathForLocale(pair, target.locale);

      if (record.status !== 'approved') {
        failures.push(`Record "${key}" is ${record.status}; published records must be approved.`);
      }

      if (record.approvalReference === null || record.approvalReference.trim() === '') {
        failures.push(`Record "${key}" is missing its SEO-OD-01 approval reference.`);
      }

      if (record.path !== expectedPath) {
        failures.push(`Record "${key}" path "${record.path}" disagrees with "${expectedPath}".`);
      }

      const resolved = seo.resolvePageSeo({
        record,
        locale: target.locale,
        messages: i18n.resolveMessages(target.locale),
        origin: approvedOrigin,
        productPublication:
          target.pairId === 'walday' || target.pairId === 'walplay'
            ? catalog.getProduct(target.pairId).publication
            : null,
      });

      if (resolved.title.trim() === '') {
        failures.push(`Record "${key}" resolves an empty title.`);
      }

      if (resolved.description === null || resolved.description.trim() === '') {
        failures.push(`Record "${key}" resolves an empty description.`);
      }

      if (resolved.robots !== 'index') {
        failures.push(`Record "${key}" is not indexable; release requires index.`);
      }

      if (resolved.canonical === null) {
        failures.push(`Record "${key}" has no canonical under the approved origin.`);
      }

      if (resolved.alternates.length !== 3) {
        failures.push(`Record "${key}" must emit exactly three hreflang alternates.`);
      }

      const image = record.share?.image ?? null;

      if (image === null) {
        failures.push(`Record "${key}" has no share image record.`);
      } else {
        if (image.width !== 1200 || image.height !== 630) {
          failures.push(`Record "${key}" share image declares ${image.width}x${image.height}.`);
        }

        if (image.altApprovalReference === null || image.altApprovalReference.trim() === '') {
          failures.push(
            `Release blocker: record "${key}" share image is missing per-page/locale alt approval.`,
          );
        }

        const imagePath = join(process.cwd(), 'public', image.src);

        try {
          const bytes = new Uint8Array(await readFile(imagePath));
          const dimensions = images.readImageDimensions(bytes);

          if (dimensions === null) {
            failures.push(`Share image "${image.src}" is not a readable JPEG or PNG.`);
          } else if (dimensions.width !== 1200 || dimensions.height !== 630) {
            failures.push(
              `Share image "${image.src}" is ${dimensions.width}x${dimensions.height}, expected 1200x630.`,
            );
          }
        } catch {
          failures.push(`Share image "${image.src}" is missing from public/og.`);
        }
      }

      titles.push({ key, value: resolved.title });
      descriptions.push({ key, value: resolved.description ?? '' });
      resolvedPages.push({ key, resolved, record, outFile: target.outFile });

      verifyDocument(
        join(process.cwd(), 'dist', target.outFile),
        resolved,
        failures,
        approvedOrigin ?? '',
        target.locale,
        key,
      );
    }

    const assertUnique = (
      label: string,
      values: readonly { key: string; value: string }[],
    ): void => {
      const seen = new Map<string, string>();

      for (const { key, value } of values) {
        const existing = seen.get(value);

        if (existing !== undefined) {
          failures.push(`Records "${existing}" and "${key}" share the same ${label}.`);
        } else {
          seen.set(value, key);
        }
      }
    };

    assertUnique('title', titles);
    assertUnique('description', descriptions);

    verifyNotFound(join(process.cwd(), 'dist', '404.html'), 'en', failures);
    verifyNotFound(join(process.cwd(), 'dist', 'es', '404.html'), 'es', failures);

    const sitemapPages = resolvedPages
      .filter((entry) => entry.resolved.robots === 'index' && entry.resolved.canonical !== null)
      .map((entry) => ({
        canonical: entry.resolved.canonical as string,
        alternates: entry.resolved.alternates,
      }));

    const expectedRobots = siteFiles.buildRobots(approvedOrigin);
    const expectedSitemap = siteFiles.buildSitemap(sitemapPages, approvedOrigin);

    const actualRobots = await readExpect(join(process.cwd(), 'dist', 'robots.txt'), failures);
    const actualSitemap = await readExpect(join(process.cwd(), 'dist', 'sitemap.xml'), failures);

    if (actualRobots !== null && actualRobots !== expectedRobots) {
      failures.push('dist/robots.txt does not match the resolved robots policy.');
    }

    if (actualSitemap !== null && actualSitemap !== expectedSitemap) {
      failures.push('dist/sitemap.xml does not match the resolved indexable page set.');
    }

    if (actualSitemap !== null) {
      for (const forbidden of ['/preview', '/404.html']) {
        if (actualSitemap.includes(forbidden)) {
          failures.push(`dist/sitemap.xml must not list "${forbidden}".`);
        }
      }
    }
  } finally {
    await server.close();
  }

  if (failures.length > 0) {
    throw new Error(`SEO verification failed:\n- ${failures.join('\n- ')}`);
  }

  process.stdout.write('SEO verification passed.\n');
};

const readExpect = async (path: string, failures: string[]): Promise<string | null> => {
  try {
    return await readFile(path, 'utf8');
  } catch {
    failures.push(`Missing built artifact ${path}`);
    return null;
  }
};

const verifyDocument = (
  path: string,
  resolved: ResolvedPageSeo,
  failures: string[],
  expectedOrigin: string,
  locale: Locale,
  key: string,
): void => {
  let dom: JSDOM;

  try {
    dom = new JSDOM(readFileSync(path, 'utf8'));
  } catch {
    failures.push(`Missing or unreadable built document for "${key}".`);
    return;
  }

  const { document } = dom.window;

  if (document.title !== resolved.title) {
    failures.push(`Document "${key}" title does not match the resolved title.`);
  }

  if (document.documentElement.lang !== locale) {
    failures.push(`Document "${key}" lang "${document.documentElement.lang}" !== "${locale}".`);
  }

  const robots = document.head.querySelectorAll('meta[name="robots"]');

  if (robots.length !== 1) {
    failures.push(`Document "${key}" must contain exactly one robots meta.`);
  } else {
    const expected = resolved.robots === 'index' ? 'index, follow' : 'noindex';

    if (robots[0]?.getAttribute('content') !== expected) {
      failures.push(`Document "${key}" robots meta is not "${expected}".`);
    }
  }

  const descriptions = document.head.querySelectorAll('meta[name="description"]');

  if (resolved.description === null) {
    if (descriptions.length !== 0) {
      failures.push(`Document "${key}" emits a description without an approved record.`);
    }
  } else if (descriptions.length !== 1) {
    failures.push(`Document "${key}" must contain exactly one description meta.`);
  } else if (descriptions[0]?.getAttribute('content') !== resolved.description) {
    failures.push(`Document "${key}" description does not match the resolved description.`);
  }

  const canonicals = document.head.querySelectorAll('link[rel="canonical"]');

  if (resolved.canonical === null) {
    if (canonicals.length !== 0) {
      failures.push(`Document "${key}" emits a canonical while noindex or origin is absent.`);
    }
  } else if (
    canonicals.length !== 1 ||
    canonicals[0]?.getAttribute('href') !== resolved.canonical
  ) {
    failures.push(`Document "${key}" canonical does not match the resolved canonical.`);
  }

  const alternates = Array.from(
    document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]'),
  );

  if (alternates.length !== resolved.alternates.length) {
    failures.push(
      `Document "${key}" emits ${alternates.length} alternates, expected ${resolved.alternates.length}.`,
    );
  } else {
    for (const [index, alternate] of resolved.alternates.entries()) {
      const actual = alternates[index];

      if (
        actual?.getAttribute('hreflang') !== alternate.hreflang ||
        actual.getAttribute('href') !== alternate.href
      ) {
        failures.push(`Document "${key}" alternate "${alternate.hreflang}" does not match.`);
      }
    }
  }

  const ogTags = document.head.querySelectorAll('meta[property^="og:"]');

  if (resolved.openGraph === null) {
    if (ogTags.length !== 0) {
      failures.push(`Document "${key}" emits Open Graph without a complete approved record.`);
    }
  } else {
    if (ogTags.length !== 10) {
      failures.push(
        `Document "${key}" emits ${ogTags.length} Open Graph tags, expected a complete set.`,
      );
    }

    const expectedOg: Record<string, string> = {
      'og:title': resolved.openGraph.title,
      'og:description': resolved.openGraph.description,
      'og:type': 'website',
      'og:url': resolved.openGraph.url,
      'og:image': resolved.openGraph.image,
      'og:image:alt': resolved.openGraph.imageAlt,
    };

    for (const [property, expected] of Object.entries(expectedOg)) {
      const actual = document.head
        .querySelector(`meta[property="${property}"]`)
        ?.getAttribute('content');

      if (actual !== expected) {
        failures.push(`Document "${key}" ${property} does not match the resolved value.`);
      }
    }
  }

  const scripts = Array.from(
    document.head.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]'),
  );

  if (scripts.length !== resolved.structuredData.length) {
    failures.push(
      `Document "${key}" emits ${scripts.length} JSON-LD scripts, expected ${resolved.structuredData.length}.`,
    );
  }

  for (const [index, script] of scripts.entries()) {
    let parsed: JsonLdNode;

    try {
      parsed = JSON.parse(script.textContent ?? '') as JsonLdNode;
    } catch {
      failures.push(`Document "${key}" JSON-LD script ${index} does not parse.`);
      continue;
    }

    if (parsed['@context'] !== 'https://schema.org') {
      failures.push(`Document "${key}" JSON-LD @context is not https://schema.org.`);
    }

    const forbidden: string[] = [];
    collectForbidden(parsed, forbidden);

    if (forbidden.length > 0) {
      failures.push(
        `Document "${key}" JSON-LD contains forbidden properties: ${forbidden.join(', ')}.`,
      );
    }

    checkAbsoluteUrls(parsed, expectedOrigin, failures);

    if ('inLanguage' in parsed && parsed.inLanguage !== locale) {
      failures.push(`Document "${key}" JSON-LD inLanguage does not match "${locale}".`);
    }
  }
};

const verifyNotFound = (path: string, locale: Locale, failures: string[]): void => {
  let dom: JSDOM;

  try {
    dom = new JSDOM(readFileSync(path, 'utf8'));
  } catch {
    failures.push(`Missing or unreadable built document ${path}.`);
    return;
  }

  const { document } = dom.window;

  if (document.documentElement.lang !== locale) {
    failures.push(`Not-found document ${path} lang does not match "${locale}".`);
  }

  const robots = document.head.querySelectorAll('meta[name="robots"]');

  if (robots.length !== 1 || robots[0]?.getAttribute('content') !== 'noindex') {
    failures.push(`Not-found document ${path} must emit exactly one "noindex" robots meta.`);
  }

  for (const selector of [
    'link[rel="canonical"]',
    'link[rel="alternate"][hreflang]',
    'meta[property^="og:"]',
    'script[type="application/ld+json"]',
  ]) {
    if (document.head.querySelector(selector) !== null) {
      failures.push(`Not-found document ${path} must not emit ${selector}.`);
    }
  }
};

await run();
