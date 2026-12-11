import { describe, expect, it } from 'vitest';

import { deriveTemplateRegions, getTemplateRegion, templateRegions } from './regions';

describe('product template regions', () => {
  it('defines the exact eleven-row order with the gallery after overview', () => {
    expect(templateRegions.map((region) => region.id)).toEqual([
      'header',
      'introduction',
      'overview',
      'gallery',
      'features',
      'technical',
      'process',
      'links',
      'contact',
      'sibling',
      'footer',
    ]);
    expect(templateRegions.map((region) => region.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
    ]);
  });

  it('makes the introduction the only level-1 heading and content regions level 2', () => {
    const levelOne = templateRegions.filter((region) => region.headingLevel === 1);
    expect(levelOne.map((region) => region.id)).toEqual(['introduction']);

    expect(
      templateRegions.filter((region) => region.headingLevel === 2).map((region) => region.id),
    ).toEqual(['overview', 'gallery', 'features', 'technical', 'process', 'links', 'sibling']);
    expect(
      templateRegions.filter((region) => region.headingLevel === null).map((region) => region.id),
    ).toEqual(['header', 'contact', 'footer']);
  });

  it('never skips a heading level', () => {
    const levels = templateRegions.flatMap((region) =>
      region.headingLevel === null ? [] : [region.headingLevel],
    );

    expect(levels[0]).toBe(1);
    levels.forEach((level, index) => {
      if (index > 0) {
        expect(level - (levels[index - 1] ?? 0)).toBeLessThanOrEqual(1);
      }
    });
  });

  it('marks shared chrome, introduction, and contact path as required', () => {
    const required = templateRegions
      .filter((region) => region.requirement === 'required')
      .map((region) => region.id);

    expect(required).toEqual(['header', 'introduction', 'contact', 'footer']);
  });

  it('derives conditional presence from approved content', () => {
    const present = deriveTemplateRegions({
      overview: true,
      gallery: true,
      features: true,
      technical: true,
      process: true,
      links: true,
      sibling: true,
    });
    const omitted = deriveTemplateRegions({
      overview: false,
      gallery: false,
      features: false,
      technical: false,
      process: false,
      links: false,
      sibling: false,
    });

    for (const id of [
      'overview',
      'gallery',
      'features',
      'technical',
      'process',
      'links',
      'sibling',
    ] as const) {
      expect(present.find((region) => region.id === id)?.presence).toBe('present');
      expect(omitted.find((region) => region.id === id)?.presence).toBe('omitted');
    }
  });

  it('uses the shared gallery heading key', () => {
    expect(getTemplateRegion('gallery')?.headingKey).toBe('product.galleryHeading');
    expect(getTemplateRegion('overview')?.headingKey).toBe('product.overviewHeading');
    expect(getTemplateRegion('header')?.headingKey).toBeNull();
  });
});
