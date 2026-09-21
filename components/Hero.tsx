
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[560px] w-full overflow-hidden">

      {/* Background Image */}
      <Image
        src="/images/addis-ababa-city.jpg"
        alt="Addis Ababa City"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Professional Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/65 to-[#123B5D]/20"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center">

        <div className="mx-auto w-full max-w-7xl px-6">

          <div className="max-w-3xl text-white">

            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">

              <div className="h-[2px] w-12 bg-[#D4A72C]"></div>

              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                Welcome to Addis Ababa
              </p>

            </div>

            {/* Main Heading */}
            <h2 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Building a Better
              <span className="block text-[#D4A72C]">
                City Together
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
              Welcome to the official website of Addis Ababa City
              Administration. Access city services, information,
              development projects, news, and important public
              notices.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                href="/services"
                className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
              >
                Explore Services
              </Link>

              <Link
                href="/about#about-content"
                className="rounded-md border border-white/80 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#123B5D]"
              >
                Learn More
              </Link>

            </div>

            {/* Quick Information */}
            <div className="mt-10 flex flex-wrap gap-8 border-t border-white/20 pt-6">

              <div>
                <p className="text-xl font-bold text-white md:text-2xl">
                  Addis Ababa
                </p>

                <p className="mt-1 text-xs uppercase tracking-wider text-white/60">
                  Capital City
                </p>
              </div>

              <div>
                <p className="text-xl font-bold text-white md:text-2xl">
                  Modern
                </p>

                <p className="mt-1 text-xs uppercase tracking-wider text-white/60">
                  City Development
                </p>
              </div>

              <div>
                <p className="text-xl font-bold text-white md:text-2xl">
                  Digital
                </p>

                <p className="mt-1 text-xs uppercase tracking-wider text-white/60">
                  Public Services
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#123B5D]/30 to-transparent"></div>

    </section>
  );
}

