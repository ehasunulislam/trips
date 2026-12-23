"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";

import {
  LayoutDashboard,
  Users,
  Car,
  CalendarCheck,
  UserCheck,
  Menu,
} from "lucide-react";
import PrivateRoute from "@/components/authGurd/PrivateRoute";

const subscribeToUser = (callback: () => void) => {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
};

const getRoleSnapshot = (): "ADMIN" | "DRIVER" | "PASSENGER" | null => {
  const userStr = localStorage.getItem("user");
  if (!userStr) return null;

  try {
    const role = JSON.parse(userStr).role;
    return role === "ADMIN" || role === "DRIVER" || role === "PASSENGER"
      ? role
      : null;
  } catch {
    return null;
  }
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const role = useSyncExternalStore(subscribeToUser, getRoleSnapshot, () => null);

  const linkClass = (path: string) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
      pathname === path
        ? "bg-[#0174B7] text-white shadow-md shadow-[#0174B7]/20"
        : "text-slate-600 hover:bg-slate-100 hover:text-[#041A2A]"
    }`;

  return (
    <PrivateRoute>
      <div className="drawer lg:drawer-open min-h-[calc(100vh-80px)] bg-[#F4F8FF]">
        <input id="dashboard-drawer" type="checkbox" className="drawer-toggle" />

        {/* Main Content */}
        <div className="drawer-content flex flex-col p-4 sm:p-6 lg:p-8">
          <div className="mb-4 flex items-center justify-between lg:hidden">
            <label
              htmlFor="dashboard-drawer"
              className="btn btn-sm bg-[#0174B7] text-white border-none"
            >
              <Menu className="h-4 w-4" /> Dashboard Menu
            </label>
          </div>
          {children}
        </div>

        {/* Sidebar */}
        <div className="drawer-side z-40">
          <label htmlFor="dashboard-drawer" className="drawer-overlay"></label>
          <aside className="min-h-full w-64 border-r border-slate-200 bg-white p-4">
            <div className="mb-6 px-3 pt-2">
              <p className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                {role} PANEL
              </p>
            </div>

            <ul className="space-y-1.5">
              <li>
                <Link href="/dashboard" className={linkClass("/dashboard")}>
                  <LayoutDashboard className="h-4 w-4" /> Overview
                </Link>
              </li>

              {/* ADMIN MENU */}
              {role === "ADMIN" && (
                <>
                  <li>
                    <Link
                      href="/dashboard/manage-users"
                      className={linkClass("/dashboard/manage-users")}
                    >
                      <Users className="h-4 w-4" /> Manage Users
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dashboard/all-bookings"
                      className={linkClass("/dashboard/all-bookings")}
                    >
                      <CalendarCheck className="h-4 w-4" /> All Bookings & Payments
                    </Link>
                  </li>
                </>
              )}

              {/* DRIVER MENU */}
              {role === "DRIVER" && (
                <>
                  <li>
                    <Link
                      href="/dashboard/driver-profile"
                      className={linkClass("/dashboard/driver-profile")}
                    >
                      <UserCheck className="h-4 w-4" /> Driver Verification
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dashboard/my-cars"
                      className={linkClass("/dashboard/my-cars")}
                    >
                      <Car className="h-4 w-4" /> My Cars
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dashboard/ride-requests"
                      className={linkClass("/dashboard/ride-requests")}
                    >
                      <CalendarCheck className="h-4 w-4" /> Ride Requests
                    </Link>
                  </li>
                </>
              )}

              {/* PASSENGER MENU */}
              {role === "PASSENGER" && (
                <li>
                  <Link
                    href="/dashboard/my-bookings"
                    className={linkClass("/dashboard/my-bookings")}
                  >
                    <CalendarCheck className="h-4 w-4" /> My Bookings
                  </Link>
                </li>
              )}
            </ul>
          </aside>
        </div>
      </div>
    </PrivateRoute>
  );
}
