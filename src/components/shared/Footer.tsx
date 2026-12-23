import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#041A2A] text-white">
      {/* Background Earth SVG from public/footer.svg */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
      >
        <Image
          src="/footer.svg"
          alt=""
          fill
          className="object-contain object-center"
        />
      </div>

      {/* Main Footer Content (Same left-right gap as Navbar: px-3 sm:px-6 lg:px-15) */}
      <div className="relative mx-auto px-3 pt-16 pb-12 sm:px-6 lg:px-15">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
          {/* Left Column: Brand Logo & Tagline */}
          <div className="lg:col-span-6 lg:pr-12">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.webp"
                alt="Trips Car Rental Logo"
                width={190}
                height={50}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="mt-6 max-w-md text-base leading-relaxed text-gray-300">
              Reliable, affordable, and comfortable car rentals at your
              fingertips. Book your next ride effortlessly and travel anywhere
              with confidence.
            </p>
          </div>

          {/* Middle Column: Quick Links & Follow Us */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:px-8">
            <h3 className="text-lg font-semibold tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-300">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/cars" className="transition hover:text-white">
                  Browse Cars
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="transition hover:text-white">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>

            {/* Follow Us */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold tracking-wide text-white">
                Follow Us
              </h3>
              <div className="mt-4 grid w-max grid-cols-3 gap-3">
                {/* Instagram */}
                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D283D] text-[#38BDF8] transition hover:bg-[#0174B7] hover:text-white"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>

                {/* Facebook */}
                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D283D] text-[#38BDF8] transition hover:bg-[#0174B7] hover:text-white"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="#"
                  aria-label="YouTube"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D283D] text-[#38BDF8] transition hover:bg-[#0174B7] hover:text-white"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                {/* Twitter / X */}
                <a
                  href="#"
                  aria-label="Twitter"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D283D] text-[#38BDF8] transition hover:bg-[#0174B7] hover:text-white"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="#"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D283D] text-[#38BDF8] transition hover:bg-[#0174B7] hover:text-white"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Our Locations & Large Brand Emblem */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="text-lg font-semibold tracking-wide text-white">
              Our Locations
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-300">
              <li>Dhaka</li>
              <li>Bogura</li>
              <li>Chattogram</li>
              <li>Rajshahi</li>
              <li>Sylhet</li>
              <li>Cox&apos;s Bazar</li>
            </ul>

            {/* Large Brand Logo Mark */}
            <div className="mt-8 flex justify-start lg:justify-end">
              <Image
                src="/logo.webp"
                alt="Trips Brand Emblem"
                width={150}
                height={150}
                className="h-28 w-auto object-contain opacity-90"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Stripe Bar (Same left-right gap: px-3 sm:px-6 lg:px-15) */}
      <div className="relative border-t border-[#0174B7]/40">
        <div className="mx-auto flex flex-col items-center justify-between gap-4 px-3 py-5 text-xs text-gray-300 sm:flex-row sm:px-6 lg:px-15">
          <p>
            © {new Date().getFullYear()} Trips Car Rental. All Rights Reserved.{" "}
            <Link href="/terms" className="underline-offset-4 hover:underline">
              Terms &amp; Conditions
            </Link>
          </p>

          <div className="flex items-center gap-4">
            {/* Stripe Badge */}
            <span className="rounded bg-white px-2.5 py-0.5 text-xs font-extrabold tracking-tight text-[#635BFF]">
              stripe
            </span>
            <Link href="/privacy" className="transition hover:text-white">
              Privacy policy
            </Link>
            <span className="text-gray-500">/</span>
            <Link href="/terms" className="transition hover:text-white">
              Terms of use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
