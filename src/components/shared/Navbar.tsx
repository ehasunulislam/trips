"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { User, LogOut, LayoutDashboard, ChevronDown } from "lucide-react";
import { logoutUserApi } from "@/service/auth.service";

interface IStoredUser {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "DRIVER" | "PASSENGER";
}

const USER_STORAGE_EVENT = "user-storage";

const subscribeToUser = (onStoreChange: () => void) => {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(USER_STORAGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(USER_STORAGE_EVENT, onStoreChange);
  };
};

const getUserSnapshot = () => localStorage.getItem("user");
const getServerUserSnapshot = () => null;

const Navbar = () => {
  const router = useRouter();
  const userSnapshot = useSyncExternalStore(
    subscribeToUser,
    getUserSnapshot,
    getServerUserSnapshot,
  );
  let user: IStoredUser | null = null;
  if (userSnapshot) {
    try {
      user = JSON.parse(userSnapshot);
    } catch {
      user = null;
    }
  }

  const handleLogout = async () => {
    const loadingToast = toast.loading("Logging out...");
    try {
      await logoutUserApi();
    } catch {

    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      window.dispatchEvent(new Event(USER_STORAGE_EVENT));
      toast.success("Logged out successfully!", { id: loadingToast });
      router.push("/Login");
      router.refresh();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0174B7] text-white shadow-md">
      <div className="navbar mx-auto px-3 sm:px-6 lg:px-15">
        {/* Left: Mobile Menu & Logo */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-sm px-1 text-white lg:hidden"
              aria-label="Open Menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-[#0174B7] text-white rounded-box z-50 mt-3 w-52 p-2 shadow-lg border border-white/15"
            >
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/cars">Cars</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Logo from public/logo.webp */}
          <Link href="/" className="ml-1 flex items-center gap-2 lg:ml-0">
            <Image
              src="/logo.webp"
              alt="Trips Logo"
              width={190}
              height={42}
              priority
              className="h-10 w-auto object-contain sm:h-12 lg:h-15"
            />
          </Link>
        </div>

        {/* Center: Desktop Nav Items */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2 px-1 text-base font-medium">
            <li>
              <Link
                href="/"
                className="rounded-lg hover:bg-white/15 active:bg-white/20"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/cars"
                className="rounded-lg hover:bg-white/15 active:bg-white/20"
              >
                Cars
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="rounded-lg hover:bg-white/15 active:bg-white/20"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="rounded-lg hover:bg-white/15 active:bg-white/20"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Right: Conditional Profile + Logout OR Login + Register */}
        <div className="navbar-end gap-2 sm:gap-3">
          {user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              {/* User Profile Dropdown */}
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/10 px-2.5 py-1.5 transition hover:bg-white/20"
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0174B7] shadow-xs">
                    <User className="h-4 w-4" />
                  </div>
                  <span className="hidden max-w-27.5 truncate text-sm font-semibold sm:inline">
                    {user.name}
                  </span>
                  <ChevronDown className="h-4 w-4 opacity-80" />
                </div>

                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-white text-[#041A2A] rounded-2xl z-50 mt-3 w-56 p-2.5 shadow-xl border border-slate-100"
                >
                  <li className="pointer-events-none px-3 py-2 border-b border-slate-100 mb-1">
                    <span className="font-bold text-[#041A2A]">{user.name}</span>
                    <span className="text-xs text-slate-500">{user.email}</span>
                    <span className="mt-1 inline-block w-max rounded-full bg-[#0174B7]/10 px-2 py-0.5 text-[10px] font-bold text-[#0174B7]">
                      {user.role}
                    </span>
                  </li>
                  <li>
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 rounded-lg py-2 font-medium hover:bg-slate-100"
                    >
                      <LayoutDashboard className="h-4 w-4 text-[#0174B7]" />
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/profile"
                      className="flex items-center gap-2 rounded-lg py-2 font-medium hover:bg-slate-100"
                    >
                      <User className="h-4 w-4 text-[#0174B7]" />
                      My Profile
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Direct Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-xs sm:btn-sm lg:btn-md border-none bg-white text-[#0174B7] shadow-xs transition hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <>
              <Link
                href="/Login"
                className="btn btn-xs sm:btn-sm lg:btn-md btn-outline border-white text-white hover:border-white hover:bg-white hover:text-[#0174B7]"
              >
                Login
              </Link>
              <Link
                href="/Register"
                className="btn btn-xs sm:btn-sm lg:btn-md border-none bg-white text-[#0174B7] hover:bg-gray-100"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
