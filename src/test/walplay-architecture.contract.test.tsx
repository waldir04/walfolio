import { describe, expect, it } from 'vitest';

import { ProductPage } from '@/pages/product';
import { resolveProductionPageView } from '@/pages/product/model/pageView';
import { resolveMessages } from '@/shared/i18n/es';
import { renderWithProviders } from '@/test/render';

const messages = resolveMessages('en');
const view = resolveProductionPageView({ messages, productId: 'walplay', locale: 'en' });
const diagram = view.architecture;

const edge = (from: string, to: string) =>
  diagram?.edges.find((candidate) => candidate.from === from && candidate.to === to);

describe('Walplay architecture contract', () => {
  it('renders exactly the five approved components', () => {
    expect(diagram).not.toBeNull();
    expect(diagram?.nodes.map((node) => node.id)).toEqual([
      'frontend',
      'storage',
      'express',
      'tmdb',
      'youtube',
    ]);
    expect(diagram?.nodes.map((node) => node.label)).toEqual([
      'Frontend — React SPA',
      'Local Storage',
      'Backend — Express API',
      'TMDB',
      'YouTube promotional video integration',
    ]);
  });

  it('renders exactly four relationships with the approved directions', () => {
    expect(diagram?.edges).toHaveLength(4);
    expect(edge('frontend', 'storage')?.bidirectional).toBe(true);
    expect(edge('frontend', 'express')?.bidirectional).toBe(true);
    expect(edge('express', 'tmdb')?.bidirectional).toBe(true);
    expect(edge('frontend', 'youtube')?.bidirectional).toBe(false);
    expect(diagram?.edges.map((candidate) => candidate.label)).toEqual([
      'Reads and writes local data',
      'API requests and responses',
      'Metadata requests and responses',
      'Explicit trailer activation',
    ]);
  });

  it('states both directions for reciprocal edges and only activation for YouTube', () => {
    const text = diagram?.textAlternative ?? '';

    expect(text).toContain('Frontend — React SPA connects to Local Storage');
    expect(text).toContain('Local Storage connects to Frontend — React SPA');
    expect(text).toContain('Frontend — React SPA connects to Backend — Express API');
    expect(text).toContain('Backend — Express API connects to Frontend — React SPA');
    expect(text).toContain('Backend — Express API connects to TMDB');
    expect(text).toContain('TMDB connects to Backend — Express API');
    expect(text).toContain(
      'Frontend — React SPA connects to YouTube promotional video integration',
    );
    expect(text).not.toContain(
      'YouTube promotional video integration connects to Frontend — React SPA',
    );
  });

  it('contains no forbidden architectural component or implication', () => {
    const nodeIds = new Set(diagram?.nodes.map((node) => node.id));
    const labels = (diagram?.nodes.map((node) => node.label) ?? []).join(' ');
    const nodeText = (
      diagram?.nodes.map((node) => `${node.label} ${node.description ?? ''}`) ?? []
    ).join(' ');
    const technicalText = view.technical
      .flatMap((group) => group.items.map((item) => `${item.label} ${item.body ?? ''}`))
      .join(' ');

    for (const forbidden of ['database', 'authentication', 'session', 'cloud', 'livetv']) {
      expect(nodeIds.has(forbidden)).toBe(false);
    }

    expect(labels).not.toMatch(/database|authentication|sessions|cloud/i);
    expect(labels).not.toMatch(/Live TV/i);
    expect(technicalText).toContain('does not use a database');
    expect(technicalText).toContain('does not provide authentication');
    expect(technicalText).toContain('not sent to the backend');
    expect(technicalText).toContain('cross-device synchronization');
    expect(nodeText).toContain('does not access TMDB with provider credentials');
    expect(nodeText).toContain('does not provide in-app playback');
  });

  it('renders the approved technical stack without Walfolio versions', () => {
    const stack = view.technical.find((group) => group.kind === 'stack');
    const architecture = view.technical.find((group) => group.kind === 'architecture');
    const frontend = stack?.categories[0]?.items[0]?.label ?? '';
    const backend = stack?.categories[1]?.items[0]?.label ?? '';
    const body = architecture?.items[0]?.body ?? '';

    expect(frontend).toContain('React 19');
    expect(frontend).toContain('Vite 7');
    expect(frontend).toContain('Tailwind CSS 4');
    expect(backend).toContain('Node.js 22 LTS');
    expect(backend).toContain('Express 5');
    expect(backend).toContain('TMDB provider adapters');
    expect(frontend).not.toContain('Vite 8');
    expect(backend).not.toContain('Node.js 24');

    expect(body).toContain('in the browser');
    expect(body).toContain('TMDB through provider adapters');
    expect(body).toContain('bounded in-memory caching');
  });

  it('keeps Walday on its four-node diagram', () => {
    renderWithProviders(<ProductPage productId="walday" />);

    expect(document.querySelectorAll('[data-architecture-node]')).toHaveLength(4);
  });
});
