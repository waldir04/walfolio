import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageSwitcher } from '@/features/language-switcher';
import { renderWithProviders } from '@/test/render';

import type { EmployerView } from '../../model/presenters';
import { ExperienceSection } from './ExperienceSection';

const globant: EmployerView = {
  id: 'globant',
  organization: 'Globant',
  title: 'Senior Web UI Developer',
  location: 'Bogotá, Colombia',
  dateRange: 'Jul 2020 – Oct 2026',
  description: 'First paragraph.\n\nSecond paragraph.',
  technologies: ['TypeScript'],
  projects: [
    {
      id: 'pluto-tv',
      client: 'Pluto TV',
      context: 'Streaming context.',
      dateRange: null,
      technologies: ['React'],
      responsibilities: null,
      achievements: [],
    },
    {
      id: 'aeromexico',
      client: 'Aeroméxico',
      context: 'Aviation context.',
      dateRange: null,
      technologies: ['React'],
      responsibilities: 'First responsibility.\n\nSecond responsibility.',
      achievements: [],
    },
    {
      id: 'royal-caribbean',
      client: 'Royal Caribbean',
      context: 'Cruise context.',
      dateRange: null,
      technologies: ['React'],
      responsibilities: null,
      achievements: [],
    },
    {
      id: 'disney-parks',
      client: 'Disney Parks',
      context: 'Parks context.',
      dateRange: null,
      technologies: ['Angular'],
      responsibilities: null,
      achievements: [],
    },
    {
      id: 'sportian',
      client: 'Sportian',
      context: 'Sports context.',
      dateRange: null,
      technologies: ['React'],
      responsibilities: null,
      achievements: [],
    },
  ],
  mark: null,
};

const domicilios: EmployerView = {
  id: 'domicilios',
  organization: 'Domicilios.com',
  title: 'Frontend Developer',
  location: null,
  dateRange: null,
  description: 'Delivery platform.',
  technologies: [],
  projects: [],
  mark: null,
};

const globantWithAchievement: EmployerView = {
  ...globant,
  projects: [
    {
      id: 'pluto-tv',
      client: 'Pluto TV',
      context: 'Streaming context.',
      dateRange: null,
      technologies: ['React'],
      responsibilities: null,
      achievements: [
        {
          id: 'pluto-achievement',
          title: 'Achievement title',
          description: 'Achievement detail.',
        },
      ],
    },
  ],
};

const renderExperience = (employers: readonly EmployerView[]) =>
  renderWithProviders(
    <>
      <LanguageSwitcher />
      <ExperienceSection
        heading="Professional Experience"
        supporting={null}
        employers={employers}
      />
    </>,
  );

