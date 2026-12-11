import { render, waitFor } from '@testing-library/react';
import { motion } from 'motion/react';
import { StrictMode, type ReactElement, type ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  installIntersectionObserver,
  intersectionObservers,
  restoreIntersectionObserver,
} from '@/test/intersectionObserver';
import { installMatchMedia, restoreMatchMedia } from '@/test/matchMedia';

import { HeroGroup } from './HeroGroup';
import { HeroSequence } from './HeroSequence';
import { SectionMotionProvider } from './SectionMotionProvider';

const HeroFixture = (): ReactElement => (
  <SectionMotionProvider>
    <HeroSequence>
      <HeroGroup index={0} name="actions">
        <a href="/#ecosystem">Back</a>
      </HeroGroup>
      <HeroGroup index={1} name="title">
        <h1>Walday</h1>
      </HeroGroup>
      <HeroGroup index={2} name="metadata">
        <p>Description</p>
      </HeroGroup>
      <HeroGroup index={3} name="portrait" variant="fade-scale">
        <figure data-hero-portrait="true" />
      </HeroGroup>
    </HeroSequence>
  </SectionMotionProvider>
);

const ForceHidden = ({ children }: { readonly children: ReactNode }): ReactElement => (
  <motion.div initial="hidden" animate="hidden" variants={{ hidden: {}, visible: {} }}>
    {children}
  </motion.div>
);

const heroRoot = (container: HTMLElement): HTMLElement => {
  const element = container.querySelector<HTMLElement>('[data-motion-section="top"]');

  if (element === null) {
    throw new Error('Expected the hero sequence root.');
  }

  return element;
};

type StateRecorder = {
  readonly states: () => readonly string[];
  readonly stop: () => void;
};

/** Records every `data-motion-state` write so suppressed playback can prove it never armed. */
const recordHeroStates = (): StateRecorder => {
  const states: string[] = [];
  const collect = (records: readonly MutationRecord[]): void => {
    for (const record of records) {
      if (record.target instanceof Element) {
        const value = record.target.getAttribute('data-motion-state');

        if (value !== null) {
          states.push(value);
        }
      }
    }
  };
  const observer = new MutationObserver((records) => collect(records));

  observer.observe(document.body, {
    attributes: true,
    subtree: true,
    attributeFilter: ['data-motion-state'],
  });

  return {
    states: () => {
      collect(observer.takeRecords());

      return states;
    },
    stop: () => observer.disconnect(),
  };
};

installIntersectionObserver();

beforeEach(() => {
  window.history.replaceState(null, '', '/');
  installMatchMedia();
});

afterEach(() => {
  vi.restoreAllMocks();
});

afterAll(() => {
  restoreIntersectionObserver();
  restoreMatchMedia();
});

