import { render } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import {
  absentLifeImage,
  approvedLifeContent,
  resolveLifeSection,
} from '@/features/life-outside-code';
import {
  contentSectionIds,
  fragmentTargetIds,
  headerNavSectionIds,
  isFragmentTargetId,
} from '@/pages/home/model/sections';
import { resolveMessages } from '@/shared/i18n/es';

describe('life section production contract', () => {
  it('keeps life out of content sections, navigation, and fragment targets', () => {
    expect(contentSectionIds).not.toContain('life');
    expect(headerNavSectionIds).not.toContain('life');
    expect(fragmentTargetIds).not.toContain('life');
    expect(isFragmentTargetId('life')).toBe(false);
  });

  it('ships approved D-007 content, an absent image, and a published text-only view', () => {
    expect(approvedLifeContent).toMatchObject({
      status: 'approved',
      approvalReference: 'D-007',
    });
    expect(absentLifeImage).toMatchObject({ status: 'absent', src: null, altKey: null });

    const availability = resolveLifeSection({
      content: approvedLifeContent,
      image: absentLifeImage,
      messages: resolveMessages('en'),
    });

    expect(availability.status).toBe('published');

    if (availability.status === 'published') {
      expect(availability.view.image).toBeNull();
      expect(availability.view.heading).not.toBe('');
      expect(availability.view.body).not.toBe('');
    }
  });

  it('renders no life anchor, pending asset, pending content, or development marker', () => {
    const { container } = render(createElement(App));
    const life = document.getElementById('life');

    expect(life).not.toBeNull();
    expect(container.querySelectorAll('a[href="#life"]')).toHaveLength(0);
    expect(life?.querySelector('[data-pending-asset]')).toBeNull();
    expect(life?.querySelector('[data-pending-content]')).toBeNull();
    expect(life?.querySelector('img')).toBeNull();
    expect(life?.textContent).not.toMatch(/pending owner approval/i);
  });
});
