import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { PrerenderPairId } from '../src/prerender/renderPage';
import type { PageKey, UrlPair } from '../src/shared/config/site';
import type { ResolvedPageSeo } from '../src/shared/seo/model/resolvePageSeo';

/**
 * Build-time prerender for published English and Spanish pages.
 *
 * The published documents keep their Vite-generated asset tags; this step injects the localized
 * server-rendered markup and the complete resolved document head from the same resolver the client
 * uses on hydration. After page injection it writes `robots.txt` and `sitemap.xml` from the same
 * resolved indexable records. Preview documents are never targets.
 */
export type PrerenderTarget = {
  readonly pairId: PrerenderPairId;
  readonly locale: 'en' | 'es';
  /** Output file relative to the output directory, for example `es/index.html`. */
  readonly outFile: string;
};

export type PrerenderInput = {
  readonly outDir: string;
  readonly targets: readonly PrerenderTarget[];
  readonly render: (target: PrerenderTarget) => Promise<string>;
  readonly metadata: (target: PrerenderTarget) => Promise<ResolvedPageSeo>;
  readonly readFileFn?: (path: string) => Promise<string>;
  readonly writeFileFn?: (path: string, contents: string) => Promise<void>;
};

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const serializeJsonLd = (value: unknown): string =>
  JSON.stringify(value).replaceAll('<', '\\u003c');

const removedManagedTags: readonly string[] = [
  '<meta name="robots"[^>]*>',
  '<meta name="description"[^>]*>',
  '<link rel="canonical"[^>]*>',
  '<link rel="alternate"[^>]*hreflang="[^"]*"[^>]*>',
  '<meta property="og:[^"]*"[^>]*>',
  '<script type="application/ld\\+json">[\\s\\S]*?</script>',
];

const stripManagedTags = (shell: string): string =>
  removedManagedTags.reduce(
    (output, pattern) => output.replace(new RegExp(pattern, 'g'), ''),
    shell,
  );

const buildHeadTags = (seo: ResolvedPageSeo): string[] => {
  const tags: string[] = [
    `<meta name="robots" content="${seo.robots === 'index' ? 'index, follow' : 'noindex'}" />`,
  ];

  if (seo.description !== null) {
    tags.push(`<meta name="description" content="${escapeHtml(seo.description)}" />`);
  }

  if (seo.canonical !== null) {
    tags.push(`<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`);
  }

  for (const alternate of seo.alternates) {
    tags.push(
      `<link rel="alternate" hreflang="${escapeHtml(alternate.hreflang)}" href="${escapeHtml(alternate.href)}" />`,
    );
  }

  const openGraph = seo.openGraph;

  if (openGraph !== null) {
    tags.push(
      `<meta property="og:title" content="${escapeHtml(openGraph.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(openGraph.description)}" />`,
      `<meta property="og:type" content="${openGraph.type}" />`,
      `<meta property="og:url" content="${escapeHtml(openGraph.url)}" />`,
      `<meta property="og:image" content="${escapeHtml(openGraph.image)}" />`,
      `<meta property="og:image:width" content="${String(openGraph.imageWidth)}" />`,
      `<meta property="og:image:height" content="${String(openGraph.imageHeight)}" />`,
      `<meta property="og:image:alt" content="${escapeHtml(openGraph.imageAlt)}" />`,
      `<meta property="og:locale" content="${openGraph.locale}" />`,
      `<meta property="og:locale:alternate" content="${openGraph.localeAlternate}" />`,
    );
  }

  for (const node of seo.structuredData) {
    tags.push(`<script type="application/ld+json">${serializeJsonLd(node)}</script>`);
  }

  return tags;
};

