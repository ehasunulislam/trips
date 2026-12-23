"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  LayoutDashboard,
  UserCheck,
  KeyRound,
} from "lucide-react";

const RegisterPage = () => {
  const [step, setStep] = useState<"register" | "otp">("register");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Form states for UI preview
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"PASSENGER" | "DRIVER">("PASSENGER");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // 6-digit OTP boxes state
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pastedData) return;

    const newOtp = [...otp];
    pastedData.split("").forEach((char, idx) => {
      newOtp[idx] = char;
    });
    setOtp(newOtp);

    const nextFocusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextFocusIndex]?.focus();
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("otp");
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
        {/* Left Side: Dark Navy/Blue Gradient Brand Panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-linear-to-br from-[#041A2A] via-[#062842] to-[#0174B7] p-10 text-white lg:col-span-5 lg:flex">
          {/* Subtle Dotted Pattern */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage: "radial-gradient(#38BDF8 1.2px, transparent 1.2px)",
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
              Start Your Journey with <span className="text-[#38BDF8]">TRIPS</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Create an account to book reliable cars across major cities or list
              your vehicle as a verified driver.
            </p>
          </div>

          {/* Center Car Visual */}
          <div className="relative z-10 my-6 flex items-center justify-center">
            <div className="relative h-44 w-full">
              <Image
                src="/cars/car-2.png"
                alt="Rental Vehicle Showcase"
                fill
                className="object-contain drop-shadow-[0_18px_15px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>

          {/* Bottom Trust Feature Badges */}
          <div className="relative z-10 space-y-3 border-t border-white/15 pt-6 text-xs text-slate-200">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>5-Minute Fast Email OTP Verification</span>
            </div>
            <div className="flex items-center gap-2.5">
              <LayoutDashboard className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>Role-Based Dashboard for Passengers &amp; Drivers</span>
            </div>
          </div>
        </div>

        {/* Right Side: Two-Step Registration & OTP Form Area */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <div className="mx-auto w-full max-w-md">
            {step === "register" ? (
              <>
                {/* Step 1 Header */}
                <div>
                  <span className="inline-block rounded-full bg-[#0174B7]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#0174B7] uppercase">
                    CREATE ACCOUNT
                  </span>
                  <h1 className="mt-3 text-2xl font-extrabold text-[#041A2A] sm:text-3xl">
                    Create your account
                  </h1>
                  <p className="mt-1.5 text-sm text-slate-500">
                    Fill in your details below to get started
                  </p>
                </div>

                {/* Step 1 Form */}
                <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
                  {/* 1. Full Name */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-[#0A0F1C]">
                      Full Name
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <User className="h-5 w-5" />
                      </span>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="input input-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pl-11 text-sm text-[#0A0F1C] placeholder-slate-400 transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* 2. Email Address */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-[#0A0F1C]">
                      Email Address
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <Mail className="h-5 w-5" />
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="input input-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pl-11 text-sm text-[#0A0F1C] placeholder-slate-400 transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* 3. Register As / Role */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-[#0A0F1C]">
                      Register As
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3.5 text-slate-400">
                        <UserCheck className="h-5 w-5" />
                      </span>
                      <select
                        value={role}
                        onChange={(e) => setRole(e.target.value as "PASSENGER" | "DRIVER")}
                        className="select select-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pl-11 text-sm font-medium text-[#0A0F1C] transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                      >
                        <option value="PASSENGER">Passenger (Rent a Car)</option>
                        <option value="DRIVER">Driver (List My Car)</option>
                      </select>
                    </div>
                  </div>

                  {/* 4. Password */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-[#0A0F1C]">
                      Password
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <Lock className="h-5 w-5" />
                      </span>
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Create a strong password"
                        className="input input-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pr-11 pl-11 text-sm text-[#0A0F1C] placeholder-slate-400 transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition hover:text-[#0174B7]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* 5. Confirm Password */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-[#0A0F1C]">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                        <Lock className="h-5 w-5" />
                      </span>
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter your password"
                        className="input input-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pr-11 pl-11 text-sm text-[#0A0F1C] placeholder-slate-400 transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        aria-label={
                          showConfirmPassword ? "Hide confirm password" : "Show confirm password"
                        }
                        className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition hover:text-[#0174B7]"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-5 w-5" />
                        ) : (
                          <Eye className="h-5 w-5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button -> Switches to Step 2 */}
                  <button
                    type="submit"
                    className="btn mt-2 w-full rounded-xl border-none bg-[#0174B7] text-base font-semibold text-white shadow-lg shadow-[#0174B7]/25 transition hover:bg-[#015d94]"
                  >
                    Send Verification OTP
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>

                {/* Divider */}
                <div className="divider my-5 text-xs font-medium text-slate-400">
                  OR CONTINUE WITH
                </div>

                {/* Google OAuth Button */}
                <button
                  type="button"
                  className="btn btn-outline w-full rounded-xl border-slate-300 bg-white text-sm font-semibold text-[#0A0F1C] transition hover:border-[#0174B7] hover:bg-slate-50 hover:text-[#0174B7]"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                    />
                  </svg>
                  Continue with Google
                </button>

                {/* Bottom Login Link */}
                <p className="mt-6 text-center text-sm text-slate-600">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-bold text-[#0174B7] hover:underline"
                  >
                    Sign in
                  </Link>
                </p>
              </>
            ) : (
              /* Step 2: 6-Digit Email OTP Verification UI */
              <div className="py-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0174B7]/10 text-[#0174B7]">
                  <KeyRound className="h-6 w-6" />
                </div>

                <span className="mt-5 inline-block rounded-full bg-[#0174B7]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#0174B7] uppercase">
                  EMAIL VERIFICATION
                </span>
                <h1 className="mt-3 text-2xl font-extrabold text-[#041A2A] sm:text-3xl">
                  Verify your email
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  We sent a verification code to{" "}
                  <span className="font-semibold text-[#041A2A]">
                    {email || "you@example.com"}
                  </span>
                  . Enter the 6-digit OTP sent to your inbox (expires in{" "}
                  <span className="font-bold text-[#0174B7]">05:00</span>).
                </p>

                <form onSubmit={(e) => e.preventDefault()} className="mt-8 space-y-6">
                  {/* 6 Individual Digit Boxes */}
                  <div>
                    <label className="mb-2.5 block text-xs font-bold tracking-wider text-slate-500 uppercase">
                      6-Digit Verification Code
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

                  {/* Verify & Create Account Button */}
                  <button
                    type="submit"
                    className="btn w-full rounded-xl border-none bg-[#0174B7] text-base font-semibold text-white shadow-lg shadow-[#0174B7]/25 transition hover:bg-[#015d94]"
                  >
                    Verify &amp; Create Account
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {/* Back to Registration Details Button */}
                  <button
                    type="button"
                    onClick={() => setStep("register")}
                    className="btn btn-ghost w-full rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-[#041A2A]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Registration Details
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
