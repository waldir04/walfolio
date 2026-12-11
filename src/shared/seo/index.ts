/**
 * Client-safe SEO public API.
 *
 * Only the resolver, the DOM head applier and their public types are exported. Build-only
 * helpers such as `siteFiles.ts` are imported directly by the build scripts and never ship to the
 * browser through this barrel.
 */
export { resolvePageSeo } from './model/resolvePageSeo';
export { applyDocumentHead } from './ui/documentHead';

export type { OpenGraphRecord, ResolvedPageSeo, ResolvePageSeoInput } from './model/resolvePageSeo';
export type { ProductPublication } from './model/indexability';
export type {
  JsonLdRecord,
  PersonNode,
  SoftwareApplicationNode,
  WebSiteNode,
} from './model/structuredData';
