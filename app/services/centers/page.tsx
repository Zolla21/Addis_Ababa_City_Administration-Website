
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serviceCenters = [
  {
    name: "Central Service Center",
    description:
      "Provides access to selected city administration services and citizen support in a convenient central location.",
    icon: "🏢",
  },
  {
    name: "Sub-City Service Centers",
    description:
      "Access public services through service centers located within Addis Ababa sub-cities.",
    icon: "📍",
  },
  {
    name: "Citizen Support Centers",
    description:
      "Get information, guidance, and assistance with city services and administrative procedures.",
    icon: "👥",
  },
  {
    name: "Specialized Service Centers",
    description:
      "Access specialized services related to land, business, construction, revenue, and other city administration functions.",
    icon: "🏛️",
  },
];

export default function ServiceCentersPage() {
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
                Service
                <span className="block text-[#D4A72C]">Centers</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Find convenient locations where citizens can access public
                services, receive assistance, and obtain information from the
                Addis Ababa City Administration.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#service-centers"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
                >
                  Explore Centers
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

      <div id="service-centers">
        {/* Main Service Centers */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 max-w-3xl">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-[2px] w-10 bg-[#D4A72C]" />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#123B5D]">
                  Citizen Support
                </p>
              </div>

              <h2 className="text-3xl font-bold text-[#123B5D] md:text-4xl">
                Service Centers in Addis Ababa
              </h2>

              <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
                Service centers provide citizens with convenient access to
                public services, administrative support, information, and
                guidance.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {serviceCenters.map((center) => (
                <div
                  key={center.name}
                  className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C] hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition duration-300 group-hover:bg-[#D4A72C]">
                    {center.icon}
                  </div>

                  <h3 className="text-lg font-bold text-[#123B5D]">
                    {center.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {center.description}
                  </p>

                  <div className="mt-5 text-sm font-bold text-[#D4A72C]">
                    View Information →
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Finding a Service Center */}
        <section className="border-y border-gray-200 bg-[#F4F7F9] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 text-center">
              <div className="mb-4 flex items-center justify-center gap-3">
                <div className="h-[2px] w-10 bg-[#D4A72C]" />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#123B5D]">
                  Easy Access
                </p>

                <div className="h-[2px] w-10 bg-[#D4A72C]" />
              </div>

              <h2 className="text-3xl font-bold text-[#123B5D] md:text-4xl">
                Find the Right Service Center
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Before visiting a service center, identify the service you
                require and review the available information.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#123B5D] font-bold text-white">
                  1
                </div>

                <h3 className="text-lg font-bold text-[#123B5D]">
                  Identify Your Service
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Determine the city service you need before selecting a
                  service center.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#123B5D] font-bold text-white">
                  2
                </div>

                <h3 className="text-lg font-bold text-[#123B5D]">
                  Check Requirements
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Review the required documents, procedures, and other
                  information before your visit.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#123B5D] font-bold text-white">
                  3
                </div>

                <h3 className="text-lg font-bold text-[#123B5D]">
                  Visit the Center
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Visit the appropriate service center with the required
                  documents and information.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Service Center Information */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-[2px] w-10 bg-[#D4A72C]" />

                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#123B5D]">
                    Visitor Information
                  </p>
                </div>

                <h2 className="text-3xl font-bold leading-tight text-[#123B5D] md:text-4xl">
                  Prepare Before
                  <span className="block text-[#D4A72C]">
                    Visiting a Center
                  </span>
                </h2>

                <p className="mt-6 leading-relaxed text-gray-600">
                  Citizens are encouraged to review the requirements and
                  procedures for their selected service before visiting a
                  service center.
                </p>

                <p className="mt-4 leading-relaxed text-gray-600">
                  Having the necessary documents and information available can
                  help make the service process easier and more efficient.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-[#F4F7F9] p-8 shadow-sm">
                <h3 className="text-xl font-bold text-[#123B5D]">
                  Need More Information?
                </h3>

                <p className="mt-4 leading-relaxed text-gray-600">
                  Contact the Addis Ababa City Administration if you need
                  additional information about service centers, available
                  services, or citizen support.
                </p>

                <div className="mt-6 flex flex-wrap gap-4">
                  <Link
                    href="/contact#contact-information"
                    className="rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition duration-300 hover:bg-[#0F334F]"
                  >
                    Contact Us
                  </Link>

                  <Link
                    href="/services/online#online-services"
                    className="rounded-md border border-[#123B5D] px-6 py-3 text-sm font-bold text-[#123B5D] transition duration-300 hover:bg-[#123B5D] hover:text-white"
                  >
                    Online Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-white pb-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="rounded-2xl bg-[#123B5D] px-8 py-12 text-center shadow-lg md:px-12">
              <h2 className="text-3xl font-bold text-white md:text-4xl">
                Need Help Finding a Service?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/75">
                Explore all citizen services or access online services from
                the Addis Ababa City Administration.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/services#services-content"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-[#B98F20]"
                >
                  All Services
                </Link>

                <Link
                  href="/services/online#online-services"
                  className="rounded-md border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-white hover:text-[#123B5D]"
                >
                  Online Services
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}

