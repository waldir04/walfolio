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
  toBackLink,
  toCapabilityGroups,
  toIntroductionView,
  toMediaView,
  toOverviewText,
  toProcessViews,
  toProjectLinkViews,
  toTechnicalGroups,
} from './presenters';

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

describe('introduction presenter', () => {
  it('resolves the approved introduction fields through the active catalogue', () => {
    const view = toIntroductionView(waldayProductFixture, waldayContentFixture, messages);

    expect(view.name).toBe(getMessage(messages, 'ecosystem.products.walday.name'));
    expect(view.status).toBe(getMessage(messages, 'product.capabilityStates.implemented'));
    expect(view.description).toBe(getMessage(messages, 'product.overviewHeading'));
    expect(view.problem).toBe(getMessage(messages, 'product.overviewHeading'));
    expect(view.audience).toBe(getMessage(messages, 'product.capabilityStates.planned'));
  });

  it('drops every pending record instead of rendering placeholder copy', () => {
    const view = toIntroductionView(getProduct('walday'), productContent.walday, messages);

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
    const view = toIntroductionView(unapprovedProduct, waldayContentFixture, messages);

    expect(view.status).toBeNull();
    expect(view.description).toBeNull();
  });

  it('keeps a missing audience omitted rather than empty', () => {
    const view = toIntroductionView(walplayProductFixture, walplayContentFixture, messages);

    expect(view.audience).toBeNull();
    expect(view.problem).not.toBeNull();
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
    expect(toOverviewText(productContent.walday, messages)).toBeNull();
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

  it('supports a challenge group and rejects unpublished records', () => {
    const record = waldayContentFixture.technical[1];

    if (record === undefined) {
      throw new Error('Expected fixture technical record');
    }

    const challenge: TechnicalRecord = { ...record, id: 'challenge', kind: 'challenge' };
    const groups = toTechnicalGroups(
      { ...waldayContentFixture, technical: [challenge] },
      messages,
      approvedEvidence,
    );

    expect(groups.map((group) => group.kind)).toEqual(['challenge']);
    expect(toTechnicalGroups(waldayContentFixture, messages, [])).toEqual([]);
    expect(toTechnicalGroups(productContent.walday, messages, approvedEvidence)).toEqual([]);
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

  it('rejects unapproved, unverified, or destination-less links', () => {
    const link = waldayContentFixture.links[0];

    if (link === undefined) {
      throw new Error('Expected fixture link');
    }

    expect(toProjectLinkViews(productContent.walday, messages)).toEqual([]);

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
