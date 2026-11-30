import { describe, expect, it } from 'vitest';

import {
  contentSectionIds,
  getSection,
  headerNavSectionIds,
  isFragmentTargetId,
  pageSections,
} from './sections';

describe('page sections', () => {
  it('defines exactly eight unique sections in order', () => {
    expect(pageSections).toHaveLength(8);
    expect(new Set(pageSections.map((section) => section.id)).size).toBe(8);
    expect(pageSections.map((section) => section.id)).toEqual([
      'header',
      'top',
      'skills',
      'about',
      'experience',
      'ecosystem',
      'contact',
      'footer',
    ]);
    expect(pageSections.map((section) => section.order)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });

  it('makes Hero the only level-1 heading and content sections level 2', () => {
    const levelOne = pageSections.filter((section) => section.headingLevel === 1);
    expect(levelOne.map((section) => section.id)).toEqual(['top']);
    expect(
      pageSections.filter((section) => section.headingLevel === 2).map((section) => section.id),
    ).toEqual(['skills', 'about', 'experience', 'ecosystem', 'contact']);
    expect(pageSections.filter((section) => section.headingLevel === null)).toHaveLength(2);
  });

  it('exposes the five header nav labels in FR-008 order (About before Skills)', () => {
    const navSections = pageSections.filter((section) => section.navLabelKey !== null);
    expect(navSections.map((section) => section.id)).toEqual([
      'skills',
      'about',
      'experience',
      'ecosystem',
      'contact',
    ]);
    expect(headerNavSectionIds).toEqual(['about', 'skills', 'experience', 'ecosystem', 'contact']);
    expect(new Set(navSections.map((section) => section.navLabelKey)).size).toBe(5);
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
