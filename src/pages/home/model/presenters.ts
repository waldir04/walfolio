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
  type CapabilityIconName,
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
  readonly iconName: CapabilityIconName;
  readonly technologies: readonly string[];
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
  readonly location: string | null;
  readonly dateRange: string | null;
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

/** A contact view split into the approved primary and complementary actions. */
export type ContactView = {
  readonly primary: readonly LinkView[];
  readonly complementary: readonly LinkView[];
};

/** Resolves a registry target into a presentational link view. */
export const resolveLink = (target: NavigationTarget, messages: Messages): LinkView => ({
  id: target.id,
  label: getMessage(messages, target.labelKey),
  href: target.href,
  external: target.external,
  newContext: target.newContext,
});

/** Prefixes the approved detail path with the Spanish locale directory when active. */
const localizeDetailHref = (href: string, locale: Locale): string =>
  locale === 'es' && href.startsWith('/products/') ? `/es${href}` : href;

/**
 * Resolves an asset reference into a presentational view. Approved assets use the active locale's
 * source and aspect ratio (falling back to the locale-neutral source) and the localized alt text;
 * pending assets keep the marked placeholder.
 */
export const resolveAssetView = (
  ref: AssetRef | null,
  assetList: readonly Asset[],
  messages: Messages,
  locale: Locale,
): AssetView | null => {
  if (ref === null) {
    return null;
  }

  const asset = assetList.find((candidate) => candidate.id === ref.id);

  if (asset === undefined) {
    return null;
  }

  if (asset.source === 'approved') {
    const localized = asset.srcByLocale?.[locale];
    const src = localized?.src ?? asset.src;
    const aspectRatio = localized?.aspectRatio ?? asset.aspectRatio;

    if (src !== null) {
      return {
        id: asset.id,
        role: asset.role,
        source: 'approved',
        src,
        alt: asset.altKey === null ? null : getMessage(messages, asset.altKey),
        aspectRatio,
        context: asset.context,
      };
    }
  }

  return {
    id: asset.id,
    role: asset.role,
    source: 'pending',
    src: null,
    alt: null,
    aspectRatio: asset.aspectRatio,
    context: asset.context,
  };
};

/** Builds the six approved capability views in record order. */
export const toCapabilityViews = (
  entries: readonly CapabilityEntry[],
  messages: Messages,
): readonly CapabilityView[] =>
  entries.flatMap((entry) => {
    if (
      !isApproved(entry.approval) ||
      entry.titleKey === null ||
      entry.descriptionKey === null ||
      entry.iconName === null
    ) {
      return [];
    }

    return [
      {
        id: entry.id,
        title: getMessage(messages, entry.titleKey),
        description: getMessage(messages, entry.descriptionKey),
        iconName: entry.iconName,
        technologies: entry.technologies,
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

const formatRange = (
  startDate: ProjectEntry['startDate'],
  endDate: ProjectEntry['endDate'],
  locale: Locale,
  messages: Messages,
): string | null =>
  startDate === null || startDate === undefined || endDate === null || endDate === undefined
    ? null
    : formatDateRange(
        { start: startDate, end: endDate },
        locale,
        getMessage(messages, 'common.present'),
      );

const toProjectView = (
  project: ProjectEntry,
  messages: Messages,
  locale: Locale,
): ProjectView | null => {
  if (!canApproveProject(project) || project.client === null || project.contextKey === null) {
    return null;
  }

  return {
    id: project.id,
    client: project.client,
    context: getMessage(messages, project.contextKey),
    dateRange: formatRange(project.startDate, project.endDate, locale, messages),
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
 * Builds employer → project → achievement view models. Only approved records render; undocumented
 * dates and locations are omitted rather than inferred. Project order is preserved exactly.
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
      employer.titleKey === null
    ) {
      return [];
    }

    return [
      {
        id: employer.id,
        organization: employer.organization,
        title: getMessage(messages, employer.titleKey),
        location: employer.location,
        dateRange: formatRange(employer.startDate, employer.endDate, locale, messages),
        description:
          employer.descriptionKey === null ? null : getMessage(messages, employer.descriptionKey),
        technologies: employer.technologies,
        projects: employer.projects.flatMap((project) => {
          const view = toProjectView(project, messages, locale);
          return view === null ? [] : [view];
        }),
        mark: resolveAssetView(employer.organizationMark, assetList, messages, locale),
      },
    ];
  });

export const pendingEmployerIds = (entries: readonly EmployerEntry[]): readonly string[] =>
  entries.filter((employer) => !canApproveEmployer(employer)).map((employer) => employer.id);

/** Builds the two approved product views with locale-specific visuals and detail links. */
export const toProductViews = (
  entries: readonly ProductEntry[],
  messages: Messages,
  assetList: readonly Asset[],
  locale: Locale,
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
            href: localizeDetailHref(product.detailHref, locale),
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
        visual: resolveAssetView(product.visual, assetList, messages, locale),
      },
    ];
  });

/** Splits approved contact destinations into the primary and complementary actions. */
export const toContactViews = (
  entries: readonly ContactDestination[],
  messages: Messages,
): ContactView => {
  const approvedViews = entries.flatMap((destination) =>
    isApproved(destination.approval)
      ? [
          {
            id: destination.id,
            label: getMessage(messages, destination.labelKey),
            href: destination.href,
            external: destination.external,
            newContext: destination.newContext,
            rank: destination.rank,
          },
        ]
      : [],
  );

  return {
    primary: approvedViews.filter((view) => view.rank === 'primary'),
    complementary: approvedViews.filter((view) => view.rank === 'complementary'),
  };
};
