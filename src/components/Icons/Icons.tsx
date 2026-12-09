import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

function baseProps(props: IconProps): SVGProps<SVGSVGElement> {
  return {
    width: 15,
    height: 15,
    viewBox: '0 0 16 16',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'square',
    strokeLinejoin: 'miter',
    'aria-hidden': true,
    ...props,
  };
}

export function ExternalArrowIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M5 3h8v8" />
      <path d="M13 3L4 12" />
    </svg>
  );
}

export function ShuffleIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M2 5h3.2l5.6 6H14" />
      <path d="M11.8 8.8L14 11l-2.2 2.2" />
      <path d="M2 11h3.2l1.8-1.9" />
      <path d="M9.1 6.8L10.8 5H14" />
      <path d="M11.8 2.8L14 5l-2.2 2.2" />
    </svg>
  );
}

export function ResetIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M3 8a5 5 0 1 0 1.5-3.5L2.5 6.5" />
      <path d="M2.5 3v3.5H6" />
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <rect x="5.5" y="5.5" width="8" height="8" />
      <path d="M10.5 5.5V2.5h-8v8h3" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M3 8.5l3.2 3.2L13 4.5" />
    </svg>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M5 2.5h6v3.5l2 2v1.5H3V8l2-2V2.5z" />
      <path d="M8 9.5V14" />
    </svg>
  );
}

export function CompareIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <rect x="2" y="2.5" width="5" height="11" />
      <rect x="9" y="2.5" width="5" height="11" />
    </svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="M10.5 10.5L14 14" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M3.5 3.5l9 9" />
      <path d="M12.5 3.5l-9 9" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M8 3v10" />
      <path d="M3 8h10" />
    </svg>
  );
}

export function KeyboardIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <rect x="1.5" y="3.5" width="13" height="9" />
      <path d="M4 6.5h1M7.5 6.5h1M11 6.5h1M4.5 9.5h7" />
    </svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M10 3.5L5.5 8l4.5 4.5" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...baseProps(props)}>
      <path d="M6 3.5L10.5 8 6 12.5" />
    </svg>
  );
}
