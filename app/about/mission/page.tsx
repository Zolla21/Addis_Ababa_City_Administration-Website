
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function MissionPage() {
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
                <span className="block text-[#D4A72C]">Mission</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Our mission is to provide effective public services, promote
                sustainable urban development, and work together with citizens
                to build a better Addis Ababa.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#mission-content"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
                >
                  Explore Our Mission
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

      <div id="mission-content">
        {/* Mission Statement */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-px w-10 bg-[#D4A72C]" />

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                    Our Commitment
                  </p>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
                  Serving Citizens,
                  <span className="block text-[#D4A72C]">
                    Building a Better City
                  </span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-gray-600">
                  The mission of Addis Ababa City Administration is centered
                  on delivering efficient, accessible, and citizen-focused
                  public services while supporting the sustainable development
                  of the city.
                </p>

                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  The administration works with citizens, communities,
                  institutions, and development partners to improve urban
                  infrastructure, strengthen public services, promote
                  inclusive development, and create better opportunities for
                  residents.
                </p>

                <div className="mt-8 rounded-xl border-l-4 border-[#D4A72C] bg-[#F4F7F9] p-6">
                  <p className="text-lg font-semibold leading-relaxed text-[#123B5D]">
                    "To provide efficient public services, promote sustainable
                    urban development, and work together with communities to
                    improve the quality of life in Addis Ababa."
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/images/addis-ababa-city.jpg"
                  alt="Addis Ababa City"
                  width={900}
                  height={600}
                  className="h-[420px] w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/60 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 rounded-md bg-[#123B5D]/90 px-5 py-3 text-white backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
                    Citizen Focus
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    Service • Development • Inclusion
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Priorities */}
        <section className="bg-[#F4F7F9] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <div className="mb-4 flex items-center justify-center gap-3">
                <div className="h-px w-10 bg-[#D4A72C]" />

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  What We Do
                </p>

                <div className="h-px w-10 bg-[#D4A72C]" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#123B5D] md:text-4xl">
                Our Mission Priorities
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
                Our mission is reflected through key areas of work that
                contribute to a more accessible, sustainable, and inclusive
                city.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                  🏛️
                </div>

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Public Services
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Improve access to efficient, transparent, and citizen-focused
                  public services across the city.
                </p>
              </div>

              <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                  🏗️
                </div>

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Urban Development
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Support sustainable infrastructure, urban planning, and
                  development that responds to the needs of the growing city.
                </p>
              </div>

              <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                  🤝
                </div>

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Inclusive Development
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Encourage participation, inclusion, and opportunities for
                  communities and residents across Addis Ababa.
                </p>
              </div>

              <div className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                  💻
                </div>

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Digital Transformation
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  Expand digital services and modern technologies to make
                  government services more accessible and convenient.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Working Together */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/images/addis-ababa-city.jpg"
                  alt="Addis Ababa City Development"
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
                    Working Together
                  </p>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
                  A Shared Commitment to
                  <span className="block text-[#D4A72C]">
                    Addis Ababa
                  </span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-gray-600">
                  Building a better city requires cooperation between the city
                  administration, residents, businesses, institutions, and
                  communities.
                </p>

                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  By strengthening collaboration, improving service delivery,
                  and embracing innovation, Addis Ababa can continue to develop
                  as a modern and connected capital city.
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0F334F]"
                  >
                    Explore Services
                    <span>→</span>
                  </Link>

                  <Link
                    href="/about/vision#vision-content"
                    className="inline-flex items-center gap-2 rounded-md border border-[#123B5D] px-6 py-3 text-sm font-bold text-[#123B5D] transition-all duration-300 hover:bg-[#123B5D] hover:text-white"
                  >
                    View Our Vision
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
                    Together We Serve Our City
                  </h2>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                    Explore public services, learn more about city
                    administration, and connect with Addis Ababa City
                    Administration.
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
