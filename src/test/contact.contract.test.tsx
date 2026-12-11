import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '@/app/App';
import { renderWithProviders } from '@/test/render';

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
    expect(contactHrefs).toEqual([
      'mailto:waldir04@gmail.com',
      'https://www.linkedin.com/in/waldirmartinez',
      'https://github.com/waldir04',
    ]);
    expect(container.querySelector('a[href="#"], a[href=""]')).toBeNull();
    expect(contact?.querySelector('form, input, textarea, select')).toBeNull();
  });

  it('renders Email and LinkedIn as primary actions and GitHub as complementary', () => {
    const { container } = renderWithProviders(<App />);
    const contact = container.querySelector('#contact') as HTMLElement;
    const scope = within(contact);

    expect(scope.getByRole('link', { name: 'Email' })).toHaveAttribute(
      'href',
      'mailto:waldir04@gmail.com',
    );
    expect(scope.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/waldirmartinez',
    );
    const github = scope.getByRole('link', { name: /GitHub/ });

    expect(github).toHaveAttribute('href', 'https://github.com/waldir04');
    expect(github).toHaveAttribute('data-contact-complementary', 'true');
  });

  it('announces new-context external destinations in both Contact and Footer', () => {
    renderWithProviders(<App />);

    const contact = document.getElementById('contact') as HTMLElement;
    const footer = screen.getByRole('contentinfo');
    const contactLinks = within(contact).getAllByRole('link');
    const footerConnect = footer.querySelector('nav[aria-labelledby="footer-connect-heading"]');

    expect(contactLinks.map((link) => link.getAttribute('href'))).toEqual(
      Array.from(footerConnect?.querySelectorAll('a[href]') ?? []).map((anchor) =>
        anchor.getAttribute('href'),
      ),
    );

    for (const link of contactLinks) {
      expect(link.getAttribute('href')).not.toBe('#');
    }

    for (const link of [
      within(contact).getByRole('link', { name: /LinkedIn/ }),
      within(contact).getByRole('link', { name: /GitHub/ }),
    ]) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(link).toHaveAccessibleName(/opens in a new tab/);
    }
  });
});
