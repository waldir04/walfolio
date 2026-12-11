import { fireEvent, screen } from '@testing-library/react';
import { useState, type ReactElement } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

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

const scrollToSpy = vi.fn();

beforeEach(() => {
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 120 });
  Object.defineProperty(window, 'scrollTo', { configurable: true, value: scrollToSpy });
});

afterEach(() => {
  scrollToSpy.mockReset();
  Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
});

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

const ShrinkHarness = (): ReactElement => {
  const [total, setTotal] = useState(images.length);
  const dialog = useImageDialog(total);
  const labels = useGalleryLabels();

  return (
    <>
      <button
        type="button"
        onClick={(event) => dialog.open(images.length - 1, event.currentTarget)}
        aria-label="Open last"
      >
        Open last
      </button>
      <button type="button" onClick={() => setTotal(2)} aria-label="Shrink viewer">
        Shrink
      </button>
      <span>{`${dialog.index + 1} / ${dialog.total}`}</span>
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

const ScrollHarness = (): ReactElement => {
  const dialog = useImageDialog(images.length);
  const labels = useGalleryLabels();

  return (
    <>
      <button
        type="button"
        onClick={(event) => dialog.open(0, event.currentTarget)}
        aria-label="Open scroll viewer"
      >
        Open
      </button>
      <ImageLightbox
        open={dialog.isOpen}
        dialogRef={dialog.dialogRef}
        images={images}
        index={dialog.index}
        labels={labels}
        presentation="width-scroll-zoom"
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

  it('locks background scroll while open and restores it on close', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(screen.getByRole('dialog', { name: 'Enlarged screenshot' }), {
      key: 'Escape',
    });

    expect(document.body.style.overflow).toBe('');
    expect(scrollToSpy).toHaveBeenCalledWith(0, 120);
  });

  it('clamps the index when the open image set shrinks', () => {
    renderWithProviders(<ShrinkHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open last' }));

    expect(screen.getByRole('img', { name: 'Screenshot three' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Shrink viewer' }));

    expect(screen.getByRole('img', { name: 'Screenshot two' })).toBeInTheDocument();
    expect(screen.getAllByText('2 / 2').length).toBeGreaterThanOrEqual(1);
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

  it('keeps the shared fit mode free of zoom controls and scroll regions', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });

    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'fit');
    expect(screen.queryByRole('button', { name: 'Enlarge image' })).toBeNull();
    expect(screen.queryByRole('button', { name: 'Return to fitted view' })).toBeNull();
    expect(dialog.querySelector('[data-lightbox-scroll]')).toBeNull();
  });

  it('renders a focusable overflow scroll region in width-scroll-zoom mode', () => {
    renderWithProviders(<ScrollHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open scroll viewer' }));

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const region = screen.getByRole('region', { name: 'Scrollable screenshot' });
    const image = screen.getByRole('img', { name: 'Screenshot one' });

    expect(dialog).toHaveAttribute('data-lightbox-presentation', 'width-scroll-zoom');
    expect(region).toHaveAttribute('tabindex', '0');
    expect(region.className).toContain('overflow-auto');
    expect(region.className).toContain('h-full');
    expect(image.style.width).toBe('100%');
    expect(image.style.height).toBe('auto');
    // Tailwind Preflight's `img { max-width: 100% }` must not clamp the zoomed width.
    expect(image.style.maxWidth).toBe('none');
    expect(image.className).toContain('max-w-none');
    expect(image.className).not.toContain('max-h-full');
    expect(image.className).not.toContain('max-w-full');
    expect(screen.getByText('Caption one')).toBeInTheDocument();
  });

  it('cycles 100/200/300 percent, disables enlarge at 300, and returns to fit', () => {
    renderWithProviders(<ScrollHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open scroll viewer' }));

    const enlarge = screen.getByRole('button', { name: 'Enlarge image' });
    const returnToFit = screen.getByRole('button', { name: 'Return to fitted view' });
    const region = screen.getByRole('region', { name: 'Scrollable screenshot' });

    expect(region).toHaveAttribute('data-lightbox-zoom', '1');
    expect(enlarge).toBeEnabled();

    fireEvent.click(enlarge);

    expect(region).toHaveAttribute('data-lightbox-zoom', '2');
    expect(screen.getByRole('img').style.width).toBe('200%');

    fireEvent.click(enlarge);

    expect(region).toHaveAttribute('data-lightbox-zoom', '3');
    expect(screen.getByRole('img').style.width).toBe('300%');
    expect(enlarge).toBeDisabled();

    fireEvent.click(returnToFit);

    expect(region).toHaveAttribute('data-lightbox-zoom', '1');
    expect(screen.getByRole('img').style.width).toBe('100%');
    expect(returnToFit).toBeEnabled();
  });

  it('resets zoom per image when navigating', () => {
    renderWithProviders(<ScrollHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open scroll viewer' }));

    fireEvent.click(screen.getByRole('button', { name: 'Enlarge image' }));
    expect(screen.getByRole('region', { name: 'Scrollable screenshot' })).toHaveAttribute(
      'data-lightbox-zoom',
      '2',
    );

    fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));

    expect(screen.getByRole('img', { name: 'Screenshot two' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Scrollable screenshot' })).toHaveAttribute(
      'data-lightbox-zoom',
      '1',
    );
  });

  it('scrolls the focused region with the keyboard without navigating images', () => {
    renderWithProviders(<ScrollHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open scroll viewer' }));

    const region = screen.getByRole('region', { name: 'Scrollable screenshot' });

    Object.defineProperty(region, 'scrollHeight', { configurable: true, value: 2000 });
    Object.defineProperty(region, 'clientHeight', { configurable: true, value: 400 });

    fireEvent.keyDown(region, { key: 'ArrowDown' });
    expect(region.scrollTop).toBe(48);

    fireEvent.keyDown(region, { key: 'PageDown' });
    expect(region.scrollTop).toBe(448);

    fireEvent.keyDown(region, { key: 'End' });
    expect(region.scrollTop).toBe(2000);

    fireEvent.keyDown(region, { key: 'Home' });
    expect(region.scrollTop).toBe(0);

    fireEvent.keyDown(region, { key: 'ArrowUp' });
    expect(screen.getByRole('img', { name: 'Screenshot one' })).toBeInTheDocument();
  });

  it('locks background scroll and restores focus in width-scroll-zoom mode', () => {
    renderWithProviders(<ScrollHarness />);
    const trigger = screen.getByRole('button', { name: 'Open scroll viewer' });

    fireEvent.click(trigger);
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(screen.getByRole('dialog', { name: 'Enlarged screenshot' }), {
      key: 'Escape',
    });

    expect(document.body.style.overflow).toBe('');
    expect(scrollToSpy).toHaveBeenCalledWith(0, 120);
    expect(trigger).toHaveFocus();
  });
});

describe('ImageLightbox without an alt-derived title', () => {
  const expectNoAltTitle = (): void => {
    expect(screen.queryByText('Screenshot one')).toBeNull();
    expect(screen.getByRole('img', { name: 'Screenshot one' })).toBeInTheDocument();
    expect(screen.getAllByText('Screenshot 1 / 3').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Caption one')).toBeInTheDocument();
  };

  it('omits the title in fit mode while keeping the image name, position, and caption', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    expectNoAltTitle();
  });

  it('omits the title in width-scroll-zoom mode while keeping the image name, position, and caption', () => {
    renderWithProviders(<ScrollHarness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open scroll viewer' }));

    expectNoAltTitle();
  });
});

describe('ImageLightbox open fade', () => {
  it('marks the existing layout as the fade target without inserting a wrapper', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    const layout = dialog.querySelector('.lightbox-layout');
    const image = screen.getByRole('img', { name: 'Screenshot one' });

    expect(layout).toHaveAttribute('data-lightbox-content', 'true');
    expect(image.parentElement?.className).toContain('lightbox-image-area');
    expect(image.parentElement?.parentElement).toBe(layout);
  });

  it('changes the image without remounting the image area', () => {
    renderWithProviders(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Open viewer' }));

    const firstArea = screen.getByRole('img', { name: 'Screenshot one' }).parentElement;

    fireEvent.click(screen.getByRole('button', { name: 'Next screenshot' }));

    const secondImage = screen.getByRole('img', { name: 'Screenshot two' });

    expect(secondImage.parentElement).toBe(firstArea);
  });

  it('closes immediately from the close control and returns focus to the exact opener', () => {
    renderWithProviders(<Harness />);
    const trigger = screen.getByRole('button', { name: 'Open viewer' });

    fireEvent.click(trigger);

    const dialog = screen.getByRole('dialog', { name: 'Enlarged screenshot' });
    fireEvent.click(screen.getByRole('button', { name: 'Close screenshot viewer' }));

    expect(dialog).not.toHaveAttribute('open');
    expect(trigger).toHaveFocus();
  });
});
