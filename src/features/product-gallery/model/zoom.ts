/** Zoom levels for the opt-in `width-scroll-zoom` image viewer. */
export type ZoomLevel = 1 | 2 | 3;

export const ZOOM_LEVELS = [1, 2, 3] as const satisfies readonly ZoomLevel[];

export const MAX_ZOOM: ZoomLevel = 3;

/** Advances one zoom level and clamps at 300%; the viewer never exceeds `ZOOM_LEVELS`. */
export const nextZoom = (level: ZoomLevel): ZoomLevel => {
  if (level === 1) {
    return 2;
  }

  if (level === 2) {
    return 3;
  }

  return 3;
};

export const isMaxZoom = (level: ZoomLevel): boolean => level === MAX_ZOOM;
