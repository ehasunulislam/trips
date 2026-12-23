"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

type UserRole = "ADMIN" | "DRIVER" | "PASSENGER";

interface PrivateRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export default function PrivateRoute({ children, allowedRoles }: PrivateRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const userStr = localStorage.getItem("user");

    if (!token || !userStr) {
      router.replace(`/Login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    try {
      const user = JSON.parse(userStr);
      if (allowedRoles && !allowedRoles.includes(user.role)) {
        router.replace("/dashboard");
        return;
      }
      setTimeout(() => setAuthorized(true), 0);
    } catch {
      router.replace("/Login");
    }
  }, [router, pathname, allowedRoles]);

  if (!authorized) {
    return (
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F4F8FF]">
        <span className="loading loading-spinner loading-lg text-[#0174B7]" />
      </div>
    );
  }

  return <>{children}</>;
}
