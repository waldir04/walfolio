import type { AssetView } from '@/shared/ui/AssetSlot';
import type { LinkView } from '@/shared/ui/ButtonLink';
import { getMessage, type Locale, type Messages } from '@/shared/i18n/messages';
import { formatDateRange } from '@/shared/lib/formatDateRange';

import {
  canApproveRole,
  isApproved,
  type Asset,
  type AssetRef,
  type CapabilityEntry,
  type ContactDestination,
  type ProductEntry,
  type RoleEntry,
} from './content';
import type { NavigationTarget } from './navigation';

export type CapabilityView = {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: AssetView | null;
};

export type RoleView = {
  readonly id: string;
  readonly organization: string;
  readonly title: string;
  readonly dateRange: string;
  readonly description: string;
  readonly technologies: readonly string[];
  readonly mark: AssetView | null;
};

export type ProductView = {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly status: string;
  readonly detailLink: { readonly href: string; readonly label: string } | null;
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

export const toRoleViews = (
  entries: readonly RoleEntry[],
  messages: Messages,
  locale: Locale,
  assetList: readonly Asset[],
): readonly RoleView[] =>
  entries.flatMap((role) => {
    if (
      !canApproveRole(role) ||
      role.organization === null ||
      role.titleKey === null ||
      role.descriptionKey === null ||
      role.startDate === null ||
      role.endDate === null
    ) {
      return [];
    }

    return [
      {
        id: role.id,
        organization: role.organization,
        title: getMessage(messages, role.titleKey),
        dateRange: formatDateRange(
          { start: role.startDate, end: role.endDate },
          locale,
          getMessage(messages, 'common.present'),
        ),
        description: getMessage(messages, role.descriptionKey),
        technologies: role.technologies,
        mark: resolveAssetView(role.organizationMark, assetList),
      },
    ];
  });

export const pendingRoleIds = (entries: readonly RoleEntry[]): readonly string[] =>
  entries.filter((role) => !canApproveRole(role)).map((role) => role.id);

export const toProductViews = (
  entries: readonly ProductEntry[],
  messages: Messages,
  assetList: readonly Asset[],
): readonly ProductView[] =>
  entries.flatMap((product) => {
    if (
      !isApproved(product.approval) ||
      product.nameKey === null ||
      product.descriptionKey === null ||
      product.statusKey === null
    ) {
      return [];
    }

    return [
      {
        id: product.id,
        name: getMessage(messages, product.nameKey),
        description: getMessage(messages, product.descriptionKey),
        status: getMessage(messages, product.statusKey),
        detailLink:
          product.detailHref === null
            ? null
            : { href: product.detailHref, label: getMessage(messages, product.nameKey) },
        visual: resolveAssetView(product.visual, assetList),
      },
    ];
  });

export const pendingProductIds = (entries: readonly ProductEntry[]): readonly string[] =>
  entries.filter((product) => !isApproved(product.approval)).map((product) => product.id);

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
