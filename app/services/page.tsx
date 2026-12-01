
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getLocalizedTitle, useSiteLanguage } from "@/components/LanguageProvider";

interface CitizenService {
  id: number;
  title: string;
  titleAmharic?: string | null;
  titleOromo?: string | null;
  description: string;
  category: string;
  status: string;
}

export default function ServicesPage() {
  const { language } = useSiteLanguage();
  const [services, setServices] = useState<CitizenService[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/public/services", { cache: "no-store" });
        const data = await response.json();

        if (!response.ok) {
          setError(
            data.message || "Unable to load citizen services."
          );
          return;
        }

        const activeServices = (data.services || []).filter(
          (service: CitizenService) =>
            service.status === "ACTIVE"
        );

        setServices(activeServices);
      } catch (error) {
        console.error(
          "PUBLIC SERVICES ERROR:",
          error
        );

        setError(
          "Unable to load citizen services at this time."
        );
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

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
                Citizen
                <span className="block text-[#D4A72C]">
                  Services
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Access essential public services, information,
                online services, and service centers provided by
                the Addis Ababa City Administration.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#services-content"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
                >
                  Explore Services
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

      <div id="services-content">

        {/* Main Services */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">

            <div className="mb-12 max-w-3xl">
              <div className="mb-4 flex items-center gap-3">
                <div className="h-[2px] w-10 bg-[#D4A72C]" />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#123B5D]">
                  Public Services
                </p>
              </div>

              <h2 className="text-3xl font-bold text-[#123B5D] md:text-4xl">
                Services for Citizens
              </h2>

              <p className="mt-4 text-base leading-relaxed text-gray-600 md:text-lg">
                The Addis Ababa City Administration provides a
                wide range of services designed to support
                citizens, businesses, and communities throughout
                the city.
              </p>
            </div>

            {/* Loading */}
            {loading && (
              <div className="flex min-h-[220px] items-center justify-center">
                <div className="flex items-center gap-3 text-sm text-gray-500">

                  <svg
                    className="h-5 w-5 animate-spin text-[#123B5D]"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="currentColor"
                      strokeWidth="3"
                      className="opacity-30"
                    />

                    <path
                      d="M21 12a9 9 0 0 1-9 9"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  Loading citizen services...

                </div>
              </div>
            )}

            {/* Error */}
            {!loading && error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">

                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">

                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                    />

                    <path
                      strokeLinecap="round"
                      d="M12 8v5"
                    />

                    <circle
                      cx="12"
                      cy="16"
                      r=".8"
                      fill="currentColor"
                      stroke="none"
                    />
                  </svg>

                </div>

                <h3 className="mt-4 font-bold text-red-800">
                  Unable to Load Services
                </h3>

                <p className="mt-2 text-sm text-red-700">
                  {error}
                </p>

              </div>
            )}

            {/* No Services */}
            {!loading &&
              !error &&
              services.length === 0 && (
                <div className="rounded-xl border border-gray-200 bg-[#F4F7F9] p-10 text-center">

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#123B5D]/10 text-[#123B5D]">

                    <svg
                      className="h-7 w-7"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h6m-6 4h6m3 5H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z"
                      />

                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 3v5h5"
                      />
                    </svg>

                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#123B5D]">
                    No Services Available
                  </h3>

                  <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-gray-500">
                    There are currently no active citizen
                    services available. Please check again later.
                  </p>

                </div>
              )}

            {/* Services Grid */}
            {!loading &&
              !error &&
              services.length > 0 && (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="group flex h-[360px] flex-col rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C] hover:shadow-lg"
                    >

                      {/* Service Icon */}
                      <div className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white transition duration-300 group-hover:bg-[#D4A72C]">
                        ✓
                      </div>

                      {/* Category */}
                      <p className="mb-2 truncate text-xs font-bold uppercase tracking-wider text-[#D4A72C]">
                        {service.category}
                      </p>

                      {/* Title */}
                      <h3 className="line-clamp-2 min-h-[3.5rem] text-lg font-bold leading-snug text-[#123B5D]">
                        {getLocalizedTitle(service, language)}
                      </h3>

                      {/* Description */}
                      <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-relaxed text-gray-600">
                        {service.description}
                      </p>

                      {/* View More */}
                      <div className="mt-auto border-t border-gray-100 pt-4">
                        <Link
                          href={`/services/${service.id}`}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#D4A72C] transition hover:text-[#123B5D]"
                        >
                          View More

                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        </Link>
                      </div>

                    </div>
                  ))}

                </div>
              )}

          </div>
        </section>

        {/* Service Access */}
        <section className="border-y border-gray-200 bg-white py-20">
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
                Access City Services
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
                Choose the most convenient way to access
                government services and information.
              </p>

            </div>

            <div className="grid gap-8 md:grid-cols-2">

              <Link
                href="/services/online#online-services"
                className="group rounded-xl border-2 border-gray-200 bg-white p-8 shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C] hover:shadow-xl"
              >

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white transition duration-300 group-hover:bg-[#D4A72C]">
                  💻
                </div>

                <h3 className="text-2xl font-bold text-[#123B5D]">
                  Online Services
                </h3>

                <p className="mt-4 leading-relaxed text-gray-600">
                  Access digital government services, submit
                  applications, obtain information, and complete
                  selected services online without visiting a
                  service center.
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#D4A72C]">

                  <span>
                    Explore Online Services
                  </span>

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>

                </div>

              </Link>

              <Link
                href="/services/centers#service-centers"
                className="group rounded-xl border-2 border-gray-200 bg-white p-8 shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C] hover:shadow-xl"
              >

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white transition duration-300 group-hover:bg-[#D4A72C]">
                  📍
                </div>

                <h3 className="text-2xl font-bold text-[#123B5D]">
                  Service Centers
                </h3>

                <p className="mt-4 leading-relaxed text-gray-600">
                  Find service centers across Addis Ababa and
                  access information about available services,
                  locations, and citizen support.
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#D4A72C]">

                  <span>
                    Find Service Centers
                  </span>

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>

                </div>

              </Link>

            </div>

          </div>
        </section>

        {/* Service Information */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">

            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">

              <div>

                <div className="mb-4 flex items-center gap-3">

                  <div className="h-[2px] w-10 bg-[#D4A72C]" />

                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#123B5D]">
                    Service Information
                  </p>

                </div>

                <h2 className="text-3xl font-bold leading-tight text-[#123B5D] md:text-4xl">
                  Simple and Accessible

                  <span className="block text-[#D4A72C]">
                    Public Services
                  </span>
                </h2>

                <p className="mt-6 leading-relaxed text-gray-600">
                  The City Administration is committed to making
                  public services easier to understand and access.
                  Citizens can obtain information about requirements,
                  procedures, service locations, and available
                  digital services.
                </p>

                <p className="mt-4 leading-relaxed text-gray-600">
                  Before visiting a service center, citizens are
                  encouraged to review the relevant service
                  information and required documents.
                </p>

              </div>

              <div className="grid gap-5">

                <div className="rounded-xl border border-gray-200 bg-[#F4F7F9] p-6">

                  <div className="flex items-start gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#123B5D] font-bold text-white">
                      1
                    </div>

                    <div>

                      <h3 className="font-bold text-[#123B5D]">
                        Choose a Service
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        Identify the public service you need and
                        review the available information.
                      </p>

                    </div>

                  </div>

                </div>

                <div className="rounded-xl border border-gray-200 bg-[#F4F7F9] p-6">

                  <div className="flex items-start gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#123B5D] font-bold text-white">
                      2
                    </div>

                    <div>

                      <h3 className="font-bold text-[#123B5D]">
                        Review Requirements
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        Check the required documents, procedures,
                        and applicable service information.
                      </p>

                    </div>

                  </div>

                </div>

                <div className="rounded-xl border border-gray-200 bg-[#F4F7F9] p-6">

                  <div className="flex items-start gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#123B5D] font-bold text-white">
                      3
                    </div>

                    <div>

                      <h3 className="font-bold text-[#123B5D]">
                        Access the Service
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-gray-600">
                        Complete the service online or visit the
                        appropriate service center when required.
                      </p>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>
        </section>

        {/* Citizen CTA */}
        <section className="bg-white pb-20">
          <div className="mx-auto max-w-7xl px-6">

            <div className="rounded-2xl bg-[#123B5D] px-8 py-12 text-center shadow-lg md:px-12">

              <h2 className="text-3xl font-bold text-white md:text-4xl">
                Need Help With a City Service?
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-white/75">
                If you need additional information or assistance,
                contact the Addis Ababa City Administration through
                the citizen support channels.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">

                <Link
                  href="/contact#contact-information"
                  className="rounded-md bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-white transition duration-300 hover:bg-[#B98F20]"
                >
                  Contact Us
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

