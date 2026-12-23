import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function EyebrowBadgeIcon(props: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z" />
      <path d="M12 15v6" />
      <path d="M8.5 13.5 6 20l4-1.5" />
      <path d="M15.5 13.5 18 20l-4-1.5" />
      <circle cx="12" cy="10" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function RobotArmIcon(props: IconProps) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M19.93 8.35 16.33 3.4a1 1 0 0 0-1.4-.22l-.55.4a1.5 1.5 0 0 0-2.05.45L9.48 8.32a2.5 2.5 0 0 0-.41 1.38V11H6v2h3v4H4v2h16v-2h-5v-2.75l2.7-1.62 1.77 1.18a.75.75 0 0 0 1.04-.21l.83-1.24a.75.75 0 0 0-.21-1.04l-1.2-.97ZM11 17v-4.55l3.09-4.63 2.58 3.55L11.5 14.5A1 1 0 0 0 11 15.36V17Z" />
      <path d="M19.5 4.5 21 3l-2 4-1.5-1.5L19.5 4.5Z" />
    </svg>
  );
}

export function VerifiedSealIcon(props: IconProps) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="m23 12-2.44-2.79.34-3.69-3.61-.82-1.89-3.2L12 2.96 8.6 1.5 6.71 4.69 3.1 5.5l.34 3.7L1 12l2.44 2.79-.34 3.7 3.61.82 1.89 3.2L12 21.04l3.4 1.46 1.89-3.2 3.61-.82-.34-3.69L23 12Zm-12.91 4.72-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35Z" />
    </svg>
  );
}

export function RightArrowIcon(props: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function DoubleChevronIcon(props: IconProps) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m6 17 5-5-5-5" />
      <path d="m13 17 5-5-5-5" />
    </svg>
  );
}

export function OilBarrelIcon(props: IconProps) {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5 4h14" />
      <path d="M5 20h14" />
      <path d="M6.5 4v16" />
      <path d="M17.5 4v16" />
      <path d="M5 10h14" />
      <path d="M5 14h14" />
      <path
        d="M12 10.6c1.1 1.4 1.8 2.3 1.8 3.1a1.8 1.8 0 0 1-3.6 0c0-.8.7-1.7 1.8-3.1Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function IndustrialBatteryIcon(props: IconProps) {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M7 7V5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v2" />
      <path d="M14 7V5a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v2" />
      <path d="M12.7 10 9.8 14h3.2l-1.7 3.5" />
    </svg>
  );
}

export function EnergyFolderIcon(props: IconProps) {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-10Z" />
      <circle cx="12" cy="13.5" r="2.2" />
      <path d="M12 10v1.3M12 15.7V17M8.5 13.5h1.3M14.2 13.5h1.3M9.5 11l.9.9M13.6 15.1l.9.9M14.5 11l-.9.9M10.4 15.1l-.9.9" />
    </svg>
  );
}

export function ManufacturingOemIcon(props: IconProps) {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 20h7" />
      <path d="M6 20v-7l4-6 5 1 2.5 5" />
      <path d="M8.5 20v-5.5L11.5 10l2.5.6" />
      <circle cx="10.2" cy="6.8" r="1.4" />
      <path d="m16.3 14.5 1.4 2.5" />
      <path d="m19.2 13.2 1.3 2.3" />
    </svg>
  );
}

export function ConstructionToolsIcon(props: IconProps) {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="m21.6 18.2-6.2-6.2 1.7-1.7a4.5 4.5 0 0 0-5.8-5.8l2.2 2.2-2.8 2.8-2.2-2.2a4.5 4.5 0 0 0 5.8 5.8l-1.7 1.7 6.2 6.2a1.4 1.4 0 0 0 2 0l.8-.8a1.4 1.4 0 0 0 0-2Z" />
      <path d="M3.8 18.5 5.5 20.2l5.7-5.7-1.7-1.7-5.7 5.7Z" />
      <path d="M19.8 4.2 17 7l-1.8-1.8 2.8-2.8-2-1.1-4.2 4.2 3.1 3.1 4.2-4.2-1.1-2Z" opacity="0.95" />
    </svg>
  );
}

export function IndustrialEquipmentIcon(props: IconProps) {
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 20h16" />
      <path d="M6 20V5h12v4" />
      <rect
        x="12"
        y="9"
        width="6"
        height="11"
        rx="1"
        fill="currentColor"
        stroke="none"
      />
      <circle cx="15" cy="17" r="1" fill="var(--color-navy-primary)" stroke="none" />
    </svg>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
