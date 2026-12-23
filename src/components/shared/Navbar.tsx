import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#0174B7] text-white shadow-md">
      <div className="navbar mx-auto px-3 sm:px-6 lg:px-15">
        {/* Left: Mobile Menu & Logo */}
        <div className="navbar-start">
          <div className="dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost text-white lg:hidden"
              aria-label="Open Menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-[#0174B7] text-white rounded-box z-50 mt-3 w-52 p-2 shadow-lg border border-white/15"
            >
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/cars">Cars</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Logo from public/logo.webp */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.webp"
              alt="Trips Logo"
              width={190}
              height={42}
              priority
              className="h-15 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Center: Desktop Nav Items */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-2 px-1 text-base font-medium">
            <li>
              <Link
                href="/"
                className="rounded-lg hover:bg-white/15 active:bg-white/20"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/cars"
                className="rounded-lg hover:bg-white/15 active:bg-white/20"
              >
                Cars
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="rounded-lg hover:bg-white/15 active:bg-white/20"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="rounded-lg hover:bg-white/15 active:bg-white/20"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Right: Login & Register Buttons */}
        <div className="navbar-end gap-2 sm:gap-3">
          <Link
            href="/Login"
            className="btn btn-sm sm:btn-md btn-outline border-white text-white hover:border-white hover:bg-white hover:text-[#0174B7]"
          >
            Login
          </Link>
          <Link
            href="/Register"
            className="btn btn-sm sm:btn-md border-none bg-white text-[#0174B7] hover:bg-gray-100"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
