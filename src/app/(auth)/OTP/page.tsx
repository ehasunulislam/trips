"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  KeyRound,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Clock,
  RotateCcw,
} from "lucide-react";

const VerifyOtpPage = () => {
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes (300s matching Redis EX: 300)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // 5-Minute Countdown Timer for UI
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

  // Handle single digit input & auto-focus next box
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle Backspace to move focus backward
  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle full 6-digit OTP paste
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

  const handleResendReset = () => {
    setOtp(["", "", "", "", "", ""]);
    setTimeLeft(300);
    inputRefs.current[0]?.focus();
  };

  return (
    <section className="relative flex min-h-[calc(100vh-80px)] items-center justify-center bg-linear-to-br from-[#F4F8FF] via-[#E8EEFA] to-[#DCE7FA] px-3 py-12 sm:px-6 lg:px-15">
      {/* Decorative Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-10 h-72 w-72 rounded-full bg-[#0174B7]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-10 h-80 w-80 rounded-full bg-[#38BDF8]/15 blur-3xl"
      />

      {/* Main Split Card Container */}
      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/80 bg-white shadow-[0_24px_60px_rgba(4,26,42,0.12)] lg:grid-cols-12">
        {/* Left Side: Dark Navy/Blue Gradient Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#041A2A] via-[#062842] to-[#0174B7] p-10 text-white lg:col-span-5 lg:flex">
          {/* Subtle Dotted Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "radial-gradient(#38BDF8 1.2px, transparent 1.2px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* Top Brand Logo & Copy */}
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
              We protect your account with fast one-time password verification
              before activating your booking or driver dashboard.
            </p>
          </div>

          {/* Center Car Visual */}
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

          {/* Bottom Trust Feature Pills */}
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

        {/* Right Side: OTP Input Form */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <div className="mx-auto w-full max-w-md">
            {/* Top Icon Badge */}
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0174B7]/10 text-[#0174B7]">
              <KeyRound className="h-6 w-6" />
            </div>

            {/* Pill Badge & Heading */}
            <span className="mt-5 inline-block rounded-full bg-[#0174B7]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#0174B7] uppercase">
              EMAIL VERIFICATION
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#041A2A] sm:text-3xl">
              Verify your email
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              We&apos;ve sent a 6-digit verification code to your email address.
              Please enter it below to complete your registration.
            </p>

            {/* Live Countdown Badge */}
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

            {/* Form (UI Only) */}
            <form onSubmit={(e) => e.preventDefault()} className="mt-7 space-y-6">
              {/* 6 Individual Digit Input Boxes */}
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

              {/* Verify Button */}
              <button
                type="submit"
                className="btn w-full rounded-xl border-none bg-[#0174B7] text-base font-semibold text-white shadow-lg shadow-[#0174B7]/25 transition hover:bg-[#015d94]"
              >
                Verify &amp; Create Account
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Resend Code & Back Link */}
            <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-5 text-sm sm:flex-row">
              <Link
                href="/Register"
                className="inline-flex items-center gap-1.5 font-semibold text-slate-600 transition hover:text-[#0174B7]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Register
              </Link>

              <button
                type="button"
                onClick={handleResendReset}
                className="inline-flex cursor-pointer items-center gap-1.5 font-bold text-[#0174B7] transition hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Resend OTP
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VerifyOtpPage;
