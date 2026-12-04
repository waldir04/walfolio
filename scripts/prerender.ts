import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

import type { PrerenderPairId } from '../src/prerender/renderPage';
import type { PageKey, UrlPair } from '../src/shared/config/site';

/**
 * Build-time prerender for published English and Spanish pages.
 *
 * The published documents keep their Vite-generated asset tags; this step injects the localized
 * server-rendered markup and document metadata from the same resolved view models the client
 * hydrates. Preview documents are never targets.
 */
export type PrerenderTarget = {
  readonly pairId: PrerenderPairId;
  readonly locale: 'en' | 'es';
  /** Output file relative to the output directory, for example `es/index.html`. */
  readonly outFile: string;
};

export type PrerenderMetadata = {
  readonly lang: 'en' | 'es';
  readonly title: string;
  readonly description: string | null;
  readonly robots: 'index' | 'noindex';
};

export type PrerenderInput = {
  readonly outDir: string;
  readonly targets: readonly PrerenderTarget[];
  readonly render: (target: PrerenderTarget) => Promise<string>;
  readonly metadata: (target: PrerenderTarget) => Promise<PrerenderMetadata>;
  readonly readFileFn?: (path: string) => Promise<string>;
  readonly writeFileFn?: (path: string, contents: string) => Promise<void>;
};

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

/** Inject locale markup and metadata into a built HTML shell without duplicating head tags. */
export const injectPrerenderedHtml = (
  shell: string,
  html: string,
  metadata: PrerenderMetadata,
): string => {
  let output = shell.replace(/<html lang="[^"]*">/, `<html lang="${metadata.lang}">`);
  output = output.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(metadata.title)}</title>`,
  );
  output = output.replace(/<meta name="robots"[^>]*>\s*/g, '');
  output = output.replace(/<meta name="description"[^>]*>\s*/g, '');

  const headExtras: string[] = [`<meta name="robots" content="${metadata.robots}" />`];

  if (metadata.description !== null) {
    headExtras.push(`<meta name="description" content="${escapeHtml(metadata.description)}" />`);
  }

  output = output.replace('</head>', `${headExtras.join('\n    ')}\n  </head>`);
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
  readonly resolvePageMetadata: (
    metadata: unknown,
    messages: unknown,
  ) => {
    readonly title: string;
    readonly description: string | null;
    readonly robots: 'index' | 'noindex';
  };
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

    await prerenderPages({
      outDir: join(process.cwd(), 'dist'),
      targets: publishedTargets,
      render: (target) => Promise.resolve(renderer.renderPageForPath(target.pairId, target.locale)),
      metadata: (target) => {
        const messages = i18n.resolveMessages(target.locale);
        const resolved = site.resolvePageMetadata(
          site.pageMetadata[metadataKey(target.pairId, target.locale)],
          messages,
        );

        return Promise.resolve({
          lang: target.locale,
          title: resolved.title,
          description: resolved.description,
          robots: resolved.robots,
        });
      },
    });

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
