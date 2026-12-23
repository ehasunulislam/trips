"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Mail, ArrowRight, ArrowLeft, ShieldCheck, KeyRound } from "lucide-react";
import { forgotPasswordValidation } from "@/validation/auth.validation";
import { forgotPasswordApi } from "@/service/auth.service";

const ForgotPasswordPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsed = forgotPasswordValidation.safeParse({ email });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }

    const loadingToast = toast.loading("Sending password reset OTP...");

    try {
      setIsLoading(true);
      const res = await forgotPasswordApi({ email: parsed.data.email });

      toast.success(res.message || "OTP sent to your email!", {
        id: loadingToast,
      });

      // একই OTP পেজে পাঠানো হচ্ছে type=forgot প্যারামিটারসহ
      router.push(
        `/OTP?email=${encodeURIComponent(parsed.data.email)}&type=forgot`
      );
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Failed to send OTP!";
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
        {/* Left Panel (Matches Login Design) */}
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
              Recover Your <span className="text-[#38BDF8]">TRIPS</span> Access
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Forgot your password? No worries. Verify your email with a quick
              one-time code and get back on the road safely.
            </p>
          </div>

          <div className="relative z-10 my-6 flex items-center justify-center">
            <div className="relative h-44 w-full">
              <Image
                src="/cars/car-3.png"
                alt="Trips Car"
                fill
                className="object-contain drop-shadow-[0_18px_15px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>

          <div className="relative z-10 space-y-3 border-t border-white/15 pt-6 text-xs text-slate-200">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>Verified Drivers &amp; Secure Stripe Payments</span>
            </div>
            <div className="flex items-center gap-2.5">
              <KeyRound className="h-4 w-4 shrink-0 text-[#38BDF8]" />
              <span>Instant 6-Digit OTP Password Recovery</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <div className="mx-auto w-full max-w-md">
            <span className="inline-block rounded-full bg-[#0174B7]/10 px-3 py-1 text-xs font-bold tracking-wide text-[#0174B7] uppercase">
              ACCOUNT RECOVERY
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#041A2A] sm:text-3xl">
              Forgot your password?
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Enter your registered email address below and we&apos;ll send you a
              6-digit OTP to reset your password.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#041A2A]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="input input-bordered h-12 w-full rounded-xl border-slate-300 bg-white pl-10 text-sm text-[#041A2A] transition focus:border-[#0174B7] focus:ring-2 focus:ring-[#0174B7]/20 focus:outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="btn h-12 w-full rounded-xl border-none bg-[#0174B7] text-base font-semibold text-white shadow-lg shadow-[#0174B7]/25 transition hover:bg-[#015d94] disabled:bg-[#0174B7]/60"
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    Send Reset OTP
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 border-t border-slate-100 pt-5 text-center text-sm">
              <Link
                href="/Login"
                className="inline-flex items-center gap-1.5 font-semibold text-[#0174B7] hover:underline"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForgotPasswordPage;
