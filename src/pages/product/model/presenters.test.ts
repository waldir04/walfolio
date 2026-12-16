import { describe, expect, it } from 'vitest';

import { getProduct } from '@/entities/product';
import { resolveMessages } from '@/shared/i18n/es';
import { getMessage } from '@/shared/i18n/messages';

import {
  productContent,
  type CapabilityClaim,
  type MediaAsset,
  type ProcessRecord,
  type ProjectLink,
  type TechnicalRecord,
} from './content';
import {
  toArchitectureDiagramView,
  toBackLink,
  toCapabilityGroups,
  toIntroductionView,
  toMediaView,
  toOverviewText,
  toProcessViews,
  toProductionLinkRows,
  toProjectLinkViews,
  toTechnicalGroups,
} from './presenters';

import {
  approvedArchitectureDiagram,
  categorizedTechnical,
  descriptiveProjectLink,
} from '@/test/fixtures/productRefinement';
import {
  approvedEvidence,
  waldayContentFixture,
  waldayProductFixture,
  walplayContentFixture,
  walplayProductFixture,
} from '@/test/fixtures/products';

const messages = resolveMessages('en');
const pendingMetadata = {
  status: 'pending' as const,
  approvalReference: null,
  notes: 'OQ-99',
};

const pendingCopy = { key: null, approval: pendingMetadata };

/** Production content reduced to pending records, preserving the pending-path coverage. */
const pendingWaldayContent = {
  ...productContent.walday,
  editorialDescription: pendingCopy,
  problem: pendingCopy,
  audience: pendingCopy,
  overview: pendingCopy,
  links: productContent.walday.links.map((link) => ({
    ...link,
    href: null,
    lastVerified: null,
    approval: pendingMetadata,
  })),
};

describe('introduction presenter', () => {
  it('resolves the approved introduction fields through the active catalogue', () => {
    const view = toIntroductionView(waldayProductFixture, waldayContentFixture, messages);

    expect(view.name).toBe(getMessage(messages, 'ecosystem.products.walday.name'));
    expect(view.status).toBe(getMessage(messages, 'product.capabilityStates.implemented'));
    expect(view.description).toBe(getMessage(messages, 'product.featuresHeading'));
    expect(view.problem).toBe(getMessage(messages, 'product.overviewHeading'));
    expect(view.audience).toBe(getMessage(messages, 'product.capabilityStates.planned'));
  });

  it('drops every pending record instead of rendering placeholder copy', () => {
    const unapprovedProduct = { ...getProduct('walday'), approval: pendingMetadata };
    const view = toIntroductionView(unapprovedProduct, pendingWaldayContent, messages);

    expect(view.name).toBe(getMessage(messages, 'ecosystem.products.walday.name'));
    expect(view.status).toBeNull();
    expect(view.description).toBeNull();
    expect(view.problem).toBeNull();
    expect(view.audience).toBeNull();
    expect(view.media).toBeNull();
  });

  it('drops an unapproved status or description even when a key exists', () => {
    const unapprovedProduct = {
      ...waldayProductFixture,
      approval: pendingMetadata,
    };
    const view = toIntroductionView(
      unapprovedProduct,
      { ...waldayContentFixture, editorialDescription: null },
      messages,
    );

    expect(view.status).toBeNull();
    expect(view.description).toBeNull();
  });

  it('keeps a missing audience omitted rather than empty', () => {
    const view = toIntroductionView(walplayProductFixture, walplayContentFixture, messages);

    expect(view.audience).toBeNull();
    expect(view.problem).not.toBeNull();
  });

  it('prefers the approved editorial description over the approved summary', () => {
    const view = toIntroductionView(waldayProductFixture, waldayContentFixture, messages);

    expect(view.description).toBe(getMessage(messages, 'product.featuresHeading'));
  });

  it('falls back to the approved summary when editorial copy is absent', () => {
    const view = toIntroductionView(walplayProductFixture, walplayContentFixture, messages);

    expect(walplayContentFixture.editorialDescription).toBeNull();
    expect(view.description).toBe(getMessage(messages, walplayProductFixture.summaryKey ?? ''));
  });

  it('returns no main description when neither editorial copy nor summary is approved', () => {
    const view = toIntroductionView(
      { ...waldayProductFixture, summaryKey: null },
      { ...waldayContentFixture, editorialDescription: null },
      messages,
    );

    expect(view.description).toBeNull();
  });

  it('exposes the back link to the landing ecosystem section', () => {
    const link = toBackLink(messages);

    expect(link.href).toBe('/#ecosystem');
    expect(link.label).toBe(getMessage(messages, 'product.backToEcosystem'));
  });
});

