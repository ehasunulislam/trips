"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getAuthStatus() {
  return localStorage.getItem("accessToken") ? "authenticated" : "guest";
}

function getServerAuthStatus() {
  return "checking";
}

export default function GuestRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const authStatus = useSyncExternalStore(
    subscribeToStorage,
    getAuthStatus,
    getServerAuthStatus,
  );

  useEffect(() => {
    if (authStatus === "authenticated") {
      router.replace("/");
    }
  }, [authStatus, router]);

  if (authStatus === "checking" || authStatus === "authenticated") {
    return (
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-[#F4F8FF]">
        <span className="loading loading-spinner loading-lg text-[#0174B7]" />
      </div>
    );
  }

  return <>{children}</>;
}
