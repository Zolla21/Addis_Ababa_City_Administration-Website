
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const leaders = [
  {
    name: "City Mayor",
    role: "Mayor of Addis Ababa",
    description:
      "Provides overall leadership and strategic direction for the Addis Ababa City Administration.",
  },
  {
    name: "Deputy Mayor",
    role: "Deputy Mayor",
    description:
      "Supports city leadership and coordinates major administrative and development activities.",
  },
  {
    name: "City Cabinet",
    role: "City Cabinet",
    description:
      "Works across sectors to coordinate policies, programs, public services, and city development initiatives.",
  },
];

export default function LeadershipPage() {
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
                <span className="block text-[#D4A72C]">Leadership</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Learn about the leadership structure responsible for guiding
                city administration, public services, and the development of
                Addis Ababa.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#leadership-content"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
                >
                  Meet Our Leadership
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

      <div id="leadership-content">
        {/* Leadership Introduction */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-px w-10 bg-[#D4A72C]" />

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                    Leadership
                  </p>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
                  Leading Addis Ababa
                  <span className="block text-[#D4A72C]">
                    Toward a Better Future
                  </span>
                </h2>

                <p className="mt-6 text-base leading-relaxed text-gray-600">
                  Effective city leadership plays an important role in
                  coordinating public services, managing urban development,
                  supporting communities, and implementing programs that
                  respond to the needs of residents.
                </p>

                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  The Addis Ababa City Administration works through its
                  leadership and administrative structures to coordinate city
                  priorities and support efficient delivery of public services.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-5 border-t border-gray-100 pt-6">
                  <div>
                    <p className="text-xl font-bold text-[#123B5D]">
                      Leadership
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Strategic Direction
                    </p>
                  </div>

                  <div>
                    <p className="text-xl font-bold text-[#123B5D]">
                      Service
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Citizen Focus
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
                    Leadership and Public Service
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Leadership Structure */}
        <section className="bg-[#F4F7F9] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <div className="mb-4 flex items-center justify-center gap-3">
                <div className="h-px w-10 bg-[#D4A72C]" />

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Leadership Structure
                </p>

                <div className="h-px w-10 bg-[#D4A72C]" />
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#123B5D] md:text-4xl">
                City Leadership
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
                City leadership provides direction and coordination for public
                administration, service delivery, and development programs.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {leaders.map((leader) => (
                <div
                  key={leader.name}
                  className="group rounded-xl border border-gray-100 bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#123B5D] text-3xl text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                    👤
                  </div>

                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#D4A72C]">
                    {leader.role}
                  </p>

                  <h3 className="text-xl font-bold text-[#123B5D]">
                    {leader.name}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-gray-600">
                    {leader.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Responsibilities */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative overflow-hidden rounded-xl">
                <Image
                  src="/images/addis-ababa-city.jpg"
                  alt="Addis Ababa Development"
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
                    Leadership Responsibilities
                  </p>
                </div>

                <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
                  Coordinating City
                  <span className="block text-[#D4A72C]">
                    Development and Services
                  </span>
                </h2>

                <div className="mt-6 space-y-4">
                  <div className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4A72C] text-sm font-bold text-white">
                      1
                    </div>

                    <div>
                      <h3 className="font-bold text-[#123B5D]">
                        Strategic Direction
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Establish city priorities and coordinate development
                        programs and public administration.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4A72C] text-sm font-bold text-white">
                      2
                    </div>

                    <div>
                      <h3 className="font-bold text-[#123B5D]">
                        Public Service Delivery
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Support effective and accessible services for residents
                        and communities.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4A72C] text-sm font-bold text-white">
                      3
                    </div>

                    <div>
                      <h3 className="font-bold text-[#123B5D]">
                        Urban Development
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Coordinate infrastructure, urban development, and
                        programs supporting the city's growth.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D4A72C] text-sm font-bold text-white">
                      4
                    </div>

                    <div>
                      <h3 className="font-bold text-[#123B5D]">
                        Citizen Engagement
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-gray-600">
                        Encourage communication and collaboration between the
                        administration and residents.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/about/mission#mission-content"
                    className="inline-flex items-center gap-2 rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0F334F]"
                  >
                    View Our Mission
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
                    Working Together for Addis Ababa
                  </h2>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                    Connect with city services and learn more about the work of
                    Addis Ababa City Administration.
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


