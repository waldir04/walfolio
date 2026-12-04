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

  it('shows a visible position and announces it, with first/last disabled boundaries', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    expect(screen.getAllByText('Screenshot 1 / 3').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('button', { name: 'Previous screenshot' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next screenshot' })).toBeEnabled();

    fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));

    expect(screen.getAllByText('Screenshot 2 / 3').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('img', { name: 'Screenshot two' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));

    expect(screen.getAllByText('Screenshot 3 / 3').length).toBeGreaterThanOrEqual(2);
    expect(screen.getByRole('button', { name: 'Next screenshot' })).toBeDisabled();

    fireEvent.click(screen.getByRole('button', { name: 'Previous screenshot' }));

    expect(screen.getAllByText('Screenshot 2 / 3').length).toBeGreaterThanOrEqual(2);
  });

  it('navigates with Left and Right Arrow only while open and does not wrap', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });

    fireEvent.keyDown(dialog, { key: 'ArrowLeft' });
    expect(screen.getByRole('img', { name: 'Screenshot one' })).toBeInTheDocument();

    fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    expect(screen.getByRole('img', { name: 'Screenshot two' })).toBeInTheDocument();

    fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    fireEvent.keyDown(dialog, { key: 'ArrowRight' });
    expect(screen.getByRole('img', { name: 'Screenshot three' })).toBeInTheDocument();

    fireEvent.keyDown(dialog, { key: 'ArrowLeft' });
    expect(screen.getByRole('img', { name: 'Screenshot two' })).toBeInTheDocument();
  });

  it('constrains the dialog and image to the viewport height with contain sizing', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const image = screen.getByRole('img', { name: 'Screenshot one' });

    expect(dialog.className).toContain('lightbox-dialog');
    expect(dialog.className).not.toContain('overflow-hidden');
    expect(dialog.querySelector('.lightbox-layout')).not.toBeNull();
    expect(image.className).toContain('max-h-full');
    expect(image.className).toContain('max-w-full');
    expect(image.className).toContain('object-contain');
    expect(image.className).toContain('rounded-media');
    expect(image.className).not.toContain('max-h-dvh');
    expect(image.parentElement?.className).toContain('lightbox-image-area');
  });

  it('overlays the previous and next controls on the image area', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    const image = screen.getByRole('img', { name: 'Screenshot one' });
    const previous = screen.getByRole('button', { name: 'Previous screenshot' });
    const next = screen.getByRole('button', { name: 'Next screenshot' });

    for (const control of [previous, next]) {
      expect(control.className).toContain('absolute');
      expect(control.className).toContain('top-1/2');
      expect(control.className).toContain('-translate-y-1/2');
      expect(control.parentElement).toBe(image.parentElement);
    }

    expect(previous.className).toContain('left-(--space-3)');
    expect(next.className).toContain('right-(--space-3)');
  });

  it('renders icon-only named controls with the minimum target size', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    for (const name of ['Previous screenshot', 'Next screenshot', 'Close screenshot viewer']) {
      const control = screen.getByRole('button', { name });

      expect(control.textContent?.trim()).toBe('');
      expect(control.className).toContain('min-h-(--layout-target-min)');
      expect(control.className).toContain('min-w-(--layout-target-min)');
    }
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
