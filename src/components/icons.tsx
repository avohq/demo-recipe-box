const base = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const BookmarkIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg {...base} fill={filled ? "currentColor" : "none"} aria-hidden="true">
    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
  </svg>
);

export const ClockIcon = () => (
  <svg {...base} width={14} height={14} aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const StarIcon = () => (
  <svg {...base} width={14} height={14} fill="currentColor" stroke="none" aria-hidden="true">
    <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
  </svg>
);

export const SearchIcon = () => (
  <svg {...base} aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);

export const LogoMark = () => (
  <svg width={26} height={26} viewBox="0 0 26 26" aria-hidden="true">
    <rect width="26" height="26" rx="7" fill="#1F2937" />
    <path d="M7 13h12a6 6 0 0 1-12 0z" fill="#FBBF24" />
    <path d="M10 10c0-1.2 1-1.6 1-2.8M14 10c0-1.2 1-1.6 1-2.8" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);
