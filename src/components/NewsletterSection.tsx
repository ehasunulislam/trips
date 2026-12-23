"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NewsletterSection = () => {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      {/* Same left-right alignment as Navbar & Footer: px-3 sm:px-6 lg:px-15 */}
      <div className="mx-auto px-3 sm:px-6 lg:px-15">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Heading, Pill Input & Privacy Checkbox */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-[#0A0F1C] sm:text-4xl lg:text-[42px]">
              Be the first to know about our hottest deals and discounts
            </h2>

            {/* Pill-Shaped Email Form (Matches Screenshot) */}
            <form
              onSubmit={handleSubscribe}
              className="mt-8 flex w-full max-w-md items-center overflow-hidden rounded-full border border-slate-300 bg-white shadow-xs transition-within:border-[#0174B7] focus-within:border-[#0174B7] focus-within:ring-2 focus-within:ring-[#0174B7]/20"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email Id"
                className="w-full bg-transparent py-3.5 pl-6 pr-3 text-sm text-[#0A0F1C] placeholder-slate-400 outline-none sm:text-base"
              />
              <button
                type="submit"
                className="shrink-0 cursor-pointer rounded-r-full bg-[#0174B7] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#015d94] sm:px-8 sm:text-base"
              >
                Subscribe
              </button>
            </form>

            {/* Privacy Checkbox Note */}
            <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-xs text-slate-600 sm:text-sm">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="checkbox checkbox-xs rounded-xs border-slate-400 checked:border-[#0174B7] checked:bg-[#0174B7] checked:text-white"
              />
              <span>
                Your email is safe with us, we don&apos;t spam.{" "}
                <Link
                  href="/privacy"
                  className="font-medium text-[#0A0F1C] underline-offset-4 hover:text-[#0174B7] hover:underline"
                >
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Subtle Confirmation Message on Submit */}
            {submitted && (
              <p className="mt-3 text-xs font-semibold text-[#0174B7] sm:text-sm">
                ✓ Thank you for subscribing! You will receive our latest offers soon.
              </p>
            )}
          </div>

          {/* Right Side: public/subscribe.png Image */}
          <div className="lg:col-span-7">
            <div className="relative h-65 w-full overflow-hidden rounded-2xl shadow-md sm:h-90 lg:h-102.5">
              <Image
                src="/subscribe.png"
                alt="Road trip car with camper trailer"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
