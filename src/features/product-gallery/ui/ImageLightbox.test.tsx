import { fireEvent, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';

import type { GalleryItemView } from '@/pages/product/model/pageView';
import { renderWithProviders } from '@/test/render';

import { useImageDialog } from '../model/useImageDialog';

import { ImageLightbox } from './ImageLightbox';
import { useGalleryLabels } from './labels';

const item = (id: string): GalleryItemView => ({
  id,
  src: `/media/${id}.png`,
  alt: `Screenshot ${id}`,
  caption: `Caption ${id}`,
  width: 1200,
  height: 800,
  aspectRatio: '3 / 2',
  loading: 'lazy',
  source: 'approved',
  previewMarker: null,
});

const images = [item('one'), item('two'), item('three')];

const Harness = (): ReactElement => {
  const dialog = useImageDialog(images.length);
  const labels = useGalleryLabels();

  return (
    <>
      <button
        type="button"
        onClick={(event) => dialog.open(0, event.currentTarget)}
        aria-label="Open viewer"
      >
        Open
      </button>
      <ImageLightbox
        open={dialog.isOpen}
        dialogRef={dialog.dialogRef}
        images={images}
        index={dialog.index}
        labels={labels}
        onClose={() => dialog.close()}
        onDialogClose={dialog.onDialogClose}
        onPrevious={dialog.showPrevious}
        onNext={dialog.showNext}
      />
    </>
  );
};

describe('ImageLightbox', () => {
  it('opens with a visible accessible name, description, and close control', () => {
    renderWithProviders(<Harness />);
    const trigger = screen.getByRole('button', { name: 'Open viewer' });

    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    expect(dialog).toHaveAttribute('open');
    expect(screen.getByRole('img', { name: 'Screenshot one' })).toBeInTheDocument();
    expect(screen.getByText('Caption one')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close screenshot viewer' })).toBeInTheDocument();
  });

  it('announces position and navigates previous/next with first/last boundaries', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    expect(screen.getByText('Screenshot 1 / 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Previous screenshot' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next screenshot' })).toBeEnabled();

    fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));

    expect(screen.getByText('Screenshot 2 / 3')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Screenshot two' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));

    expect(screen.getByText('Screenshot 3 / 3')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next screenshot' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Previous screenshot' }));

    expect(screen.getByText('Screenshot 2 / 3')).toBeInTheDocument();
  });

  it('closes on Escape and returns focus to the triggering control', () => {
    renderWithProviders(<Harness />);
    const trigger = screen.getByRole('button', { name: 'Open viewer' });

    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    fireEvent.keyDown(dialog, { key: 'Escape' });

    expect(dialog).not.toHaveAttribute('open');
    expect(trigger).toHaveFocus();
  });
});
