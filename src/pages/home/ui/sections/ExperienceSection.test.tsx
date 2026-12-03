import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageSwitcher } from '@/features/language-switcher';
import { renderWithProviders } from '@/test/render';

import type { EmployerView } from '../../model/presenters';
import { ExperienceSection } from './ExperienceSection';

const globant: EmployerView = {
  id: 'globant',
  organization: 'Globant',
  title: 'Senior Engineer',
  dateRange: 'Jan 2020 – Present',
  description: 'Delivery leadership.',
  technologies: ['TypeScript'],
  projects: [
    {
      id: 'aeromexico',
      client: 'Aeroméxico',
      context: 'Digital channels.',
      dateRange: '2020 – 2021',
      technologies: ['React'],
      responsibilities: 'Led the frontend.',
      achievements: [
        { id: 'a1', title: 'Aeroméxico achievement', description: 'Improved delivery.' },
      ],
    },
    {
      id: 'pluto',
      client: 'Pluto TV',
      context: 'Streaming.',
      dateRange: '2021 – 2022',
      technologies: ['React'],
      responsibilities: 'Built the web player.',
      achievements: [{ id: 'a2', title: 'Pluto achievement', description: 'Scaled playback.' }],
    },
    {
      id: 'disney',
      client: 'Disney Parks',
      context: 'Guest experiences.',
      dateRange: '2022 – 2023',
      technologies: ['React'],
      responsibilities: 'Supported the experience platform.',
      achievements: [{ id: 'a3', title: 'Disney achievement', description: 'Shipped a feature.' }],
    },
  ],
  mark: null,
};

const scotiabank: EmployerView = {
  id: 'scotiabank',
  organization: 'Scotiabank Colpatria',
  title: 'Engineer',
  dateRange: '2018 – 2019',
  description: 'Banking platform.',
  technologies: [],
  projects: [],
  mark: null,
};

const renderExperience = (employers: readonly EmployerView[], pendingIds: readonly string[] = []) =>
  renderWithProviders(
    <>
      <LanguageSwitcher />
      <ExperienceSection
        heading="Professional Experience"
        supporting={null}
        employers={employers}
        pendingIds={pendingIds}
      />
    </>,
  );

describe('ExperienceSection', () => {
  it('keeps organization, role title, and dates visible while collapsed', () => {
    renderExperience([globant]);

    expect(screen.getByText('Globant')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Senior Engineer' })).toBeInTheDocument();
    expect(screen.getByText('Jan 2020 – Present')).toBeInTheDocument();
    expect(screen.queryByText('Aeroméxico', { ignore: '[aria-hidden="true"] *' })).toBeNull();
  });

  it('expands employers independently and exposes aria-expanded', () => {
    renderExperience([globant, scotiabank]);

    const globantControl = screen.getByRole('button', { name: 'View details: Globant' });
    const scotiabankControl = screen.getByRole('button', {
      name: 'View details: Scotiabank Colpatria',
    });

    fireEvent.click(globantControl);
    fireEvent.click(scotiabankControl);

    expect(screen.getByRole('button', { name: 'Hide details: Globant' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(
      screen.getByRole('button', { name: 'Hide details: Scotiabank Colpatria' }),
    ).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('heading', { level: 4, name: 'Aeroméxico' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 4, name: 'Pluto TV' })).toBeInTheDocument();
  });

  it('stacks client engagements without an inter-item gap', () => {
    renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));

    const clientHeading = screen.getByRole('heading', { level: 4, name: 'Aeroméxico' });
    const projectList = clientHeading.closest('li')?.parentElement;

    expect(projectList?.className).toContain('flex-col');
    expect(projectList?.className).not.toContain('gap-');
  });

  it('keeps project and achievement disclosures independent', () => {
    renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Pluto TV' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico achievement' }));

    expect(screen.getByText('Delivery leadership.')).toBeInTheDocument();
    expect(screen.getByText('Led the frontend.')).toBeInTheDocument();
    expect(screen.getByText('Built the web player.')).toBeInTheDocument();
    expect(screen.getByText('Improved delivery.')).toBeInTheDocument();
    expect(screen.queryByText('Scaled playback.', { ignore: '[aria-hidden="true"] *' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Hide details: Pluto TV' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  it('exposes no project sub-level for a non-Globant employer', () => {
    renderExperience([scotiabank]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Scotiabank Colpatria' }));

    expect(screen.getByText('Banking platform.')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 4 })).toBeNull();
  });

  it('keeps the right column abstract and hidden from assistive technology', () => {
    const { container } = renderExperience([globant]);

    const decoration = container.querySelector('[data-decoration="experience-abstract"]');

    expect(decoration).not.toBeNull();
    expect(decoration).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('[data-decoration="experience-abstract"] img')).toBeNull();
  });

  it('uses reduced-motion-safe transition classes on the disclosure panel wrapper', () => {
    const { container } = renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));

    const panel = container.querySelector('#employer-panel-globant')?.parentElement?.parentElement;
    expect(panel?.className ?? '').toContain('motion-reduce:transition-none');
    expect(panel?.className ?? '').toContain('duration-(--motion-duration-fast)');
    expect(panel?.className ?? '').toContain('ease-(--motion-easing-standard)');
  });

  it('shows a downward chevron with View details and an upward chevron with Hide details at all levels', () => {
    const { container } = renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico' }));

    for (const name of ['Aeroméxico achievement']) {
      expect(screen.getByRole('button', { name: `View details: ${name}` })).toBeInTheDocument();
    }

    for (const name of ['Globant', 'Aeroméxico']) {
      const button = screen.getByRole('button', { name: `Hide details: ${name}` });
      expect(button.querySelector('[data-disclosure-chevron]')).toHaveAttribute(
        'data-disclosure-chevron',
        'up',
      );
    }

    expect(container.textContent).not.toMatch(/[+−]/);
  });

  it('keeps two projects open while a third is expanded', () => {
    renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Pluto TV' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Disney Parks' }));

    for (const name of ['Aeroméxico', 'Pluto TV', 'Disney Parks']) {
      expect(screen.getByRole('button', { name: `Hide details: ${name}` })).toHaveAttribute(
        'aria-expanded',
        'true',
      );
    }
  });

  it('stays usable when the site locale changes while panels are open', () => {
    renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));
    fireEvent.click(screen.getByRole('button', { name: 'Español' }));

    expect(screen.getByRole('heading', { level: 4, name: 'Aeroméxico' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Ocultar detalles: Globant' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Ver detalles: Aeroméxico' })).toBeInTheDocument();
  });

  it('marks pending employer slots only when explicitly supplied', () => {
    renderExperience([], ['employer-globant']);

    expect(document.querySelector('[data-pending-content="employer-globant"]')).not.toBeNull();
  });
});
