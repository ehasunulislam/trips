"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getDashboardStatsApi } from "@/service/booking.service";
import { IDashboardStats } from "@/interface/booking.interface";
import { Users, Car, CalendarCheck, Wallet, ShieldCheck } from "lucide-react";

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState<IDashboardStats | null>(null);
  const [role] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    try {
      return JSON.parse(localStorage.getItem("user") || "{}").role || "";
    } catch {
      return "";
    }
  });
  const [userName] = useState<string>(() => {
    if (typeof window === "undefined") return "";
    try {
      return JSON.parse(localStorage.getItem("user") || "{}").name || "";
    } catch {
      return "";
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    getDashboardStatsApi()
      .then((res) => {
        if (!ignore) setStats(res.data);
      })
      .catch((err) => {
        if (!ignore) toast.error(err.message || "Failed to load stats");
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <span className="loading loading-spinner loading-lg text-[#0174B7]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-linear-to-r from-[#041A2A] to-[#0174B7] p-6 text-white shadow-sm">
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase">
          {role} DASHBOARD
        </span>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          Welcome back, {userName}!
        </h1>
        <p className="mt-1 text-sm text-slate-200">
          Here is your real-time activity summary from the Trips platform.
        </p>
      </div>

      {/* Stats Grid by Role */}
      {role === "ADMIN" && stats && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-[#0174B7]"><Users className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">Total Users</div>
            <div className="stat-value text-2xl text-[#041A2A]">{stats.totalUsers ?? 0}</div>
            <div className="stat-desc">{stats.totalDrivers ?? 0} Registered Drivers</div>
          </div>

          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-[#0174B7]"><Car className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">Total Vehicles</div>
            <div className="stat-value text-2xl text-[#041A2A]">{stats.totalCars ?? 0}</div>
            <div className="stat-desc">Listed across platform</div>
          </div>

          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-[#0174B7]"><CalendarCheck className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">Total Bookings</div>
            <div className="stat-value text-2xl text-[#041A2A]">{stats.totalBookings ?? 0}</div>
            <div className="stat-desc">All-time rental requests</div>
          </div>

          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-emerald-500"><Wallet className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">Total Revenue</div>
            <div className="stat-value text-2xl text-emerald-600">
              BDT {stats.totalRevenue ?? 0}
            </div>
            <div className="stat-desc">Verified Stripe payments</div>
          </div>
        </div>
      )}

      {role === "DRIVER" && stats && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-[#0174B7]"><Car className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">My Listed Cars</div>
            <div className="stat-value text-2xl text-[#041A2A]">{stats.myCars ?? 0}</div>
          </div>

          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-[#0174B7]"><CalendarCheck className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">Total Ride Requests</div>
            <div className="stat-value text-2xl text-[#041A2A]">{stats.myBookings ?? 0}</div>
          </div>

          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-emerald-500"><Wallet className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">Total Earnings</div>
            <div className="stat-value text-2xl text-emerald-600">
              BDT {stats.totalEarnings ?? 0}
            </div>
          </div>
        </div>
      )}

      {role === "PASSENGER" && stats && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-[#0174B7]"><CalendarCheck className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">My Total Bookings</div>
            <div className="stat-value text-2xl text-[#041A2A]">{stats.totalBookings ?? 0}</div>
          </div>

          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-emerald-500"><ShieldCheck className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">Completed Trips</div>
            <div className="stat-value text-2xl text-[#041A2A]">{stats.completedBookings ?? 0}</div>
          </div>

          <div className="stat rounded-2xl bg-white shadow-xs">
            <div className="stat-figure text-[#0174B7]"><Wallet className="h-7 w-7" /></div>
            <div className="stat-title text-xs font-bold">Total Spent</div>
            <div className="stat-value text-2xl text-[#0174B7]">
              BDT {stats.totalSpent ?? 0}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
