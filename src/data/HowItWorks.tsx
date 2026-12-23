import React from "react";

export interface IStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const steps: IStep[] = [
  {
    id: 1,
    title: "Choose Location",
    description: "Choose your location and find your best car.",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    id: 2,
    title: "Pick-up Date",
    description: "Select your pick up date and time to book your car.",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.75 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM7.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM8.25 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM9.75 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM10.5 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM12 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM12.75 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM14.25 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 17.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 15.75a.75.75 0 100-1.5.75.75 0 000 1.5zM15 12.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0zM16.5 13.5a.75.75 0 100-1.5.75.75 0 000 1.5z" />
        <path
          fillRule="evenodd"
          d="M6.75 2.25A.75.75 0 017.5 3v1.5h9V3A.75.75 0 0118 3v1.5h.75a3 3 0 013 3v11.25a3 3 0 01-3 3H5.25a3 3 0 01-3-3V7.5a3 3 0 013-3H6V3a.75.75 0 01.75-.75zm13.5 9a1.5 1.5 0 00-1.5-1.5H5.25a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h13.5a1.5 1.5 0 001.5-1.5v-7.5z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    id: 3,
    title: "Book your car",
    description: "Book your car and we will deliver it to you.",
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.5 7.5A2.5 2.5 0 017.9 5.7h8.2a2.5 2.5 0 012.4 1.8l1.2 4.1c.8.4 1.3 1.2 1.3 2.1V17a1.5 1.5 0 01-1.5 1.5h-1a1.5 1.5 0 01-1.5-1.5v-.5H7v.5A1.5 1.5 0 015.5 18.5h-1A1.5 1.5 0 013 17v-3.3c0-.9.5-1.7 1.3-2.1l1.2-4.1zM7.6 7.7l-.8 2.8h10.4l-.8-2.8a.5.5 0 00-.5-.3H8.1a.5.5 0 00-.5.3zM6.5 14a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5zm11 0a1.25 1.25 0 100-2.5 1.25 1.25 0 000 2.5z" />
      </svg>
    ),
  },
];
