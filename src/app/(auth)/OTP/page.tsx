"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import {
  KeyRound,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { verifyEmailOtpApi, verifyForgotOtpApi } from "@/service/auth.service";

const VerifyOtpContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const type = searchParams.get("type") || "register"; // "register" অথবা "forgot"
  const isForgotFlow = type === "forgot";

  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(300);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!email) {
      toast.error("Email not found. Please try again.");
      router.push(isForgotFlow ? "/ForgotPassword" : "/Register");
    }
  }, [email, isForgotFlow, router]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pastedData) return;

    const newOtp = [...otp];
    pastedData.split("").forEach((char, idx) => {
      newOtp[idx] = char;
    });
    setOtp(newOtp);

    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      toast.error("Please enter the complete 6-digit OTP code.");
      return;
    }

    const loadingToast = toast.loading("Verifying your OTP...");

    try {
      setIsLoading(true);

      if (isForgotFlow) {
        // Forgot Password OTP ফ্লো
        const res = await verifyForgotOtpApi({ email, otp: otpCode });
        toast.success(res.message || "OTP verified! Set your new password.", {
          id: loadingToast,
        });
        router.push(`/ResetPassword?email=${encodeURIComponent(email)}`);
      } else {
        // Registration OTP ফ্লো
        const res = await verifyEmailOtpApi({ email, otp: otpCode });

        if (res.data?.accessToken) {
          localStorage.setItem("accessToken", res.data.accessToken);
          localStorage.setItem("user", JSON.stringify(res.data.user));
        }

        toast.success(res.message || "Email verified & account created!", {
          id: loadingToast,
        });

        router.push("/");
        router.refresh();
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Invalid or expired OTP!";

      toast.error(message, { id: loadingToast });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative flex min-h-[calc(100vh-80px)] items-center justify-center bg-linear-to-br from-[#F4F8FF] via-[#E8EEFA] to-[#DCE7FA] px-3 py-12 sm:px-6 lg:px-15">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-10 h-72 w-72 rounded-full bg-[#0174B7]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-10 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />

      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[0_24px_60px_rgba(4,26,42,0.12)] lg:grid-cols-12">
        {/* Left Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#041A2A] via-[#062842] to-[#0174B7] p-10 text-white lg:col-span-5 lg:flex">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "radial-gradient(#38BDF8 1.2px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          />

          <div className="relative z-10">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.webp"
                alt="Trips Logo"
                width={150}
                height={44}
                className="h-11 w-auto object-contain"
              />
            </Link>

            <h2 className="mt-10 text-3xl font-extrabold leading-snug tracking-tight">
              Secure Account <span className="text-[#38BDF8]">Verification</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {isForgotFlow
                ? "Verify the 6-digit security code sent to your inbox to proceed with resetting your password."
                : "We protect your account with fast one-time password verification before activating your dashboard."}
            </p>
          </div>

          <div className="relative z-10 my-6 flex items-center justify-center">
            <div className="relative h-44 w-full">
              <Image
                src="/cars/car-3.png"
                alt="Verified Car Rental"
                fill
                className="object-contain drop-shadow-[0_18px_15px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>

          <div className="relative z-10 space-y-3 border-t border-white/15 pt-6 text-xs text-slate-200">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>Encrypted 6-Digit Email Security Code</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>Valid for 5 Minutes to Prevent Unauthorized Access</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <div className="mx-auto w-full max-w-md">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0174B7]/10 text-[#0174B7]">
              <KeyRound className="h-6 w-6" />
            </div>

            <span className="mt-5 inline-block rounded-full bg-[#0174B7]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#0174B7] uppercase">
              {isForgotFlow ? "PASSWORD RESET OTP" : "EMAIL VERIFICATION"}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#041A2A] sm:text-3xl">
              {isForgotFlow ? "Enter reset OTP" : "Verify your email"}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              We&apos;ve sent a 6-digit verification code to{" "}
              <span className="font-semibold text-[#041A2A]">{email}</span>.
              Please enter it below to continue.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
              <Clock className="h-3.5 w-3.5 text-[#0174B7]" />
              <span>Code expires in:</span>
              <span
                className={`font-bold ${
                  timeLeft <= 30 ? "text-red-500" : "text-[#0174B7]"
                }`}
              >
                {formatTime(timeLeft)}
              </span>
            </div>

            <form onSubmit={handleVerifySubmit} className="mt-7 space-y-6">
              <div>
                <label className="mb-2.5 block text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Enter 6-Digit OTP
                </label>
                <div className="grid grid-cols-6 gap-2 sm:gap-3">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        inputRefs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onPaste={handleOtpPaste}
                      className="input input-bordered h-12 w-full rounded-xl border-slate-300 bg-slate-50/70 px-0 text-center text-lg font-extrabold text-[#041A2A] transition focus:border-[#0174B7] focus:bg-white focus:ring-2 focus:ring-[#0174B7]/20 focus:outline-none sm:h-14 sm:text-xl"
                    />
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || timeLeft <= 0}
                className="btn h-12 w-full rounded-xl border-none bg-[#0174B7] text-base font-semibold text-white shadow-lg shadow-[#0174B7]/25 transition hover:bg-[#015d94] disabled:bg-[#0174B7]/60"
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    {isForgotFlow
                      ? "Verify & Reset Password"
                      : "Verify & Create Account"}
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-sm">
              <Link
                href={isForgotFlow ? "/ForgotPassword" : "/Register"}
                className="inline-flex items-center gap-1.5 font-semibold text-slate-600 transition hover:text-[#0174B7]"
              >
                <ArrowLeft className="h-4 w-4" />
                {isForgotFlow ? "Back to Forgot Password" : "Back to Register"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const VerifyOtpPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <span className="loading loading-spinner loading-lg text-[#0174B7]" />
        </div>
      }
    >
      <VerifyOtpContent />
    </Suspense>
  );
};

export default VerifyOtpPage;
