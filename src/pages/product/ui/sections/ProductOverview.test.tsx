import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderWithProviders } from '@/test/render';

import { ProductOverview } from './ProductOverview';

describe('ProductOverview', () => {
  it('renders an H2 heading and approved copy only', () => {
    renderWithProviders(<ProductOverview heading="Overview" body="Approved overview copy." />);

    expect(screen.getByRole('heading', { level: 2, name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByText('Approved overview copy.')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { level: 3 })).toBeNull();
  });
});
