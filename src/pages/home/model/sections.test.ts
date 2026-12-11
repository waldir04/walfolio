import { describe, expect, it } from 'vitest';

import {
  contentSectionIds,
  fragmentTargetIds,
  getSection,
  headerNavSectionIds,
  isFragmentTargetId,
  pageSections,
} from './sections';

describe('page sections', () => {
  it('defines exactly ten unique sections in order', () => {
    expect(pageSections).toHaveLength(10);
    expect(new Set(pageSections.map((section) => section.id)).size).toBe(10);
    expect(pageSections.map((section) => section.id)).toEqual([
      'header',
      'top',
      'skills',
      'about',
      'experience',
      'ecosystem',
      'video',
      'life',
      'contact',
      'footer',
    ]);
    expect(pageSections.map((section) => section.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('places the conditional video region between Ecosystem and Contact', () => {
    const video = getSection('video');

    expect(video).toMatchObject({
      order: 7,
      headingLevel: 2,
      headingKey: null,
      navLabelKey: null,
      surface: 'light',
      topBoundary: 'straight',
    });
    expect(getSection('contact')?.order).toBe(9);
    expect(getSection('footer')?.order).toBe(10);
  });

  it('places the conditional life region between Video and Contact', () => {
    expect(getSection('life')).toMatchObject({
      order: 8,
      headingLevel: 2,
      headingKey: 'life.heading',
      navLabelKey: null,
      surface: 'light',
      topBoundary: 'straight',
      releaseBlockedBy: [],
    });
  });

  it('excludes the life region from navigation and fragment destinations', () => {
    expect(headerNavSectionIds).not.toContain('life');
    expect(contentSectionIds).not.toContain('life');
    expect(fragmentTargetIds).not.toContain('life');
    expect(isFragmentTargetId('life')).toBe(false);
  });

  it('excludes the video region from navigation and fragment destinations', () => {
    expect(headerNavSectionIds).not.toContain('video');
    expect(contentSectionIds).not.toContain('video');
    expect(fragmentTargetIds).not.toContain('video');
    expect(isFragmentTargetId('video')).toBe(false);
  });

  it('makes Hero the only level-1 heading and content sections level 2', () => {
    const levelOne = pageSections.filter((section) => section.headingLevel === 1);
    expect(levelOne.map((section) => section.id)).toEqual(['top']);
    expect(
      pageSections.filter((section) => section.headingLevel === 2).map((section) => section.id),
    ).toEqual(['skills', 'about', 'experience', 'ecosystem', 'video', 'life', 'contact']);
    expect(pageSections.filter((section) => section.headingLevel === null)).toHaveLength(2);
  });

  it('exposes the four header nav labels in FR-008 order (About before Skills)', () => {
    const navSections = pageSections.filter((section) => section.navLabelKey !== null);
    expect(navSections.map((section) => section.id)).toEqual([
      'skills',
      'about',
      'experience',
      'ecosystem',
    ]);
    expect(headerNavSectionIds).toEqual(['about', 'skills', 'experience', 'ecosystem']);
    expect(new Set(navSections.map((section) => section.navLabelKey)).size).toBe(4);
    expect(getSection('contact')?.navLabelKey).toBeNull();
  });

  it('retains diagonal boundaries only on About, Ecosystem, and Contact', () => {
    expect(
      pageSections
        .filter((section) => section.topBoundary === 'diagonal')
        .map((section) => section.id),
    ).toEqual(['about', 'ecosystem', 'contact']);
  });

  it('never treats header or footer landmark ids as fragment destinations', () => {
    expect(isFragmentTargetId('header')).toBe(false);
    expect(isFragmentTargetId('footer')).toBe(false);
    expect(isFragmentTargetId('top')).toBe(true);
    expect(contentSectionIds).toEqual([
      'top',
      'skills',
      'about',
      'experience',
      'ecosystem',
      'contact',
    ]);
  });

  it('looks up a section by id', () => {
    expect(getSection('contact')?.surface).toBe('navy');
    expect(getSection('header')?.surface).toBe('white');
  });
});
