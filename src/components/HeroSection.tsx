"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCreative, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-creative";
import "swiper/css/pagination";
import "swiper/css/navigation";

const heroCars = [
  {
    id: 1,
    name: "Toyota Yaris Hybrid",
    category: "Compact City",
    price: "$45/day",
    image: "/cars/car-1.png",
  },
  {
    id: 2,
    name: "Honda Civic RS",
    category: "Sport Sedan",
    price: "$65/day",
    image: "/cars/car-2.png",
  },
  {
    id: 3,
    name: "Toyota Premio F-EX",
    category: "Executive Comfort",
    price: "$60/day",
    image: "/cars/car-3.png",
  },
  {
    id: 4,
    name: "Nissan X-Trail",
    category: "Family SUV",
    price: "$85/day",
    image: "/cars/car-4.png",
  },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F4F8FF] via-[#E8EEFA] to-[#DCE7FA] py-14 sm:py-20 lg:py-24">
      {/* Subtle Background Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(#0174B7 0.75px, transparent 0.75px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Ambient Glow Spots */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#0174B7]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[450px] w-[450px] rounded-full bg-[#38BDF8]/15 blur-3xl"
      />

      {/* Main Container (Same horizontal alignment: px-3 sm:px-6 lg:px-15) */}
      <div className="relative mx-auto px-3 sm:px-6 lg:px-15">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Typography, CTA & Highlights */}
          <div className="lg:col-span-6">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0174B7]/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#0174B7] shadow-xs backdrop-blur-xs sm:text-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#0174B7]" />
              Trusted Car Rental Platform
            </div>

            {/* Main Headline */}
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#041A2A] sm:text-5xl lg:text-[60px]">
              <span className="bg-gradient-to-r from-[#0174B7] to-[#0284C7] bg-clip-text text-transparent">
                Easy
              </span>{" "}
              Rentals,
              <br />
              Anywhere You Go.
            </h1>

            {/* Subtitle with Car Outline Accent */}
            <div className="mt-5 flex items-center gap-3">
              <p className="text-base font-medium text-slate-600 sm:text-lg">
                Find the perfect car to drive — transparent pricing, verified
                drivers, and instant booking.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/cars"
                className="btn border-none bg-[#0174B7] px-7 text-base font-semibold text-white shadow-lg shadow-[#0174B7]/25 transition hover:bg-[#015d94]"
              >
                Explore Cars
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>

              <Link
                href="/register"
                className="btn border border-slate-300 bg-white/80 px-6 text-base font-semibold text-[#041A2A] backdrop-blur-xs transition hover:border-[#0174B7] hover:bg-white hover:text-[#0174B7]"
              >
                Register as Driver
              </Link>
            </div>

            {/* Minimal Trust Metrics */}
            <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-slate-300/70 pt-6">
              <div>
                <p className="text-xl font-extrabold text-[#041A2A] sm:text-2xl">
                  50+
                </p>
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  Verified Cars
                </p>
              </div>
              <div className="border-l border-slate-300/70 pl-4">
                <p className="text-xl font-extrabold text-[#041A2A] sm:text-2xl">
                  24/7
                </p>
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  Road Support
                </p>
              </div>
              <div className="border-l border-slate-300/70 pl-4">
                <p className="text-xl font-extrabold text-[#041A2A] sm:text-2xl">
                  100%
                </p>
                <p className="text-xs font-medium text-slate-500 sm:text-sm">
                  Secure Stripe Pay
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Premium Stage with Rounded Arc Swiper */}
          <div className="relative flex flex-col items-center justify-center lg:col-span-6">
            {/* Circular Glass Stage Behind Car */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 flex h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white/40 shadow-[0_20px_60px_rgba(1,116,183,0.12)] backdrop-blur-md sm:h-[400px] sm:w-[400px] lg:h-[430px] lg:w-[430px]"
            >
              {/* Inner Dashed Accent Ring */}
              <div className="h-[82%] w-[82%] rounded-full border border-dashed border-[#0174B7]/30" />
            </div>

            {/* Swiper Slider (Same Rounded Arc Animation Pattern) */}
            <Swiper
              modules={[Autoplay, EffectCreative, Pagination, Navigation]}
              effect="creative"
              grabCursor={true}
              loop={true}
              speed={900}
              autoplay={{
                delay: 3200,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              creativeEffect={{
                prev: {
                  translate: ["-110%", 40, -250],
                  rotate: [0, 0, -28],
                  opacity: 0,
                  scale: 0.65,
                },
                next: {
                  translate: ["110%", 40, -250],
                  rotate: [0, 0, 28],
                  opacity: 0,
                  scale: 0.65,
                },
              }}
              pagination={{
                clickable: true,
              }}
              className="hero-car-swiper relative z-10 w-full pb-12"
            >
              {heroCars.map((car, index) => (
                <SwiperSlide key={car.id}>
                  <div className="flex flex-col items-center justify-center pt-4 pb-2">
                    {/* Car Image */}
                    <div className="relative h-[210px] w-full max-w-[520px] sm:h-[280px] lg:h-[310px]">
                      <Image
                        src={car.image}
                        alt={car.name}
                        fill
                        priority={index === 0}
                        className="object-contain drop-shadow-[0_25px_18px_rgba(4,26,42,0.28)]"
                      />
                    </div>

                    {/* Floating Glass Car Info Pill */}
                    <div className="mt-3 inline-flex items-center gap-3 rounded-full border border-white bg-white/85 px-4 py-1.5 shadow-sm backdrop-blur-md">
                      <span className="rounded-full bg-[#0174B7]/10 px-2.5 py-0.5 text-xs font-bold text-[#0174B7]">
                        {car.category}
                      </span>
                      <span className="text-xs font-bold text-[#041A2A] sm:text-sm">
                        {car.name}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        • {car.price}
                      </span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
