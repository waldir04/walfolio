import { useEffect, useRef, useState, type RefObject } from 'react';

export type UseNearViewportResult = {
  readonly ref: RefObject<HTMLDivElement | null>;
  readonly nearViewport: boolean;
};

/**
 * Reports when the observed frame first approaches the viewport. The poster attribute stays absent
 * until then, so the browser cannot fetch it on first load. When `IntersectionObserver` is
 * unavailable the hook fails open: the media element still uses `preload="none"` and no media bytes
 * are requested before activation.
 */
export const useNearViewport = (): UseNearViewportResult => {
  const ref = useRef<HTMLDivElement>(null);
  const [nearViewport, setNearViewport] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    const target = ref.current;

    if (target === null) {
      setNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, []);

  return { ref, nearViewport };
};
