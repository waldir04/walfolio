/**
 * FIXTURE DATA ONLY — approved capability entries and views for behavior tests. Never imported by a
 * production module.
 */
import type { Approval } from '@/entities/product';

import type { CapabilityEntry } from '@/pages/home/model/content';
import type { CapabilityView } from '@/pages/home/model/presenters';
import type { CapabilityIconName } from '@/shared/ui/CapabilityIcon';

const icons: readonly CapabilityIconName[] = [
  'code-2',
  'blocks',
  'workflow',
  'test-tube',
  'gauge',
  'layers',
];

export const approvedCapabilityApproval: Approval = {
  status: 'approved',
  approvalReference: 'fixture-only',
  notes: 'Fixture data; never published.',
};

export const approvedCapabilityEntries = (count: 5 | 6 = 5): readonly CapabilityEntry[] =>
  Array.from({ length: count }, (_, index) => ({
    id: `capability-${index + 1}`,
    titleKey: 'skills.heading',
    descriptionKey: 'about.heading',
    iconName: icons[index % icons.length] ?? 'code-2',
    technologies: ['TypeScript'],
    approval: approvedCapabilityApproval,
  }));

export const approvedCapabilityViews = (count: 5 | 6 = 5): readonly CapabilityView[] =>
  Array.from({ length: count }, (_, index) => ({
    id: `capability-${index + 1}`,
    title: `Capability ${index + 1}`,
    description: `Capability ${index + 1} description`,
    iconName: icons[index % icons.length] ?? 'code-2',
    technologies: ['TypeScript'],
  }));