describe('media presenter', () => {
  it('renders one approved meaningful visual with accurate alt and caption', () => {
    const view = toMediaView(waldayContentFixture.media, messages);

    expect(view?.asset.role).toBe('meaningful');
    expect(view?.asset.src).toBe('/media/walday.png');
    expect(view?.asset.alt).toBe(getMessage(messages, 'product.overviewHeading'));
    expect(view?.caption).toBe(getMessage(messages, 'product.capabilityStates.planned'));
  });

  it('preserves the decorative role and hides it from assistive technology', () => {
    const view = toMediaView(walplayContentFixture.media, messages);

    expect(view?.asset.role).toBe('decorative');
    expect(view?.asset.alt).toBeNull();
  });

  it('drops pending, sourceless, and meaningfully alt-less media', () => {
    const media = waldayContentFixture.media;

    if (media === null) {
      throw new Error('Expected fixture media');
    }

    expect(toMediaView({ ...media, approval: pendingMetadata }, messages)).toBeNull();
    expect(toMediaView({ ...media, src: null }, messages)).toBeNull();
    expect(toMediaView({ ...media, altKey: null }, messages)).toBeNull();

    const decorative = walplayContentFixture.media;

    if (decorative === null) {
      throw new Error('Expected decorative fixture media');
    }

    expect(toMediaView(decorative, messages)?.asset.alt).toBeNull();
  });
});

describe('overview presenter', () => {
  it('resolves approved overview copy and omits pending copy', () => {
    expect(toOverviewText(waldayContentFixture, messages)).toBe(
      getMessage(messages, 'product.overviewHeading'),
    );
    expect(toOverviewText(pendingWaldayContent, messages)).toBeNull();
    expect(toOverviewText(walplayContentFixture, messages)).toBeNull();
  });
});

describe('capability presenter', () => {
  it('groups approved claims by state and keeps implemented separate from planned', () => {
    const groups = toCapabilityGroups(waldayContentFixture, messages, approvedEvidence);

    expect(groups.map((group) => group.state)).toEqual(['implemented', 'planned']);

    const implemented = groups.find((group) => group.state === 'implemented');
    const planned = groups.find((group) => group.state === 'planned');

    expect(implemented?.items.map((item) => item.title)).toEqual([
      getMessage(messages, 'product.featuresHeading'),
    ]);
    expect(planned?.items.map((item) => item.title)).toEqual([
      getMessage(messages, 'product.technicalKinds.architecture'),
    ]);
    expect(implemented?.items.some((item) => item.state !== 'implemented')).toBe(false);
    expect(implemented?.label).toBe(getMessage(messages, 'product.capabilityStates.implemented'));
  });

  it('rejects claims without evidence or approval and omits empty groups', () => {
    expect(toCapabilityGroups(waldayContentFixture, messages, [])).toEqual([]);
    expect(toCapabilityGroups(productContent.walday, messages, approvedEvidence)).toEqual([]);

    const claim = waldayContentFixture.capabilities[0];

    if (claim === undefined) {
      throw new Error('Expected fixture capability');
    }

    const unapproved: CapabilityClaim = { ...claim, approval: pendingMetadata };
    expect(
      toCapabilityGroups(
        { ...waldayContentFixture, capabilities: [unapproved] },
        messages,
        approvedEvidence,
      ),
    ).toEqual([]);

    const noDescription: CapabilityClaim = { ...claim, descriptionKey: null };
    expect(
      toCapabilityGroups(
        { ...waldayContentFixture, capabilities: [noDescription] },
        messages,
        approvedEvidence,
      ),
    ).toEqual([]);
  });
});

