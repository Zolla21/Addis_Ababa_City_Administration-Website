
"use client";

import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";

export default function VacanciesPage() {
  useEffect(() => {
    if (window.location.hash === "#vacancies-content") {
      const element = document.getElementById("vacancies-content");

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        window.history.replaceState(
          null,
          "",
          window.location.pathname
        );
      }
    }
  }, []);

  return (
    <main className="min-h-screen bg-white">

      <Header />

      {/* Hero */}
      <section className="relative h-[560px] w-full overflow-hidden">

        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa City"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/65 to-[#123B5D]/20"></div>

        <div className="relative z-10 flex h-full items-center">

          <div className="mx-auto w-full max-w-7xl px-6">

            <div className="max-w-3xl text-white">

              <div className="mb-5 flex items-center gap-3">

                <div className="h-[2px] w-12 bg-[#D4A72C]"></div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Employment Opportunities
                </p>

              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Vacancies
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Explore official employment opportunities, vacancy
                announcements, application requirements, and career
                opportunities from the Addis Ababa City Administration.
              </p>

            </div>

          </div>

        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#123B5D]/30 to-transparent"></div>

      </section>

      {/* Introduction */}
      <section className="bg-[#F4F7F9] py-14">

        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Career Opportunities
            </p>

            <h2 className="mb-5 text-3xl font-bold text-[#123B5D] md:text-4xl">
              Employment Opportunities
            </h2>

            <p className="text-lg leading-relaxed text-gray-600">
              Explore employment opportunities and recruitment
              announcements published by the Addis Ababa City
              Administration.
            </p>

          </div>

        </div>

      </section>

      {/* Vacancy Listings */}
      <section
        id="vacancies-content"
        className="scroll-mt-24 py-14"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-8">

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Current Opportunities
            </p>

            <h2 className="text-3xl font-bold text-[#123B5D]">
              Current Vacancies
            </h2>

          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-10 text-center shadow-sm">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F7F9] text-3xl">
              💼
            </div>

            <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
              No Current Vacancies
            </h3>

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-gray-600">
              New employment opportunities will appear here when
              vacancies are officially published by the Addis Ababa
              City Administration.
            </p>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}

