
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const administrationAreas = [
  {
    icon: "🏛️",
    title: "Public Administration",
    description:
      "Coordinate municipal administration and public programs to support effective service delivery across Addis Ababa.",
  },
  {
    icon: "🏙️",
    title: "Urban Development",
    description:
      "Support urban planning, infrastructure development, housing, transportation, and sustainable city growth.",
  },
  {
    icon: "🤝",
    title: "Citizen Services",
    description:
      "Provide accessible and responsive public services that address the needs of residents and communities.",
  },
  {
    icon: "💻",
    title: "Digital Government",
    description:
      "Expand digital services and modern technologies to make government services more accessible and efficient.",
  },
  {
    icon: "🌱",
    title: "Sustainable Development",
    description:
      "Promote environmentally responsible development and initiatives that contribute to a sustainable urban environment.",
  },
  {
    icon: "📊",
    title: "City Management",
    description:
      "Coordinate city-wide programs, resources, institutions, and development activities to support effective management.",
  },
];

export default function AdministrationPage() {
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
                City
                <span className="block text-[#D4A72C]">Administration</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Learn about the structure, responsibilities, and key areas of
                work of the Addis Ababa City Administration.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#administration-content"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
                >
                  Explore Administration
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

      <div id="administration-content">
        {/* Introduction */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-px w-10 bg-[#D4A72C]" />

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                    About the Administration
                  </p>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
                  Coordinating the Development of
                  <span className="block text-[#D4A72C]">
                    Addis Ababa
                  </span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-gray-600">
                  The Addis Ababa City Administration is responsible for
                  coordinating municipal services, urban development, city
                  management, and programs that support the well-being of
                  residents and communities.
                </p>

                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Through its administrative institutions and service
                  structures, the city works to improve public services,
                  infrastructure, urban development, and the overall quality
                  of life in Addis Ababa.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-5 border-t border-gray-100 pt-6">
                  <div>
                    <p className="text-xl font-bold text-[#123B5D]">
                      Effective
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Public Administration
                    </p>
                  </div>

                  <div>
                    <p className="text-xl font-bold text-[#123B5D]">
                      Citizen
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Focused Services
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/images/addis-ababa-city.jpg"
                  alt="Addis Ababa City Administration"
                  width={900}
                  height={600}
                  className="h-[420px] w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/60 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 rounded-md bg-[#123B5D]/90 px-5 py-3 text-white backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
                    City Administration
                  </p>

                  <p className="mt-1 text-sm font-semibold">
                    Serving Addis Ababa
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Areas */}
        <section className="bg-[#F4F7F9] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <div className="mb-4 flex items-center justify-center gap-3">
                <div className="h-px w-10 bg-[#D4A72C]" />

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Our Areas of Work
                </p>

                <div className="h-px w-10 bg-[#D4A72C]" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#123B5D] md:text-4xl">
                Key Administrative Areas
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
                The administration coordinates a wide range of activities and
                services that contribute to the development and management of
                the city.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {administrationAreas.map((area) => (
                <div
                  key={area.title}
                  className="group rounded-xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                    {area.icon}
                  </div>

                  <h3 className="text-xl font-bold text-[#123B5D]">
                    {area.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-gray-600">
                    {area.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Administration and Citizens */}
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
                    Citizen Partnership
                  </p>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
                  Government and Citizens
                  <span className="block text-[#D4A72C]">
                    Working Together
                  </span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-gray-600">
                  Effective city administration depends on cooperation between
                  public institutions, residents, businesses, communities, and
                  development partners.
                </p>

                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Citizen participation, accessible information, and responsive
                  public services are important components of building a
                  connected and inclusive capital city.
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
                    href="/about/leadership#leadership-content"
                    className="inline-flex items-center gap-2 rounded-md border border-[#123B5D] px-6 py-3 text-sm font-bold text-[#123B5D] transition-all duration-300 hover:bg-[#123B5D] hover:text-white"
                  >
                    View Leadership
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision and Mission */}
        <section className="bg-[#F4F7F9] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl bg-[#123B5D] p-8 shadow-lg">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Our Vision
                </p>

                <h2 className="mt-4 text-2xl font-extrabold text-white md:text-3xl">
                  A Modern and Prosperous Capital City
                </h2>

                <p className="mt-5 text-sm leading-relaxed text-white/75">
                  To build a modern, inclusive, sustainable, and prosperous
                  capital city that creates better opportunities and quality
                  services for its residents.
                </p>

                <Link
                  href="/about/vision#vision-content"
                  className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#D4A72C] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#B98F20]"
                >
                  Read Our Vision
                  <span>→</span>
                </Link>
              </div>

              <div className="rounded-xl bg-white p-8 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Our Mission
                </p>

                <h2 className="mt-4 text-2xl font-extrabold text-[#123B5D] md:text-3xl">
                  Serving Citizens and Developing the City
                </h2>

                <p className="mt-5 text-sm leading-relaxed text-gray-600">
                  To provide efficient public services, promote sustainable
                  urban development, and work together with communities to
                  improve the quality of life in Addis Ababa.
                </p>

                <Link
                  href="/about/mission#mission-content"
                  className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#123B5D] px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0F334F]"
                >
                  Read Our Mission
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Citizen CTA */}
        <section className="bg-white py-20">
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
                    Connect With Your City Administration
                  </h2>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                    Access city services, find important information, and
                    connect with Addis Ababa City Administration.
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