describe('technical presenter', () => {
  it('groups approved stack and architecture records', () => {
    const groups = toTechnicalGroups(waldayContentFixture, messages, approvedEvidence);

    expect(groups.map((group) => group.kind)).toEqual(['stack', 'architecture']);
    expect(groups[0]?.items[0]?.label).toBe(getMessage(messages, 'product.technicalKinds.stack'));
    expect(groups[0]?.items[0]?.body).toBeNull();
    expect(groups[1]?.items[0]?.body).toBe(getMessage(messages, 'product.technicalHeading'));
  });

  it('excludes the challenge kind from the rendered page view but rejects unpublished records', () => {
    const record = waldayContentFixture.technical[1];

    if (record === undefined) {
      throw new Error('Expected fixture technical record');
    }

    const challenge: TechnicalRecord = { ...record, id: 'challenge', kind: 'challenge' };
    const challengeOnly = toTechnicalGroups(
      { ...waldayContentFixture, technical: [challenge] },
      messages,
      approvedEvidence,
    );
    const withChallenge = toTechnicalGroups(
      { ...waldayContentFixture, technical: [...waldayContentFixture.technical, challenge] },
      messages,
      approvedEvidence,
    );

    expect(challengeOnly).toEqual([]);
    expect(withChallenge.map((group) => group.kind)).toEqual(['stack', 'architecture']);
    expect(toTechnicalGroups(waldayContentFixture, messages, [])).toEqual([]);
    expect(toTechnicalGroups(productContent.walday, messages, approvedEvidence)).toEqual([]);
  });

  it('groups stack records by an approved category and preserves source order', () => {
    const groups = toTechnicalGroups(
      { ...waldayContentFixture, technical: categorizedTechnical },
      messages,
      approvedEvidence,
    );
    const stack = groups.find((group) => group.kind === 'stack');

    expect(stack?.categories.map((category) => category.label)).toEqual([
      getMessage(messages, 'product.technicalKinds.stack'),
      getMessage(messages, 'product.technicalKinds.architecture'),
    ]);
    expect(stack?.categories.flatMap((category) => category.items.map((item) => item.id))).toEqual([
      'walday-stack-runtime',
      'walday-stack-ui',
    ]);
  });

  it('falls back to the flat stack list when no category is approved or present', () => {
    const groups = toTechnicalGroups(waldayContentFixture, messages, approvedEvidence);
    const stack = groups.find((group) => group.kind === 'stack');

    expect(stack?.categories).toEqual([]);
    expect(stack?.items).toHaveLength(1);
  });
});

describe('architecture diagram presenter', () => {
  it('resolves an approved evidence-backed diagram with node and relationship text', () => {
    const view = toArchitectureDiagramView(approvedArchitectureDiagram, messages, approvedEvidence);

    expect(view?.id).toBe('walday-architecture');
    expect(view?.nodes.map((node) => node.label)).toEqual([
      getMessage(messages, 'product.featuresHeading'),
      getMessage(messages, 'product.technicalKinds.stack'),
    ]);
    expect(view?.edges[0]?.label).toBe(getMessage(messages, 'product.architectureConnectionLabel'));
    expect(view?.textAlternative).toContain(getMessage(messages, 'product.featuresHeading'));
    expect(view?.textAlternative).toContain(
      getMessage(messages, 'product.architectureConnectionLabel'),
    );
  });

  it('omits the diagram when evidence, approval, nodes, or edge endpoints are invalid', () => {
    expect(toArchitectureDiagramView(approvedArchitectureDiagram, messages, [])).toBeNull();
    expect(
      toArchitectureDiagramView(
        { ...approvedArchitectureDiagram, nodes: [] },
        messages,
        approvedEvidence,
      ),
    ).toBeNull();
    expect(
      toArchitectureDiagramView(
        {
          ...approvedArchitectureDiagram,
          edges: [{ from: 'client', to: 'missing', labelKey: null }],
        },
        messages,
        approvedEvidence,
      ),
    ).toBeNull();
    expect(
      toArchitectureDiagramView(
        {
          ...approvedArchitectureDiagram,
          approval: pendingMetadata,
        },
        messages,
        approvedEvidence,
      ),
    ).toBeNull();
    expect(toArchitectureDiagramView(null, messages, approvedEvidence)).toBeNull();
  });
});

describe('project link presenter', () => {
  it('exposes kind labels and source/live external behavior', () => {
    const links = toProjectLinkViews(walplayContentFixture, messages);

    expect(links).toHaveLength(2);
    expect(links[0]?.kindLabel).toBe(getMessage(messages, 'product.linkKinds.source'));
    expect(links[0]?.newContext).toBe(true);
    expect(links[1]?.kindLabel).toBe(getMessage(messages, 'product.linkKinds.docs'));
    expect(links[1]?.newContext).toBe(false);
  });

  it('prefers an approved descriptive display label and otherwise keeps the kind label', () => {
    const withDisplay = toProjectLinkViews(
      { ...waldayContentFixture, links: [descriptiveProjectLink] },
      messages,
    );

    expect(withDisplay[0]?.label).toBe(getMessage(messages, 'product.featuresHeading'));

    const fallback = toProjectLinkViews(waldayContentFixture, messages);

    expect(fallback[0]?.label).toBe(getMessage(messages, 'product.linkKinds.source'));
  });

  it('rejects unapproved, unverified, or destination-less links', () => {
    const link = waldayContentFixture.links[0];

    if (link === undefined) {
      throw new Error('Expected fixture link');
    }

    expect(toProjectLinkViews(pendingWaldayContent, messages)).toEqual([]);

    const unapproved: ProjectLink = { ...link, approval: pendingMetadata };
    expect(toProjectLinkViews({ ...waldayContentFixture, links: [unapproved] }, messages)).toEqual(
      [],
    );

    const unverified: ProjectLink = { ...link, lastVerified: null };
    expect(toProjectLinkViews({ ...waldayContentFixture, links: [unverified] }, messages)).toEqual(
      [],
    );

    const sourceless: ProjectLink = { ...link, href: null };
    expect(toProjectLinkViews({ ...waldayContentFixture, links: [sourceless] }, messages)).toEqual(
      [],
    );
  });
});

