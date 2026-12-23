"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
  LayoutDashboard,
  UserCheck,
} from "lucide-react";
import { registerSchema, TRegisterFormValues } from "@/validation/auth.validation";
import { registerUserApi } from "@/service/auth.service";

const RegisterPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TRegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "PASSENGER",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: TRegisterFormValues) => {
    try {
      setIsLoading(true);
      const res = await registerUserApi(values);

      toast.success(res.message || "OTP sent to your email!");

      router.push(`/OTP?email=${encodeURIComponent(values.email.trim().toLowerCase())}`);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Something went wrong!";
      toast.error(message);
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
              backgroundImage: "radial-gradient(#38BDF8 1.2px, transparent 1.2px)",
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
              Start Your Journey with <span className="text-[#38BDF8]">TRIPS</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Create an account to book reliable cars across major cities or list
              your vehicle as a verified driver.
            </p>
          </div>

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

        {/* Right Form Panel */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
          <div className="mx-auto w-full max-w-md">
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

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              {/* Full Name */}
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
                    {...register("name")}
                    placeholder="John Doe"
                    className="input input-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pl-11 text-sm text-[#0A0F1C] placeholder-slate-400 transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                  />
                </div>
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-red-500">{errors.name.message}</p>
                )}
              </div>

              {/* Email Address */}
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
                    {...register("email")}
                    placeholder="you@example.com"
                    className="input input-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pl-11 text-sm text-[#0A0F1C] placeholder-slate-400 transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* Role Select */}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-[#0A0F1C]">
                  Register As
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3.5 text-slate-400">
                    <UserCheck className="h-5 w-5" />
                  </span>
                  <select
                    {...register("role")}
                    className="select select-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pl-11 text-sm font-medium text-[#0A0F1C] transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                  >
                    <option value="PASSENGER">Passenger (Rent a Car)</option>
                    <option value="DRIVER">Driver (List My Car)</option>
                  </select>
                </div>
                {errors.role && (
                  <p className="mt-1 text-xs font-medium text-red-500">{errors.role.message}</p>
                )}
              </div>

              {/* Password */}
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
                    {...register("password")}
                    placeholder="Minimum 8 characters"
                    className="input input-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pr-11 pl-11 text-sm text-[#0A0F1C] placeholder-slate-400 transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition hover:text-[#0174B7]"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs font-medium text-red-500">{errors.password.message}</p>
                )}
              </div>

              {/* Confirm Password */}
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
                    {...register("confirmPassword")}
                    placeholder="Re-enter your password"
                    className="input input-bordered w-full rounded-xl border-slate-300 bg-slate-50/60 pr-11 pl-11 text-sm text-[#0A0F1C] placeholder-slate-400 transition focus:border-[#0174B7] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 transition hover:text-[#0174B7]"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs font-medium text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn mt-2 w-full rounded-xl border-none bg-[#0174B7] text-base font-semibold text-white shadow-lg shadow-[#0174B7]/25 transition hover:bg-[#015d94] disabled:bg-[#0174B7]/60"
              >
                {isLoading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <>
                    Send Verification OTP
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>

            <div className="divider my-5 text-xs font-medium text-slate-400">
              OR CONTINUE WITH
            </div>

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

            <p className="mt-6 text-center text-sm text-slate-600">
              Already have an account?{" "}
              <Link href="/Login" className="font-bold text-[#0174B7] hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
