import { render } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import {
  approvedLifeContent,
  approvedLifeImage,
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

  it('ships the D-019 content, the approved image, and a published view', () => {
    expect(approvedLifeContent).toMatchObject({
      status: 'approved',
      approvalReference: 'D-019',
      approvedFacts: ['September 19, 2026', 'Three months old at adoption'],
    });
    expect(approvedLifeImage).toMatchObject({
      status: 'approved',
      src: '/images/home/life-outside-code.jpeg',
      altKey: 'life.imageAlt',
      width: 2316,
      height: 3088,
      aspectRatio: '3 / 4',
    });

    const availability = resolveLifeSection({
      content: approvedLifeContent,
      image: approvedLifeImage,
      messages: resolveMessages('en'),
    });

    expect(availability.status).toBe('published');

    if (availability.status === 'published') {
      expect(availability.view.image).toMatchObject({
        source: 'approved',
        src: '/images/home/life-outside-code.jpeg',
        aspectRatio: '3 / 4',
      });
      expect(availability.view.heading).not.toBe('');
      expect(availability.view.body.split('\n\n')).toHaveLength(3);
    }
  });

  it('renders the canonical image with localized alt text and no caption or CTA', () => {
    const { container } = render(createElement(App));
    const life = document.getElementById('life');

    expect(life).not.toBeNull();
    expect(container.querySelectorAll('a[href="#life"]')).toHaveLength(0);
    expect(life?.querySelector('[data-pending-asset]')).toBeNull();
    expect(life?.querySelector('[data-pending-content]')).toBeNull();
    const image = life?.querySelector('img');

    expect(image).toHaveAttribute('src', '/images/home/life-outside-code.jpeg');
    expect(image).toHaveAttribute('alt', 'Photograph of Zelda at home.');
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(life?.querySelectorAll('h2')).toHaveLength(1);
    expect(life?.querySelectorAll('a[href]')).toHaveLength(0);
  });
});
