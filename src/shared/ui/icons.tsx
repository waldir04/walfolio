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

export const ArrowRightIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export const ArrowUpIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="m5 12 7-7 7 7" />
    <path d="M12 19V5" />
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

export const GitHubIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const GlobeIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </svg>
);

export const ExternalLinkIcon = (props: IconProps = {}): ReactElement => (
  <svg {...baseProps(props)}>
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);
