
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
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

export default function ServiceDetailPage() {
  const { language } = useSiteLanguage();
  const params = useParams();
  const id = params.id;

  const [service, setService] = useState<CitizenService | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadService = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/public/services", { cache: "no-store" });
        const data = await response.json();

        if (!response.ok) {
          setError(
            data.message || "Unable to load service information."
          );
          return;
        }

        const foundService = (data.services || []).find(
          (item: CitizenService) =>
            item.id.toString() === id
        );

        if (!foundService) {
          setError("The requested service could not be found.");
          return;
        }

        if (foundService.status !== "ACTIVE") {
          setError("This service is currently unavailable.");
          return;
        }

        setService(foundService);
      } catch (error) {
        console.error(
          "SERVICE DETAIL ERROR:",
          error
        );

        setError(
          "Unable to load service information at this time."
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadService();
    }
  }, [id]);

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[420px] w-full overflow-hidden">
        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa City"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/75 to-[#123B5D]/30" />

        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="max-w-4xl text-white">

              <div className="mb-5 flex items-center gap-3">
                <div className="h-[2px] w-12 bg-[#D4A72C]" />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Citizen Service
                </p>
              </div>

              {service && (
                <>
                  <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                    {getLocalizedTitle(service, language)}
                  </h1>

                  <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-white/75">
                    {service.category}
                  </p>
                </>
              )}

            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#123B5D]/30 to-transparent" />
      </section>

      {/* Content */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6">

          {/* Loading */}
          {loading && (
            <div className="flex min-h-[300px] items-center justify-center">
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

                Loading service information...

              </div>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">

                <svg
                  className="h-7 w-7"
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

              <h2 className="mt-5 text-xl font-bold text-red-800">
                Service Not Available
              </h2>

              <p className="mt-2 text-sm text-red-700">
                {error}
              </p>

              <Link
                href="/services"
                className="mt-6 inline-flex rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#D4A72C]"
              >
                Back to Services
              </Link>

            </div>
          )}

          {/* Service Information */}
          {!loading && !error && service && (
            <div>

              <div className="mb-8">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#123B5D] transition hover:text-[#D4A72C]"
                >
                  <span>←</span>
                  Back to Services
                </Link>
              </div>

              <article className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm md:p-12">

                <div className="mb-8 flex items-center gap-4 border-b border-gray-200 pb-6">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#123B5D] text-2xl text-white">
                    ✓
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#D4A72C]">
                      {service.category}
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-[#123B5D] md:text-3xl">
                      {getLocalizedTitle(service, language)}
                    </h2>
                  </div>

                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#123B5D]">
                    Service Description
                  </h3>

                  <div className="mt-5 whitespace-pre-line text-base leading-8 text-gray-600">
                    {service.description}
                  </div>
                </div>

              </article>

              <div className="mt-8 rounded-2xl bg-[#F4F7F9] p-8">

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Need Additional Information?
                </h3>

                <p className="mt-3 leading-relaxed text-gray-600">
                  If you need additional information or assistance
                  regarding this service, please contact the Addis
                  Ababa City Administration.
                </p>

                <div className="mt-6 flex flex-wrap gap-4">

                  <Link
                    href="/contact#contact-information"
                    className="rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#D4A72C]"
                  >
                    Contact Us
                  </Link>

                  <Link
                    href="/services"
                    className="rounded-md border border-[#123B5D] px-6 py-3 text-sm font-bold text-[#123B5D] transition hover:bg-[#123B5D] hover:text-white"
                  >
                    All Services
                  </Link>

                </div>

              </div>

            </div>
          )}

        </div>
      </section>

      <Footer />
    </main>
  );
}

