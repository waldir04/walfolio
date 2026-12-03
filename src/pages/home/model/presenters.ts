import type { AssetView } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { getMessage, type Locale, type Messages } from '@/shared/i18n/messages';
import { formatDateRange } from '@/shared/lib/formatDateRange';

import {
  canApproveAchievement,
  canApproveEmployer,
  canApproveProject,
  isApproved,
  type AchievementEntry,
  type Asset,
  type AssetRef,
  type CapabilityEntry,
  type ContactDestination,
  type EmployerEntry,
  type ProductEntry,
  type ProjectEntry,
} from './content';
import type { NavigationTarget } from './navigation';

export type ContentMode = 'production' | 'review';

export type CapabilityView = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: AssetView | null;
};

export type AchievementView = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
};

export type ProjectView = {
  readonly id: string;
  readonly client: string;
  readonly context: string | null;
  readonly dateRange: string | null;
  readonly technologies: readonly string[];
  readonly responsibilities: string | null;
  readonly achievements: readonly AchievementView[];
};

export type EmployerView = {
  readonly id: string;
  readonly organization: string;
  readonly title: string;
  readonly dateRange: string;
  readonly description: string | null;
  readonly technologies: readonly string[];
  readonly projects: readonly ProjectView[];
  readonly mark: AssetView | null;
};

export type ProductDetailActionView =
  | { readonly status: 'published'; readonly href: string; readonly label: string }
  | {
      readonly status: 'pending';
      readonly label: string;
      readonly comingSoonLabel: string;
    };

export type ProductView = {
  readonly id: string;
  readonly name: string;
  readonly description: string | null;
  readonly availability: string | null;
  readonly reviewAvailabilityMarker: string | null;
  readonly detailAction: ProductDetailActionView;
  readonly visual: AssetView | null;
};

/** Resolves a registry target into a presentational link view. */
export const resolveLink = (target: NavigationTarget, messages: Messages): LinkView => ({
  id: target.id,
  label: getMessage(messages, target.labelKey),
  href: target.href,
  external: target.external,
  newContext: target.newContext,
});

/** Resolves an asset reference into a presentational asset view. */
export const resolveAssetView = (
  ref: AssetRef | null,
  assetList: readonly Asset[],
): AssetView | null => {
  if (ref === null) {
    return null;
  }

  const asset = assetList.find((candidate) => candidate.id === ref.id);

  if (asset === undefined) {
    return null;
  }

  return {
    id: asset.id,
    role: asset.role,
    source: asset.source,
    src: null,
    alt: null,
    aspectRatio: asset.aspectRatio,
    context: asset.context,
  };
};

export const toCapabilityViews = (
  entries: readonly CapabilityEntry[],
  messages: Messages,
  assetList: readonly Asset[],
): readonly CapabilityView[] =>
  entries.flatMap((entry) => {
    if (!isApproved(entry.approval) || entry.titleKey === null || entry.descriptionKey === null) {
      return [];
    }

    return [
      {
        id: entry.id,
        title: getMessage(messages, entry.titleKey),
        description: getMessage(messages, entry.descriptionKey),
        icon: resolveAssetView(entry.icon, assetList),
      },
    ];
  });

export const pendingCapabilityIds = (entries: readonly CapabilityEntry[]): readonly string[] =>
  entries.filter((entry) => !isApproved(entry.approval)).map((entry) => entry.id);

const toAchievementView = (entry: AchievementEntry, messages: Messages): AchievementView | null => {
  if (!canApproveAchievement(entry) || entry.titleKey === null || entry.descriptionKey === null) {
    return null;
  }

  return {
    id: entry.id,
    title: getMessage(messages, entry.titleKey),
    description: getMessage(messages, entry.descriptionKey),
  };
};