/** Inject locale markup and the complete resolved head without duplicating managed tags. */
export const injectPrerenderedHtml = (
  shell: string,
  html: string,
  seo: ResolvedPageSeo,
): string => {
  const withoutManaged = stripManagedTags(shell);
  const headTags = buildHeadTags(seo);

  let output = withoutManaged.replace(/<html lang="[^"]*">/, `<html lang="${seo.lang}">`);
  output = output.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(seo.title)}</title>`);
  output = output.replace('</head>', `${headTags.join('\n    ')}\n  </head>`);
  output = output.replace(
    /<div id="root"><\/div>/,
    `<div id="root" data-prerendered="true">${html}</div>`,
  );

  return output;
};

/** Writes every target after rendering and reading its built shell. */
export const prerenderPages = async (input: PrerenderInput): Promise<readonly string[]> => {
  const read = input.readFileFn ?? ((path: string) => readFile(path, 'utf8'));
  const write =
    input.writeFileFn ?? ((path: string, contents: string) => writeFile(path, contents));

  const written: string[] = [];

  for (const target of input.targets) {
    const outPath = join(input.outDir, target.outFile);
    const shell = await read(outPath);
    const html = await input.render(target);
    const metadata = await input.metadata(target);

    await write(outPath, injectPrerenderedHtml(shell, html, metadata));
    written.push(outPath);
  }

  return written;
};

export const publishedTargets: readonly PrerenderTarget[] = [
  { pairId: 'home', locale: 'en', outFile: 'index.html' },
  { pairId: 'home', locale: 'es', outFile: 'es/index.html' },
  { pairId: 'walday', locale: 'en', outFile: 'products/walday/index.html' },
  { pairId: 'walday', locale: 'es', outFile: 'es/products/walday/index.html' },
  { pairId: 'walplay', locale: 'en', outFile: 'products/walplay/index.html' },
  { pairId: 'walplay', locale: 'es', outFile: 'es/products/walplay/index.html' },
];

type LoadedRenderer = {
  readonly renderPageForPath: (pairId: PrerenderPairId, locale: 'en' | 'es') => string;
};

type LoadedI18n = {
  readonly resolveMessages: (locale: 'en' | 'es') => unknown;
};

type LoadedSite = {
  readonly getUrlPair: (id: PrerenderPairId) => UrlPair;
  readonly pathForLocale: (pair: UrlPair, locale: 'en' | 'es') => string;
  readonly pageMetadata: Readonly<Record<PageKey, unknown>>;
  readonly siteOrigin: { readonly baseUrl: string | null };
};

type LoadedSeo = {
  readonly resolvePageSeo: (input: {
    readonly record: unknown;
    readonly locale: 'en' | 'es';
    readonly messages: unknown;
    readonly origin: string | null;
    readonly productPublication: 'published' | 'unpublished' | null;
  }) => ResolvedPageSeo;
};

type LoadedCatalog = {
  readonly getProduct: (id: 'walday' | 'walplay') => {
    readonly publication: 'published' | 'unpublished';
  };
};

type LoadedSiteFiles = {
  readonly buildRobots: (origin: string | null) => string;
  readonly buildSitemap: (
    pages: readonly {
      readonly canonical: string;
      readonly alternates: readonly { readonly hreflang: string; readonly href: string }[];
    }[],
    origin: string | null,
  ) => string;
};

const metadataKey = (pairId: PrerenderPairId, locale: 'en' | 'es'): PageKey => {
  if (pairId === 'home') {
    return locale === 'es' ? 'homeEs' : 'home';
  }

  if (pairId === 'walday') {
    return locale === 'es' ? 'waldayEs' : 'walday';
  }

  return locale === 'es' ? 'walplayEs' : 'walplay';
};

const publicationFor = (
  catalog: LoadedCatalog,
  pairId: PrerenderPairId,
): 'published' | 'unpublished' | null =>
  pairId === 'walday' || pairId === 'walplay' ? catalog.getProduct(pairId).publication : null;

const run = async (): Promise<void> => {
  const { createServer } = await import('vite');
  const server = await createServer({
    appType: 'custom',
    logLevel: 'error',
    server: { middlewareMode: true },
  });

  try {
    const renderer = (await server.ssrLoadModule(
      '/src/prerender/renderPage.tsx',
    )) as LoadedRenderer;
    const i18n = (await server.ssrLoadModule('/src/shared/i18n/es.ts')) as LoadedI18n;
    const site = (await server.ssrLoadModule('/src/shared/config/site.ts')) as LoadedSite;
    const seo = (await server.ssrLoadModule(
      '/src/shared/seo/model/resolvePageSeo.ts',
    )) as LoadedSeo;
    const catalog = (await server.ssrLoadModule(
      '/src/entities/product/model/catalog.ts',
    )) as LoadedCatalog;
    const siteFiles = (await server.ssrLoadModule(
      '/src/shared/seo/model/siteFiles.ts',
    )) as LoadedSiteFiles;

    const resolvedFor = (target: PrerenderTarget): ResolvedPageSeo =>
      seo.resolvePageSeo({
        record: site.pageMetadata[metadataKey(target.pairId, target.locale)],
        locale: target.locale,
        messages: i18n.resolveMessages(target.locale),
        origin: site.siteOrigin.baseUrl,
        productPublication: publicationFor(catalog, target.pairId),
      });

    await prerenderPages({
      outDir: join(process.cwd(), 'dist'),
      targets: publishedTargets,
      render: (target) => Promise.resolve(renderer.renderPageForPath(target.pairId, target.locale)),
      metadata: (target) => Promise.resolve(resolvedFor(target)),
    });

    const sitemapPages = publishedTargets
      .map((target) => resolvedFor(target))
      .filter((resolved) => resolved.robots === 'index' && resolved.canonical !== null)
      .map((resolved) => ({
        canonical: resolved.canonical as string,
        alternates: resolved.alternates,
      }));

    const dist = join(process.cwd(), 'dist');
    await writeFile(join(dist, 'robots.txt'), siteFiles.buildRobots(site.siteOrigin.baseUrl));
    await writeFile(
      join(dist, 'sitemap.xml'),
      siteFiles.buildSitemap(sitemapPages, site.siteOrigin.baseUrl),
    );

    for (const target of publishedTargets) {
      const path = site.pathForLocale(site.getUrlPair(target.pairId), target.locale);
      process.stdout.write(`Prerendered ${path}\n`);
    }
  } finally {
    await server.close();
  }
};

if (process.argv[1]?.endsWith('prerender.ts') === true) {
  await run();
}
