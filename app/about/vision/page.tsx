
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function VisionPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[560px] w-full overflow-hidden">
        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa City"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/65 to-[#123B5D]/20" />

        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="max-w-3xl text-white">
              <div className="mb-5 flex items-center gap-3">
                <div className="h-[2px] w-12 bg-[#D4A72C]" />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Addis Ababa City Administration
                </p>
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Our
                <span className="block text-[#D4A72C]">Vision</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                To build a modern, inclusive, sustainable, and prosperous
                capital city that creates better opportunities and quality
                services for its residents.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#vision-content"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
                >
                  Explore Our Vision
                </Link>

                <Link
                  href="/contact#contact-information"
                  className="rounded-md border border-white/80 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#123B5D]"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#123B5D]/30 to-transparent" />
      </section>

      <div id="vision-content">
        {/* Vision Statement */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-px w-10 bg-[#D4A72C]" />

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                    Our Direction
                  </p>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
                  Building a Modern,
                  <span className="block text-[#D4A72C]">
                    Inclusive and Sustainable City
                  </span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-gray-600">
                  The vision of Addis Ababa City Administration is to support
                  the development of a modern and prosperous capital city where
                  residents can access quality public services and benefit
                  from sustainable urban development.
                </p>

                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  This vision emphasizes inclusive growth, improved
                  infrastructure, innovation, digital transformation, and
                  stronger opportunities for citizens, businesses, and
                  communities.
                </p>

                <div className="mt-8 rounded-xl border-l-4 border-[#D4A72C] bg-[#F4F7F9] p-6">
                  <p className="text-lg font-semibold leading-relaxed text-[#123B5D]">
                    "To build a modern, inclusive, sustainable, and prosperous
                    capital city that creates better opportunities and quality
                    services for its residents."
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/images/addis-ababa-city.jpg"
                  alt="Modern Addis Ababa City"
                  width={900}
                  height={600}
                  className="h-[420px] w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/60 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 rounded-md bg-[#123B5D]/90 px-5 py-3 text-white backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
                    Our Vision
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    Modern • Inclusive • Sustainable
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Pillars */}
        <section className="bg-[#F4F7F9] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <div className="mb-4 flex items-center justify-center gap-3">
                <div className="h-px w-10 bg-[#D4A72C]" />

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Our Aspirations
                </p>

                <div className="h-px w-10 bg-[#D4A72C]" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#123B5D] md:text-4xl">
                Vision Pillars
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
                Our vision is supported by key development priorities that
                contribute to the long-term growth and transformation of Addis
                Ababa.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                  🏙️
                </div>

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Modern City
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Promote modern infrastructure, effective urban planning,
                  innovation, and improved city services.
                </p>
              </div>

              <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                  🌱
                </div>

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Sustainability
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Support environmentally responsible development and a
                  healthier, more resilient urban environment.
                </p>
              </div>

              <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                  🤝
                </div>

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Inclusion
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Create opportunities and services that respond to the needs
                  of diverse communities and residents.
                </p>
              </div>

              <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                  💡
                </div>

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Innovation
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Use technology, digital transformation, and innovative
                  approaches to improve public services and city management.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Future of the City */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/images/addis-ababa-city.jpg"
                  alt="Future Development of Addis Ababa"
                  width={900}
                  height={600}
                  className="h-[400px] w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/50 via-transparent to-transparent" />
              </div>

              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-px w-10 bg-[#D4A72C]" />

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                    Looking Ahead
                  </p>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
                  Creating the Future of
                  <span className="block text-[#D4A72C]">
                    Addis Ababa
                  </span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-gray-600">
                  Addis Ababa continues to evolve as a growing capital city.
                  Achieving the city's vision requires coordinated development,
                  responsible urban management, innovation, and active
                  participation from citizens and institutions.
                </p>

                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  The city administration remains focused on improving public
                  services, strengthening infrastructure, expanding digital
                  access, and supporting sustainable and inclusive urban
                  development.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                  <Link
                    href="/about/mission#mission-content"
                    className="inline-flex items-center gap-2 rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0F334F]"
                  >
                    View Our Mission
                    <span>→</span>
                  </Link>

                  <Link
                    href="/about/leadership#leadership-content"
                    className="inline-flex items-center gap-2 rounded-md border border-[#123B5D] px-6 py-3 text-sm font-bold text-[#123B5D] transition-all duration-300 hover:bg-[#123B5D] hover:text-white"
                  >
                    Meet Our Leadership
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Citizen CTA */}
        <section className="bg-white pb-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="relative overflow-hidden rounded-2xl bg-[#123B5D] px-8 py-12 shadow-xl md:px-12 md:py-14">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-[#D4A72C]/20" />

              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">
                <div className="max-w-3xl">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-px w-10 bg-[#D4A72C]" />

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                      Citizen First
                    </p>
                  </div>

                  <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl">
                    Building the Future Together
                  </h2>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                    Explore city services, learn more about Addis Ababa, and
                    connect with the City Administration as we work toward a
                    modern, inclusive, and sustainable capital city.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                  <Link
                    href="/services"
                    className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-md bg-[#D4A72C] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
                  >
                    Explore Services
                    <span>→</span>
                  </Link>

                  <Link
                    href="/contact#contact-information"
                    className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-md border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#123B5D]"
                  >
                    Contact Us
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
