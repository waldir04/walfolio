import { screen, within } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { App } from '@/app/App';
import { toContactViews } from '@/pages/home/model/presenters';
import type { ContactDestination } from '@/pages/home/model/content';
import { ContactSection } from '@/pages/home/ui/sections/ContactSection';
import { resolveMessages } from '@/shared/i18n/es';
import { SiteFooter } from '@/widgets/site-chrome';
import { renderWithProviders } from '@/test/render';

const approved: ContactDestination['approval'] = {
  status: 'approved',
  approvalReference: 'fixture-only',
  notes: null,
};

const destinations: readonly ContactDestination[] = [
  {
    id: 'email',
    kind: 'email',
    labelKey: 'header.contactCta',
    href: 'mailto:hello@example.test',
    external: true,
    newContext: false,
    approval: approved,
  },
  {
    id: 'profile',
    kind: 'profile',
    labelKey: 'header.nav.about',
    href: 'https://example.test/profile',
    external: true,
    newContext: true,
    approval: approved,
  },
];

describe('contact contract', () => {
  it('keeps Contact and Footer on the same approved destinations', () => {
    const { container } = renderWithProviders(<App />);
    const contact = container.querySelector('#contact');
    const footer = screen.getByRole('contentinfo');

    const contactHrefs = Array.from(contact?.querySelectorAll('a[href]') ?? []).map((anchor) =>
      anchor.getAttribute('href'),
    );
    const footerConnect = footer.querySelector('nav[aria-labelledby="footer-connect-heading"]');
    const footerHrefs = Array.from(footerConnect?.querySelectorAll('a[href]') ?? []).map((anchor) =>
      anchor.getAttribute('href'),
    );

    expect(contactHrefs).toEqual(footerHrefs);
    expect(container.querySelector('a[href="#"], a[href=""]')).toBeNull();
    expect(contact?.querySelector('form, input, textarea, select')).toBeNull();
  });

  it('announces new-context external destinations in both Contact and Footer', () => {
    const messages = resolveMessages('en');
    const actions = toContactViews(destinations, messages);

    const { container } = renderWithProviders(
      <>
        <ContactSection
          heading="Contact"
          invitation={null}
          actions={actions}
          onNavigate={vi.fn()}
        />
        <SiteFooter
          brand="Walfolio"
          line={null}
          explore={[]}
          connect={actions}
          legal={null}
          labels={{ explore: 'Explore', connect: 'Connect' }}
          onNavigate={vi.fn()}
        />
      </>,
    );

    const contact = container.querySelector('#contact');
    const footer = screen.getByRole('contentinfo');
    const contactLinks = within(contact as HTMLElement).getAllByRole('link');
    const footerLinks = within(footer).getAllByRole('link');

    expect(contactLinks.map((link) => link.getAttribute('href'))).toEqual(
      footerLinks.map((link) => link.getAttribute('href')),
    );

    for (const link of [...contactLinks, ...footerLinks]) {
      expect(link.getAttribute('href')).not.toBe('#');
    }

    for (const link of screen.getAllByRole('link', { name: /About/ })) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link).toHaveAccessibleName(/opens in a new tab/);
    }
  });
});
