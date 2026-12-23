import type { Metadata } from "next";
import { ShieldCheck, Clock, CreditCard } from "lucide-react";

export const metadata: Metadata = {
  title: "Browse Fleet | Trips Car Rental",
  description: "Explore verified cars with transparent daily rental rates.",
};

export default function CarsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F4F8FF]">
      {/* Subtle Top Assurance Banner for Fleet Pages */}
      <div className="border-b border-slate-200/70 bg-white/80 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-6 px-4 py-2.5 text-xs font-medium text-slate-600 sm:justify-between lg:px-15">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#0174B7]" />
            100% Admin-Verified Drivers &amp; Vehicles
          </span>
          <span className="flex items-center gap-1.5">
            <CreditCard className="h-4 w-4 text-[#0174B7]" />
            Secure Online Stripe Checkout (BDT)
          </span>
          <span className="hidden items-center gap-1.5 sm:flex">
            <Clock className="h-4 w-4 text-[#0174B7]" />
            Instant Date Availability Check
          </span>
        </div>
      </div>

      {/* Cars Page & Car Details Content */}
      {children}
    </div>
  );
}