const toProjectView = (
  project: ProjectEntry,
  messages: Messages,
  locale: Locale,
): ProjectView | null => {
  if (
    !canApproveProject(project) ||
    project.client === null ||
    project.contextKey === null ||
    project.startDate === null ||
    project.endDate === null
  ) {
    return null;
  }

  return {
    id: project.id,
    client: project.client,
    context: getMessage(messages, project.contextKey),
    dateRange: formatDateRange(
      { start: project.startDate, end: project.endDate },
      locale,
      getMessage(messages, 'common.present'),
    ),
    technologies: project.technologies,
    responsibilities:
      project.responsibilitiesKey === null
        ? null
        : getMessage(messages, project.responsibilitiesKey),
    achievements: project.achievements.flatMap((achievement) => {
      const view = toAchievementView(achievement, messages);
      return view === null ? [] : [view];
    }),
  };
};

/**
 * Builds employer → project → achievement view models. Only employer, project, and achievement
 * records with approved minimum facts render; pending children are omitted rather than merged,
 * reordered across projects, or shared. Project order is preserved exactly.
 */
export const toEmployerViews = (
  entries: readonly EmployerEntry[],
  messages: Messages,
  locale: Locale,
  assetList: readonly Asset[],
): readonly EmployerView[] =>
  entries.flatMap((employer) => {
    if (
      !canApproveEmployer(employer) ||
      employer.organization === null ||
      employer.titleKey === null ||
      employer.startDate === null ||
      employer.endDate === null
    ) {
      return [];
    }

    return [
      {
        id: employer.id,
        organization: employer.organization,
        title: getMessage(messages, employer.titleKey),
        dateRange: formatDateRange(
          { start: employer.startDate, end: employer.endDate },
          locale,
          getMessage(messages, 'common.present'),
        ),
        description:
          employer.descriptionKey === null ? null : getMessage(messages, employer.descriptionKey),
        technologies: employer.technologies,
        projects: employer.projects.flatMap((project) => {
          const view = toProjectView(project, messages, locale);
          return view === null ? [] : [view];
        }),
        mark: resolveAssetView(employer.organizationMark, assetList),
      },
    ];
  });

export const pendingEmployerIds = (entries: readonly EmployerEntry[]): readonly string[] =>
  entries.filter((employer) => !canApproveEmployer(employer)).map((employer) => employer.id);

export const toProductViews = (
  entries: readonly ProductEntry[],
  messages: Messages,
  assetList: readonly Asset[],
  mode: ContentMode = 'production',
): readonly ProductView[] =>
  entries.flatMap((product) => {
    if (product.nameKey === null) {
      return [];
    }

    const approved = isApproved(product.approval);
    const detailAction: ProductDetailActionView =
      product.detailHref === null
        ? {
            status: 'pending',
            label: getMessage(messages, 'ecosystem.detailAction'),
            comingSoonLabel: getMessage(messages, 'ecosystem.comingSoon'),
          }
        : {
            status: 'published',
            href: product.detailHref,
            label: getMessage(messages, 'ecosystem.detailAction'),
          };

    return [
      {
        id: product.id,
        name: getMessage(messages, product.nameKey),
        description:
          approved && product.descriptionKey !== null
            ? getMessage(messages, product.descriptionKey)
            : null,
        availability:
          approved && product.statusKey !== null ? getMessage(messages, product.statusKey) : null,
        reviewAvailabilityMarker:
          !approved && mode === 'review' ? getMessage(messages, 'ecosystem.pendingState') : null,
        detailAction,
        visual: resolveAssetView(product.visual, assetList),
      },
    ];
  });

export const toContactViews = (
  entries: readonly ContactDestination[],
  messages: Messages,
): readonly LinkView[] =>
  entries.flatMap((destination) =>
    isApproved(destination.approval)
      ? [
          {
            id: destination.id,
            label: getMessage(messages, destination.labelKey),
            href: destination.href,
            external: destination.external,
            newContext: destination.newContext,
          },
        ]
      : [],
  );
