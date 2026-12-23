import React from "react";

export interface IFeatureCard {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const features: IFeatureCard[] = [
  {
    id: 1,
    title: "No Hidden Fees",
    description:
      "We believe in transparency. That's why our prices are clear and up-front, with no hidden fees or surprises at the checkout.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <path d="M14.5 9.5c0-1.1-1.1-2-2.5-2s-2.5.9-2.5 2 1.1 2 2.5 2 2.5.9 2.5 2-1.1 2-2.5 2-2.5-.9-2.5-2" strokeLinecap="round" />
        <path d="M12 6.5v11" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 2,
    title: "100% Guaranteed",
    description:
      "Our comprehensive insurance options give you peace of mind, whether it's unexpected weather or a minor bump.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path
          d="M12 3l2.2 1.8 2.8-.2.9 2.6 2.4 1.4-.7 2.7.7 2.7-2.4 1.4-.9 2.6-2.8-.2L12 21l-2.2-1.8-2.8.2-.9-2.6-2.4-1.4.7-2.7-.7-2.7 2.4-1.4.9-2.6 2.8.2L12 3z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9.5 12l1.8 1.8 3.5-3.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Unwavering Service",
    description:
      "We're passionate about creating a seamless and enjoyable experience for every driver and passenger.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path
          d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 4,
    title: "Convenience is Ours",
    description:
      "Skip the lines and paperwork! Our user-friendly website lets you book your car in minutes.",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="6" y="3" width="12" height="18" rx="2.5" />
        <path d="M10 6h4M12 17.5h.01" strokeLinecap="round" />
      </svg>
    ),
  },
];