describe('ExperienceSection', () => {
  it('uses the full section width with no side panel', () => {
    const { container } = renderExperience([globant]);

    expect(container.querySelector('[data-decoration="experience-abstract"]')).toBeNull();
    expect(container.querySelector('.md\\:grid-cols-2')).toBeNull();
  });

  it('keeps organization, role title, and documented dates visible while collapsed', () => {
    renderExperience([globant]);

    expect(screen.getByText('Globant')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Senior Web UI Developer' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Bogotá, Colombia')).toBeInTheDocument();
    expect(screen.getByText('Jul 2020 – Oct 2026')).toBeInTheDocument();
    expect(screen.queryByText('Pluto TV', { ignore: '[aria-hidden="true"] *' })).toBeNull();
  });

  it('renders multi-paragraph employer copy as paragraph blocks when expanded', () => {
    const { container } = renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));

    expect(screen.getByText('First paragraph.')).toBeInTheDocument();
    expect(screen.getByText('Second paragraph.')).toBeInTheDocument();
    expect(container.querySelectorAll('#employer-panel-globant p').length).toBeGreaterThanOrEqual(
      2,
    );
  });

  it('nests the five Globant client engagements beneath the employer', () => {
    renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));

    for (const client of [
      'Pluto TV',
      'Aeroméxico',
      'Royal Caribbean',
      'Disney Parks',
      'Sportian',
    ]) {
      expect(screen.getByRole('heading', { level: 4, name: client })).toBeInTheDocument();
    }
  });

  it('omits undocumented location and dates instead of inferring them', () => {
    renderExperience([domicilios]);

    expect(screen.getByText('Domicilios.com')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'View details: Domicilios.com' }));

    expect(screen.getByText('Delivery platform.')).toBeInTheDocument();
    expect(screen.queryByText('Bogotá, Colombia')).toBeNull();
    expect(screen.queryByText(/Present|Jul 2020/)).toBeNull();
  });

  it('expands employers independently and exposes aria-expanded', () => {
    renderExperience([globant, domicilios]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Domicilios.com' }));

    expect(screen.getByRole('button', { name: 'Hide details: Globant' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('button', { name: 'Hide details: Domicilios.com' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  it('reduces the bottom spacing of collapsed project cards', () => {
    renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));

    const projectButton = screen.getByRole('button', { name: 'View details: Pluto TV' });
    const projectCard = projectButton.parentElement;

    expect(projectCard?.className).toContain('pb-(--space-2)');
    expect(projectCard?.className).not.toContain('p-(--space-5)');
  });

  it('keeps project disclosures independent', () => {
    renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Pluto TV' }));

    expect(screen.getByText('Streaming context.')).toBeInTheDocument();
    expect(screen.getByText('Aviation context.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Hide details: Pluto TV' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });

  it('renders multi-paragraph responsibilities as paragraph blocks', () => {
    renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Aeroméxico' }));

    expect(screen.getByText('First responsibility.')).toBeInTheDocument();
    expect(screen.getByText('Second responsibility.')).toBeInTheDocument();
  });

  it('uses reduced-motion-safe transition classes on the disclosure panel wrapper', () => {
    const { container } = renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));

    const panel = container.querySelector('#employer-panel-globant')?.parentElement?.parentElement;
    expect(panel?.className ?? '').toContain('motion-reduce:transition-none');
    expect(panel?.className ?? '').toContain('duration-(--motion-duration-fast)');
    expect(panel?.className ?? '').toContain('ease-(--motion-easing-standard)');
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
  });

  it('keeps nested-open and rapid-toggle state consistent without duplicating content', () => {
    renderExperience([globant]);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Pluto TV' }));

    expect(screen.getByText('Streaming context.')).toBeInTheDocument();
    expect(screen.getAllByText('Streaming context.')).toHaveLength(1);
    expect(screen.queryByRole('button', { name: 'Hide details: Aeroméxico' })).toBeNull();
    expect(
      screen
        .getByRole('button', { name: 'Hide details: Pluto TV' })
        .querySelector('[data-disclosure-chevron]'),
    ).toHaveAttribute('data-disclosure-chevron', 'up');

    fireEvent.click(screen.getByRole('button', { name: 'Hide details: Pluto TV' }));
    fireEvent.click(screen.getByRole('button', { name: 'View details: Pluto TV' }));
    fireEvent.click(screen.getByRole('button', { name: 'Hide details: Pluto TV' }));

    expect(screen.getByRole('button', { name: 'View details: Pluto TV' })).toHaveAttribute(
      'aria-expanded',
      'false',
    );
    expect(screen.getAllByText('Streaming context.')).toHaveLength(1);

    fireEvent.click(screen.getByRole('button', { name: 'View details: Pluto TV' }));

    expect(screen.getByRole('button', { name: 'Hide details: Pluto TV' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getAllByText('Streaming context.')).toHaveLength(1);
    expect(screen.getByRole('button', { name: 'Hide details: Globant' })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
  });
});

describe('Professional Experience hierarchy', () => {
  it('separates employer, project, and achievement levels without changing heading order', () => {
    renderExperience([globantWithAchievement]);

    const employerRoot = screen
      .getByRole('button', { name: 'View details: Globant' })
      .closest('[data-disclosure-root]');

    expect(employerRoot).toHaveAttribute('data-disclosure-root', 'true');
    expect(employerRoot?.className).toContain('bg-(--surface-section-white)');
    expect(employerRoot?.className).toContain('border');
    expect(employerRoot?.className).toContain('p-(--space-6)');
    expect(
      screen.getByRole('heading', { level: 3, name: 'Senior Web UI Developer' }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));

    const projectRoot = screen
      .getByRole('button', { name: 'View details: Pluto TV' })
      .closest('[data-disclosure-root]');

    expect(projectRoot?.className).toContain('bg-surface-subtle');
    expect(projectRoot?.className).toContain('border');
    expect(projectRoot?.className).toContain('ms-');
    expect(screen.getByRole('heading', { level: 4, name: 'Pluto TV' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'View details: Pluto TV' }));

    const achievementRoot = screen
      .getByRole('button', { name: 'View details: Achievement title' })
      .closest('[data-disclosure-root]');

    expect(achievementRoot?.className).toContain('border-t');
    expect(achievementRoot?.className).toContain('ms-');
    expect(achievementRoot?.className).not.toContain('ring-1');
    expect(
      screen.getByRole('heading', { level: 5, name: 'Achievement title' }),
    ).toBeInTheDocument();
  });

  it('shows comparable tabular dates, the active state, and the reading measure', () => {
    renderExperience([globantWithAchievement]);

    const date = screen.getByText('Jul 2020 – Oct 2026');

    expect(date.className).toContain('tabular-nums');
    expect(date.closest('[data-experience-metadata]')).not.toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'View details: Globant' }));

    const employerRoot = screen
      .getByRole('button', { name: 'Hide details: Globant' })
      .closest('[data-disclosure-root]');

    expect(employerRoot).toHaveAttribute('data-expanded', 'true');
    expect(employerRoot?.className).toContain('ring-1');
    expect(employerRoot?.className).toContain('shadow-small');
    expect(screen.getByText('First paragraph.').className).toContain(
      'max-w-(--layout-faq-measure)',
    );

    fireEvent.click(screen.getByRole('button', { name: 'View details: Pluto TV' }));

    const projectRoot = screen
      .getByRole('button', { name: 'Hide details: Pluto TV' })
      .closest('[data-disclosure-root]');

    expect(projectRoot).toHaveAttribute('data-expanded', 'true');
    expect(projectRoot?.className).toContain('ring-1');
    expect(screen.getByText('Streaming context.').className).toContain(
      'max-w-(--layout-faq-measure)',
    );
  });
});
