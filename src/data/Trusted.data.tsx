import React from "react";

export interface IPartner {
  name: string;
  icon: React.ReactNode;
}

export const partners: IPartner[] = [
  {
    name: "TOYOTA",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="12" rx="10" ry="6.5" />
        <ellipse cx="12" cy="12" rx="3.2" ry="6.5" />
        <ellipse cx="12" cy="9.2" rx="6.5" ry="2.6" />
      </svg>
    ),
  },
  {
    name: "HONDA",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="4" width="18" height="16" rx="4" />
        <path d="M8 8v8M16 8v8M8 12.5h8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "NISSAN",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M2 12h20" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "HYUNDAI",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="12" rx="10" ry="6" />
        <path d="M8 15l2.5-6M13.5 15L16 9M9.2 12.2l5.6-.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "MITSUBISHI",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="12,3 15,8.5 12,14 9,8.5" />
        <polygon points="12,14 18,14 21,19.5 15,19.5" />
        <polygon points="12,14 6,14 3,19.5 9,19.5" />
      </svg>
    ),
  },
  {
    name: "MERCEDES",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v9M12 12l7.5 4.5M12 12l-7.5 4.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "BMW",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5.5" />
        <path d="M12 6.5v11M6.5 12h11" />
      </svg>
    ),
  },
  {
    name: "STRIPE PAY",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M3 10h18M7 15h4" strokeLinecap="round" />
      </svg>
    ),
  },
];
