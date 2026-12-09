import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import {
  MOTION_EASING_STANDARD,
  MOTION_HOVER_LIFT_PX,
  MOTION_REVEAL_DURATION_SECONDS,
  MOTION_REVEAL_OFFSET_PX,
  MOTION_REVEAL_SCALE_START,
  MOTION_REVEAL_THRESHOLD,
  MOTION_STAGGER_MAX_ITEMS,
  MOTION_STAGGER_MAX_SPREAD_MS,
  MOTION_STAGGER_STEP_MS,
} from '@/features/section-motion';

const tokensCss = readFileSync(join(process.cwd(), 'src', 'app', 'styles', 'tokens.css'), 'utf8');
const designSystem = readFileSync(
  join(process.cwd(), 'docs', 'design', 'design-system.md'),
  'utf8',
);

describe('shared motion token parity', () => {
  it('matches the typed constants to the approved values', () => {
    expect(MOTION_REVEAL_DURATION_SECONDS * 1000).toBe(500);
    expect(MOTION_REVEAL_OFFSET_PX).toBe(24);
    expect(MOTION_REVEAL_THRESHOLD).toBe(0.2);
    expect(MOTION_REVEAL_SCALE_START).toBe(0.98);
    expect(MOTION_STAGGER_STEP_MS).toBe(50);
    expect(MOTION_STAGGER_MAX_ITEMS).toBe(4);
    expect(MOTION_STAGGER_MAX_SPREAD_MS).toBe(200);
    expect(MOTION_HOVER_LIFT_PX).toBe(4);
    expect(MOTION_EASING_STANDARD).toEqual([0.2, 0, 0, 1]);
  });

  it('defines every semantic custom property in the single token source', () => {
    expect(tokensCss).toMatch(/--motion-reveal-duration:\s*500ms/);
    expect(tokensCss).toMatch(/--motion-reveal-offset:\s*24px/);
    expect(tokensCss).toMatch(/--motion-reveal-scale-start:\s*0\.98/);
    expect(tokensCss).toMatch(/--motion-stagger-step:\s*50ms/);
    expect(tokensCss).toMatch(/--motion-stagger-max-items:\s*4/);
    expect(tokensCss).toMatch(/--motion-stagger-max-spread:\s*200ms/);
    expect(tokensCss).toMatch(/--motion-hover-lift:\s*4px/);
    expect(tokensCss).toMatch(/--motion-easing-standard:\s*cubic-bezier\(0\.2,\s*0,\s*0,\s*1\)/);
  });

  it('documents every shared motion token and its approved value', () => {
    expect(designSystem).toContain('motion.reveal-duration');
    expect(designSystem).toContain('motion.reveal-offset');
    expect(designSystem).toContain('motion.reveal-threshold');
    expect(designSystem).toContain('motion.reveal-scale-start');
    expect(designSystem).toContain('motion.stagger-step');
    expect(designSystem).toContain('motion.stagger-max-items');
    expect(designSystem).toContain('motion.stagger-max-spread');
    expect(designSystem).toContain('motion.hover-lift');
    expect(designSystem).toContain('motion.easing-standard');
  });

  it('documents the reveal threshold as a ratio only', () => {
    expect(designSystem).toMatch(/motion\.reveal-threshold[\s\S]*?observer ratio only/i);
  });

  it('fails on drift between the CSS, docs, and typed constants', () => {
    const cssDuration = tokensCss.match(/--motion-reveal-duration:\s*(\d+)ms/)?.[1];
    const cssOffset = tokensCss.match(/--motion-reveal-offset:\s*(\d+)px/)?.[1];
    const cssScale = tokensCss.match(/--motion-reveal-scale-start:\s*([\d.]+)/)?.[1];
    const cssStep = tokensCss.match(/--motion-stagger-step:\s*(\d+)ms/)?.[1];
    const cssMaxItems = tokensCss.match(/--motion-stagger-max-items:\s*(\d+)/)?.[1];
    const cssMaxSpread = tokensCss.match(/--motion-stagger-max-spread:\s*(\d+)ms/)?.[1];
    const cssHoverLift = tokensCss.match(/--motion-hover-lift:\s*(\d+)px/)?.[1];

    expect(Number(cssDuration)).toBe(MOTION_REVEAL_DURATION_SECONDS * 1000);
    expect(Number(cssOffset)).toBe(MOTION_REVEAL_OFFSET_PX);
    expect(Number(cssScale)).toBe(MOTION_REVEAL_SCALE_START);
    expect(Number(cssStep)).toBe(MOTION_STAGGER_STEP_MS);
    expect(Number(cssMaxItems)).toBe(MOTION_STAGGER_MAX_ITEMS);
    expect(Number(cssMaxSpread)).toBe(MOTION_STAGGER_MAX_SPREAD_MS);
    expect(Number(cssHoverLift)).toBe(MOTION_HOVER_LIFT_PX);
  });
});