describe('HeroSequence', () => {
  it('exposes the hero mount contract and indexed groups', () => {
    const { container } = render(<HeroFixture />);
    const root = heroRoot(container);
    const groups = Array.from(container.querySelectorAll('[data-hero-group]')).map((group) => ({
      name: group.getAttribute('data-hero-group'),
      index: group.getAttribute('data-hero-group-index'),
    }));

    expect(root).toHaveAttribute('data-motion', 'true');
    expect(root).toHaveAttribute('data-motion-recipe', 'hero');
    expect(root).toHaveAttribute('data-motion-state', 'visible');
    expect(groups).toEqual([
      { name: 'actions', index: '0' },
      { name: 'title', index: '1' },
      { name: 'metadata', index: '2' },
      { name: 'portrait', index: '3' },
    ]);
    expect(container.querySelectorAll('h1')).toHaveLength(1);
  });

  it('renders the first frame visible on the server with no hidden style', () => {
    const html = renderToStaticMarkup(<HeroFixture />);

    expect(html).toContain('data-motion-section="top"');
    expect(html).toContain('data-motion-state="visible"');
    expect(html).not.toMatch(/opacity:\s*0(?:[;\s"]|$)/);
    expect(html).not.toContain('translateY(24px)');
    expect(html).not.toContain('scale(0.98)');
  });

  it('owns zero visibility observers', () => {
    render(<HeroFixture />);

    expect(intersectionObservers()).toHaveLength(0);
  });

  it('does not replay or duplicate groups on rerender', async () => {
    const { container, rerender } = render(<HeroFixture />);

    await waitFor(() => {
      expect(heroRoot(container)).toHaveAttribute('data-motion-state', 'visible');
    });

    rerender(<HeroFixture />);

    expect(heroRoot(container)).toHaveAttribute('data-motion-state', 'visible');
    expect(container.querySelectorAll('[data-hero-group]')).toHaveLength(4);
    expect(container.querySelectorAll('[data-motion-section="top"]')).toHaveLength(1);
  });
});

describe('HeroGroup variants', () => {
  it('fades and scales the portrait without vertical translation', async () => {
    const { container } = render(
      <ForceHidden>
        <HeroGroup index={3} name="portrait" variant="fade-scale">
          <figure data-hero-portrait="true" />
        </HeroGroup>
      </ForceHidden>,
    );
    const group = container.querySelector<HTMLElement>('[data-hero-group="portrait"]');

    await waitFor(() => {
      expect(Number(group?.style.opacity ?? '1')).toBeLessThan(0.01);
    });

    expect(group?.style.transform).toContain('0.98');
    expect(group?.style.transform).not.toContain('24px');
    expect(group).toHaveAttribute('data-hero-group-variant', 'fade-scale');
  });

  it('translates default groups without scaling them', async () => {
    const { container } = render(
      <ForceHidden>
        <HeroGroup index={1} name="title">
          <h1>Title</h1>
        </HeroGroup>
      </ForceHidden>,
    );
    const group = container.querySelector<HTMLElement>('[data-hero-group="title"]');

    await waitFor(() => {
      expect(Number(group?.style.opacity ?? '1')).toBeLessThan(0.01);
    });

    expect(group?.style.transform).toContain('24px');
    expect(group?.style.transform).not.toContain('0.98');
    expect(group).toHaveAttribute('data-hero-group-variant', 'fade-translate');
  });

  it('adds no role, landmark, focusable element, or layout property', () => {
    const { container } = render(
      <HeroGroup index={0} name="actions">
        <span>Content</span>
      </HeroGroup>,
    );
    const group = container.querySelector<HTMLElement>('[data-hero-group="actions"]');

    expect(group).not.toHaveAttribute('role');
    expect(group).not.toHaveAttribute('tabindex');
    expect(group).not.toHaveAttribute('aria-hidden');
    expect(group?.querySelector('span')?.textContent).toBe('Content');

    for (const property of ['margin', 'padding', 'height', 'width', 'position', 'display']) {
      expect(group?.style.getPropertyValue(property)).toBe('');
    }
  });
});

describe('HeroSequence suppression and once-only playback', () => {
  it('does not play on a section hash load', async () => {
    window.history.replaceState(null, '', '/#features');
    const recorder = recordHeroStates();
    const { container } = render(<HeroFixture />);

    await waitFor(() => {
      expect(heroRoot(container)).toHaveAttribute('data-motion-state', 'visible');
    });

    expect(recorder.states()).not.toContain('revealing');
    recorder.stop();
  });

  it('does not play on a back/forward history restore', async () => {
    vi.spyOn(performance, 'getEntriesByType').mockReturnValue([
      { type: 'back_forward' },
    ] as unknown as PerformanceEntry[]);
    const recorder = recordHeroStates();
    const { container } = render(<HeroFixture />);

    await waitFor(() => {
      expect(heroRoot(container)).toHaveAttribute('data-motion-state', 'visible');
    });

    expect(recorder.states()).not.toContain('revealing');
    recorder.stop();
  });

  it('does not play when reduced motion is active', async () => {
    installMatchMedia({ '(prefers-reduced-motion: reduce)': true });
    const recorder = recordHeroStates();
    const { container } = render(<HeroFixture />);

    await waitFor(() => {
      expect(heroRoot(container)).toHaveAttribute('data-motion-state', 'visible');
    });

    expect(recorder.states()).not.toContain('revealing');
    recorder.stop();
  });

  it('plays once under StrictMode without duplicating groups', async () => {
    const recorder = recordHeroStates();
    const { container } = render(
      <StrictMode>
        <HeroFixture />
      </StrictMode>,
    );

    await waitFor(() => {
      expect(heroRoot(container)).toHaveAttribute('data-motion-state', 'visible');
    });

    expect(recorder.states().filter((state) => state === 'revealing').length).toBeLessThanOrEqual(
      1,
    );
    expect(container.querySelectorAll('[data-motion-section="top"]')).toHaveLength(1);
    expect(container.querySelectorAll('[data-hero-group]')).toHaveLength(4);
    recorder.stop();
  });

  it('does not re-arm on a rerender that simulates a locale change', async () => {
    const { container, rerender } = render(<HeroFixture />);

    await waitFor(() => {
      expect(heroRoot(container)).toHaveAttribute('data-motion-state', 'visible');
    });

    const recorder = recordHeroStates();

    rerender(
      <SectionMotionProvider>
        <HeroSequence>
          <HeroGroup index={0} name="actions">
            <a href="/es/#ecosystem">Volver</a>
          </HeroGroup>
          <HeroGroup index={1} name="title">
            <h1>Walday</h1>
          </HeroGroup>
          <HeroGroup index={2} name="metadata">
            <p>Descripción</p>
          </HeroGroup>
          <HeroGroup index={3} name="portrait" variant="fade-scale">
            <figure data-hero-portrait="true" />
          </HeroGroup>
        </HeroSequence>
      </SectionMotionProvider>,
    );

    await waitFor(() => {
      expect(heroRoot(container)).toHaveAttribute('data-motion-state', 'visible');
    });

    expect(recorder.states()).not.toContain('revealing');
    expect(container.querySelectorAll('[data-hero-group]')).toHaveLength(4);
    recorder.stop();
  });
});
