/**
 * Public API for the Life Outside Code slice.
 *
 * The page section lives in `pages/home` and imports only this barrel. Production records and
 * types are exported here; fixtures stay under `src/test` and never reach this module.
 */
export { approvedLifeContent, approvedLifeImage } from './model/lifeContent';
export type {
  LifeContentRecord,
  LifeContentStatus,
  LifeImageRecord,
  LifeImageStatus,
  LifeOmissionReason,
  LifeSectionAvailability,
  LifeSectionView,
} from './model/lifeContent';

export { resolveLifeSection } from './model/resolveLifeSection';
export type { ResolveLifeSectionInput } from './model/resolveLifeSection';
