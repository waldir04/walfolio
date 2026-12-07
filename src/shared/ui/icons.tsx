import type { ReactElement, SVGProps } from 'react';

/**
 * Small inline SVG icon set with Lucide-style 24×24 geometry. Icons are decorative: they always
 * carry `aria-hidden="true"`, so the accessible name lives on the surrounding native control.
 * No icon dependency is introduced.
 */

type IconProps = SVGProps<SVGSVGElement>;

const baseProps = (props: IconProps): IconProps => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
  ...props,
});

export const ArrowLeftIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="M19 12H5" />
    <path d="m12 19-7-7 7-7" />
  </svg>
);

export const ChevronLeftIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export const ChevronRightIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export const ChevronDownIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const CloseIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const ZoomInIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
);

export const FitIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="M8 3H5a2 2 0 0 0-2 2v3" />
    <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
    <path d="M3 16v3a2 2 0 0 0 2 2h3" />
    <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
  </svg>
);
