interface CountryFlagProps {
  code: string;
  className?: string;
}

export function CountryFlag({
  code,
  className = 'h-3.5 w-5 rounded-[3px]',
}: CountryFlagProps) {
  const shared = {
    viewBox: '0 0 20 14',
    className: `${className} shrink-0 shadow-[0_0_0_1px_rgba(15,23,42,0.12)]`,
    'aria-hidden': true as const,
  };

  switch (code) {
    case 'UA':
      return (
        <svg {...shared}>
          <rect width="20" height="7" fill="#0057B7" />
          <rect y="7" width="20" height="7" fill="#FFD700" />
        </svg>
      );
    case 'PL':
      return (
        <svg {...shared}>
          <rect width="20" height="7" fill="#FFFFFF" />
          <rect y="7" width="20" height="7" fill="#DC143C" />
        </svg>
      );
    case 'DE':
      return (
        <svg {...shared}>
          <rect width="20" height="4.67" fill="#111827" />
          <rect y="4.67" width="20" height="4.67" fill="#DD0000" />
          <rect y="9.33" width="20" height="4.67" fill="#FFCE00" />
        </svg>
      );
    case 'CZ':
      return (
        <svg {...shared}>
          <rect width="20" height="7" fill="#FFFFFF" />
          <rect y="7" width="20" height="7" fill="#D7141A" />
          <polygon points="0,0 10,7 0,14" fill="#11457E" />
        </svg>
      );
    case 'GB':
      return (
        <svg {...shared}>
          <rect width="20" height="14" fill="#012169" />
          <path d="M0 0 L20 14 M20 0 L0 14" stroke="#FFFFFF" strokeWidth="2.6" />
          <path d="M0 0 L20 14 M20 0 L0 14" stroke="#C8102E" strokeWidth="1.3" />
          <path d="M10 0 V14 M0 7 H20" stroke="#FFFFFF" strokeWidth="4.2" />
          <path d="M10 0 V14 M0 7 H20" stroke="#C8102E" strokeWidth="2.4" />
        </svg>
      );
    case 'US':
      return (
        <svg {...shared}>
          <rect width="20" height="14" fill="#FFFFFF" />
          <rect y="0" width="20" height="2" fill="#B22234" />
          <rect y="4" width="20" height="2" fill="#B22234" />
          <rect y="8" width="20" height="2" fill="#B22234" />
          <rect y="12" width="20" height="2" fill="#B22234" />
          <rect width="9" height="8" fill="#3C3B6E" />
          <circle cx="2.3" cy="2" r="0.6" fill="#FFFFFF" />
          <circle cx="4.6" cy="2" r="0.6" fill="#FFFFFF" />
          <circle cx="6.9" cy="2" r="0.6" fill="#FFFFFF" />
          <circle cx="3.4" cy="4" r="0.6" fill="#FFFFFF" />
          <circle cx="5.7" cy="4" r="0.6" fill="#FFFFFF" />
          <circle cx="2.3" cy="6" r="0.6" fill="#FFFFFF" />
          <circle cx="4.6" cy="6" r="0.6" fill="#FFFFFF" />
          <circle cx="6.9" cy="6" r="0.6" fill="#FFFFFF" />
        </svg>
      );
    case 'ES':
      return (
        <svg {...shared}>
          <rect width="20" height="3.5" fill="#AA151B" />
          <rect y="3.5" width="20" height="7" fill="#F1BF00" />
          <rect y="10.5" width="20" height="3.5" fill="#AA151B" />
        </svg>
      );
    case 'IT':
      return (
        <svg {...shared}>
          <rect width="6.67" height="14" fill="#009246" />
          <rect x="6.67" width="6.67" height="14" fill="#FFFFFF" />
          <rect x="13.33" width="6.67" height="14" fill="#CE2B37" />
        </svg>
      );
    case 'FR':
      return (
        <svg {...shared}>
          <rect width="6.67" height="14" fill="#0055A4" />
          <rect x="6.67" width="6.67" height="14" fill="#FFFFFF" />
          <rect x="13.33" width="6.67" height="14" fill="#EF4135" />
        </svg>
      );
    case 'NL':
      return (
        <svg {...shared}>
          <rect width="20" height="4.67" fill="#AE1C28" />
          <rect y="4.67" width="20" height="4.67" fill="#FFFFFF" />
          <rect y="9.33" width="20" height="4.67" fill="#21468B" />
        </svg>
      );
    case 'AT':
      return (
        <svg {...shared}>
          <rect width="20" height="4.67" fill="#ED2939" />
          <rect y="4.67" width="20" height="4.67" fill="#FFFFFF" />
          <rect y="9.33" width="20" height="4.67" fill="#ED2939" />
        </svg>
      );
    case 'CH':
      return (
        <svg {...shared}>
          <rect width="20" height="14" fill="#D52B1E" />
          <rect x="8.5" y="3" width="3" height="8" fill="#FFFFFF" />
          <rect x="6" y="5.5" width="8" height="3" fill="#FFFFFF" />
        </svg>
      );
    case 'LT':
      return (
        <svg {...shared}>
          <rect width="20" height="4.67" fill="#FDB913" />
          <rect y="4.67" width="20" height="4.67" fill="#006A44" />
          <rect y="9.33" width="20" height="4.67" fill="#C1272D" />
        </svg>
      );
    case 'LV':
      return (
        <svg {...shared}>
          <rect width="20" height="5.5" fill="#9E3039" />
          <rect y="5.5" width="20" height="3" fill="#FFFFFF" />
          <rect y="8.5" width="20" height="5.5" fill="#9E3039" />
        </svg>
      );
    case 'EE':
      return (
        <svg {...shared}>
          <rect width="20" height="4.67" fill="#0072CE" />
          <rect y="4.67" width="20" height="4.67" fill="#111827" />
          <rect y="9.33" width="20" height="4.67" fill="#FFFFFF" />
        </svg>
      );
    case 'RO':
      return (
        <svg {...shared}>
          <rect width="6.67" height="14" fill="#002B7F" />
          <rect x="6.67" width="6.67" height="14" fill="#FCD116" />
          <rect x="13.33" width="6.67" height="14" fill="#CE1126" />
        </svg>
      );
    case 'MD':
      return (
        <svg {...shared}>
          <rect width="6.67" height="14" fill="#0046AE" />
          <rect x="6.67" width="6.67" height="14" fill="#FFD200" />
          <rect x="13.33" width="6.67" height="14" fill="#CC092F" />
          <rect x="9" y="5.2" width="2" height="3.6" rx="0.5" fill="#7C4D25" />
        </svg>
      );
    case 'PT':
      return (
        <svg {...shared}>
          <rect width="8" height="14" fill="#006600" />
          <rect x="8" width="12" height="14" fill="#FF0000" />
          <circle cx="8" cy="7" r="2.6" fill="#FFCC00" />
          <circle cx="8" cy="7" r="1.5" fill="#FFFFFF" />
        </svg>
      );
    case 'TR':
      return (
        <svg {...shared}>
          <rect width="20" height="14" fill="#E30A17" />
          <circle cx="8.2" cy="7" r="3.4" fill="#FFFFFF" />
          <circle cx="9.2" cy="7" r="2.7" fill="#E30A17" />
          <circle cx="12.6" cy="7" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case 'IL':
      return (
        <svg {...shared}>
          <rect width="20" height="14" fill="#FFFFFF" />
          <rect y="1.5" width="20" height="2" fill="#0038B8" />
          <rect y="10.5" width="20" height="2" fill="#0038B8" />
          <polygon
            points="10,4.3 12.2,8.3 7.8,8.3"
            fill="none"
            stroke="#0038B8"
            strokeWidth="0.9"
          />
          <polygon
            points="10,9.7 12.2,5.7 7.8,5.7"
            fill="none"
            stroke="#0038B8"
            strokeWidth="0.9"
          />
        </svg>
      );
    default:
      return (
        <svg {...shared}>
          <rect width="20" height="14" fill="#E2E8F0" />
          <circle cx="10" cy="7" r="4" fill="#0EA5E9" />
        </svg>
      );
  }
}
