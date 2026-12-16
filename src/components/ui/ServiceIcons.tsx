import type { ServiceIconKey } from "@/src/types/zentrix";

interface ServiceIconProps {
  name: ServiceIconKey;
  inverted?: boolean;
  className?: string;
}

export function ServiceIcon({
  name,
  inverted = false,
  className = "h-10 w-10",
}: ServiceIconProps) {
  const strokeMain = inverted ? "#FFFFFF" : "#102B46";
  const strokeAccent = inverted ? "#318CE7" : "#1769AA";
  const gold = "#C6A45C";

  switch (name) {
    case "custom-software":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <polygon
            points="20,4 34,12 34,28 20,36 6,28 6,12"
            stroke={strokeMain}
            strokeWidth="1.4"
          />
          <path
            d="M20 4V20M20 20L34 12M20 20L6 12M20 20V36"
            stroke={strokeAccent}
            strokeWidth="1.3"
          />
          <rect
            x="17.5"
            y="17.5"
            width="5"
            height="5"
            transform="rotate(45 20 20)"
            fill={gold}
          />
        </svg>
      );

    case "web-apps":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="7" width="32" height="26" stroke={strokeMain} strokeWidth="1.4" />
          <path d="M4 13H36" stroke={strokeMain} strokeWidth="1.3" />
          <circle cx="8.5" cy="10" r="1.1" fill={gold} />
          <circle cx="12.5" cy="10" r="1.1" fill={strokeAccent} />
          <path
            d="M11 20L15 23.5L11 27M29 20L25 23.5L29 27M21.5 18.5L18.5 28.5"
            stroke={strokeAccent}
            strokeWidth="1.4"
            strokeLinecap="square"
          />
        </svg>
      );

    case "mobile-apps":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="11" y="4" width="18" height="32" rx="2" stroke={strokeMain} strokeWidth="1.4" />
          <path d="M11 10H29M11 30H29" stroke={strokeMain} strokeOpacity="0.45" strokeWidth="1.2" />
          <rect x="15" y="14" width="10" height="5" stroke={strokeAccent} strokeWidth="1.3" />
          <path d="M15 23H25M15 26.5H21.5" stroke={strokeAccent} strokeWidth="1.3" />
          <circle cx="20" cy="33" r="1.2" fill={gold} />
        </svg>
      );

    case "enterprise-systems":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="6" width="14" height="12" stroke={strokeMain} strokeWidth="1.4" />
          <rect x="22" y="6" width="14" height="12" stroke={strokeAccent} strokeWidth="1.4" />
          <rect x="4" y="22" width="32" height="12" stroke={strokeMain} strokeWidth="1.4" />
          <path d="M11 18V22M29 18V22" stroke={gold} strokeWidth="1.4" />
          <path d="M9 28H22M26 28H31" stroke={strokeAccent} strokeWidth="1.4" />
          <circle cx="29" cy="12" r="1.6" fill={gold} />
        </svg>
      );

    case "architecture-modernization":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <path d="M7 28L20 34L33 28" stroke={strokeMain} strokeWidth="1.4" />
          <path d="M7 21L20 27L33 21" stroke={strokeAccent} strokeWidth="1.4" />
          <polygon points="20,7 33,13.5 20,20 7,13.5" stroke={strokeMain} strokeWidth="1.4" />
          <circle cx="20" cy="13.5" r="2.2" fill={gold} />
        </svg>
      );

    case "process-automation":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="5" stroke={strokeMain} strokeWidth="1.4" />
          <circle cx="28" cy="28" r="5" stroke={strokeAccent} strokeWidth="1.4" />
          <path
            d="M17 12H26C27.1 12 28 12.9 28 14V23"
            stroke={strokeAccent}
            strokeWidth="1.4"
          />
          <path
            d="M23 28H14C12.9 28 12 27.1 12 26V17"
            stroke={strokeMain}
            strokeWidth="1.4"
          />
          <circle cx="12" cy="12" r="1.6" fill={gold} />
          <circle cx="28" cy="28" r="1.6" fill={gold} />
        </svg>
      );

    case "api-integration":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="15" width="9" height="10" stroke={strokeMain} strokeWidth="1.4" />
          <rect x="27" y="15" width="9" height="10" stroke={strokeMain} strokeWidth="1.4" />
          <circle cx="20" cy="20" r="4.5" stroke={strokeAccent} strokeWidth="1.5" />
          <path d="M13 20H15.5M24.5 20H27" stroke={gold} strokeWidth="1.6" />
          <path d="M20 7V15.5M20 24.5V33" stroke={strokeAccent} strokeWidth="1.3" strokeDasharray="2 2" />
          <circle cx="20" cy="7" r="1.5" fill={gold} />
          <circle cx="20" cy="33" r="1.5" fill={gold} />
        </svg>
      );

    case "tech-consulting":
      return (
        <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="14" stroke={strokeMain} strokeWidth="1.4" />
          <circle cx="20" cy="20" r="6" stroke={strokeAccent} strokeWidth="1.3" strokeDasharray="3 3" />
          <path d="M20 4V9M20 31V36M4 20H9M31 20H36" stroke={strokeMain} strokeWidth="1.3" />
          <polygon points="20,11 23,20 20,29 17,20" fill={gold} fillOpacity="0.9" />
        </svg>
      );
  }
}
