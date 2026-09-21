
import Image from "next/image";
import Link from "next/link";
import Navigation from "./Navigation";

export default function Header() {
  return (
    <header className="bg-[#123B5D] text-white shadow-lg">

      {/* Main Header */}
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">

        {/* Logo and Branding */}
        <Link
          href="/"
          className="group flex items-center gap-4"
        >
          <div className="relative">
            <Image
              src="/images/ethiopia.jpg"
              alt="Ethiopia"
              width={72}
              height={72}
              priority
              className="h-[68px] w-[68px] rounded-full border-2 border-white/80 object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
              City Administration
            </p>

            <h1 className="text-2xl font-bold tracking-wide md:text-3xl">
              Addis Ababa
            </h1>

            <p className="mt-1 text-sm text-white/70">
              Official Government Website
            </p>
          </div>
        </Link>

        {/* Right Side */}
        <div className="flex flex-col items-start gap-3 lg:items-end">

          {/* Search and Contact */}
          <div className="flex flex-wrap items-center gap-2">

            <div className="relative">
              <input
                type="text"
                placeholder="Search the website..."
                className="h-10 w-64 rounded-md border border-white/20 bg-white px-4 pr-10 text-sm text-gray-800 shadow-sm outline-none placeholder:text-gray-400 transition focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/30"
              />

              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
            </div>

            <button
              type="button"
              className="h-10 rounded-md bg-green-700 px-5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-green-800 hover:shadow-md"
            >
              Search
            </button>

            {/* Contact Us */}
            <Link
              href="/contact#contact-information"
              className="h-10 rounded-md bg-[#D4A72C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#B98F20] hover:shadow-md"
            >
              Contact Us
            </Link>

          </div>

          {/* Contact Information */}
          <div className="flex items-center gap-2 text-sm text-white/75">
            <span className="text-[#D4A72C]">☎</span>
            <span>+251 XXX XXX XXX</span>
          </div>

        </div>
      </div>

      {/* Navigation */}
      <div className="border-t border-white/15 bg-[#0F334F]">
        <div className="mx-auto max-w-7xl">
          <Navigation />
        </div>
      </div>

    </header>
  );
}