describe('project link card presenter', () => {
  it('resolves the card label, description, icon, and accessible name for a GitHub source', () => {
    const rows = toProductionLinkRows(productContent.walday, messages, 'Walday');
    const row = rows[0];

    expect(row?.status).toBe('link');

    if (row?.status !== 'link') {
      throw new Error('Expected an approved link row');
    }

    expect(row.cardLabel).toBe(getMessage(messages, 'product.linkCards.github.label'));
    expect(row.description).toBe(getMessage(messages, 'product.linkCards.github.description'));
    expect(row.icon).toBe('github');
    expect(row.projectName).toBe('Walday');
    expect(row.accessibleName).toBe('GitHub, Walday, opens in a new tab');
    expect(row.kindLabel).toBe(getMessage(messages, 'product.linkKinds.source'));

    const demo = rows[1];

    expect(demo?.status === 'link' ? demo.icon : null).toBe('globe');
  });

  it('prefers cardLabelKey, then displayLabelKey, then the kind label', () => {
    const [cardLabel, displayLabel, kindFallback] = toProductionLinkRows(
      {
        ...walplayContentFixture,
        links: [
          {
            ...(walplayContentFixture.links[0] as ProjectLink),
            cardLabelKey: 'product.linkCards.demo.label',
          },
          descriptiveProjectLink,
          walplayContentFixture.links[1] as ProjectLink,
        ],
      },
      messages,
      'Walplay',
    );

    expect(cardLabel?.status === 'link' ? cardLabel.cardLabel : null).toBe(
      getMessage(messages, 'product.linkCards.demo.label'),
    );
    expect(displayLabel?.status === 'link' ? displayLabel.cardLabel : null).toBe(
      getMessage(messages, 'product.featuresHeading'),
    );
    expect(kindFallback?.status === 'link' ? kindFallback.cardLabel : null).toBe(
      getMessage(messages, 'product.linkKinds.docs'),
    );
    expect(kindFallback?.status === 'link' ? kindFallback.icon : null).toBe('link');
  });

  it('omits a description when no descriptionKey is approved', () => {
    const rows = toProductionLinkRows(
      { ...waldayContentFixture, links: [descriptiveProjectLink] },
      messages,
      'Walday',
    );

    expect(rows[0]?.status === 'link' ? rows[0].description : 'missing').toBeNull();
  });

  it('composes the accessible name in the active locale', () => {
    const spanish = resolveMessages('es');
    const rows = toProductionLinkRows(productContent.walday, spanish, 'Walday');
    const row = rows[0];

    expect(row?.status === 'link' ? row.accessibleName : null).toBe(
      `GitHub, Walday, ${getMessage(spanish, 'common.externalNewContext')}`,
    );
    expect(row?.status === 'link' ? row.description : null).toBe(
      getMessage(spanish, 'product.linkCards.github.description'),
    );
  });
});

describe('process presenter', () => {
  it('links an approved process record to an existing approved artifact', () => {
    const items = toProcessViews(waldayContentFixture, messages, approvedEvidence);

    expect(items).toHaveLength(1);
    expect(items[0]?.artifact?.href).toBe('https://example.test/walday/source');
    expect(items[0]?.artifact?.label).toContain(getMessage(messages, 'product.linkKinds.source'));
  });

  it('drops records without evidence and omits a missing artifact link', () => {
    expect(toProcessViews(waldayContentFixture, messages, [])).toEqual([]);
    expect(toProcessViews(productContent.walday, messages, approvedEvidence)).toEqual([]);

    const record = waldayContentFixture.process[0];

    if (record === undefined) {
      throw new Error('Expected fixture process record');
    }

    const missingArtifact: ProcessRecord = { ...record, artifactLinkId: 'missing' };
    const items = toProcessViews(
      { ...waldayContentFixture, process: [missingArtifact] },
      messages,
      approvedEvidence,
    );

    expect(items[0]?.artifact).toBeNull();
  });

  it('does not render an unapproved visual as media', () => {
    const media: MediaAsset = {
      id: 'media',
      role: 'meaningful',
      src: '/media/x.png',
      altKey: 'product.overviewHeading',
      captionKey: null,
      rights: 'owner',
      aspectRatio: '4 / 3',
      approval: pendingMetadata,
    };

    expect(toMediaView(media, messages)).toBeNull();
  });
});
