
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const onlineServices = [
  {
    title: "Online Applications",
    description:
      "Submit selected city service applications online and reduce the need for repeated visits to government offices.",
    icon: "📝",
  },
  {
    title: "Digital Service Requests",
    description:
      "Send service requests and access digital channels for communicating with the Addis Ababa City Administration.",
    icon: "💻",
  },
  {
    title: "Online Information",
    description:
      "Find service requirements, procedures, forms, announcements, and other important public information online.",
    icon: "🔎",
  },
  {
    title: "Application Follow-Up",
    description:
      "Access available digital channels to follow up on submitted applications and service requests.",
    icon: "📋",
  },
];

export default function OnlineServicesPage() {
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
                Online
                <span className="block text-[#D4A72C]">Services</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Access convenient digital services and information from the
                Addis Ababa City Administration without unnecessary visits to
                government offices.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#online-services"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
                >
                  Explore Online Services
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

      <div id="online-services">
        {/* Main Online Services */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 max-w-3xl">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-[2px] w-10 bg-[#D4A72C]" />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#123B5D]">
                  Digital Government
                </p>
              </div>

              <h2 className="text-3xl font-bold text-[#123B5D] md:text-4xl">
                Online City Services
              </h2>

              <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
                Online services provide citizens and businesses with easier
                access to selected government services, information, and
                digital service channels.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {onlineServices.map((service) => (
                <div
                  key={service.title}
                  className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C] hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition duration-300 group-hover:bg-[#D4A72C]">
                    {service.icon}
                  </div>

                  <h3 className="text-lg font-bold text-[#123B5D]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {service.description}
                  </p>

                  <div className="mt-5 text-sm font-bold text-[#D4A72C]">
                    Learn More →
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="border-y border-gray-200 bg-[#F4F7F9] py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 text-center">
              <div className="mb-4 flex items-center justify-center gap-3">
                <div className="h-[2px] w-10 bg-[#D4A72C]" />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#123B5D]">
                  Simple Process
                </p>

                <div className="h-[2px] w-10 bg-[#D4A72C]" />
              </div>

              <h2 className="text-3xl font-bold text-[#123B5D] md:text-4xl">
                How to Use Online Services
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Follow these simple steps when using available digital city
                services.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#123B5D] font-bold text-white">
                  1
                </div>

                <h3 className="text-lg font-bold text-[#123B5D]">
                  Select a Service
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Identify the online service you need and review the
                  available information and requirements.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#123B5D] font-bold text-white">
                  2
                </div>

                <h3 className="text-lg font-bold text-[#123B5D]">
                  Submit Information
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Complete the required information and submit your application
                  or service request through the available digital channel.
                </p>
              </div>

              <div className="rounded-xl border border-gray-200 bg-white p-7 shadow-sm">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#123B5D] font-bold text-white">
                  3
                </div>

                <h3 className="text-lg font-bold text-[#123B5D]">
                  Follow Up
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  Keep your reference information and use available channels
                  to follow up on your request when applicable.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Important Information */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-[2px] w-10 bg-[#D4A72C]" />

                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#123B5D]">
                    Important Information
                  </p>
                </div>

                <h2 className="text-3xl font-bold leading-tight text-[#123B5D] md:text-4xl">
                  Access Services
                  <span className="block text-[#D4A72C]">
                    From Anywhere
                  </span>
                </h2>

                <p className="mt-6 leading-relaxed text-gray-600">
                  Digital government services are designed to make selected
                  public services and information more accessible to citizens
                  and businesses.
                </p>

                <p className="mt-4 leading-relaxed text-gray-600">
                  Service availability, requirements, and procedures may vary
                  depending on the specific service. Please review the
                  information provided for each service before submitting a
                  request.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-[#F4F7F9] p-8 shadow-sm">
                <h3 className="text-xl font-bold text-[#123B5D]">
                  Need Assistance?
                </h3>

                <p className="mt-4 leading-relaxed text-gray-600">
                  If you have questions about online services or need help
                  accessing a city service, contact the Addis Ababa City
                  Administration.
                </p>

                <Link
                  href="/contact#contact-information"
                  className="mt-6 inline-flex rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition duration-300 hover:bg-[#0F334F]"
                >
                  Contact Citizen Support
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-white pb-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="rounded-2xl bg-[#123B5D] px-8 py-12 text-center shadow-lg md:px-12">
              <h2 className="text-3xl font-bold text-white md:text-4xl">
                Explore More City Services
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/75">
                Explore all available citizen services or find a service
                center near you.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/services#services-content"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-[#B98F20]"
                >
                  All Services
                </Link>

                <Link
                  href="/services/centers#service-centers"
                  className="rounded-md border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-white hover:text-[#123B5D]"
                >
                  Service Centers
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
