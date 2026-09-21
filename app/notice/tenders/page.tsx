
"use client";

import Image from "next/image";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function TendersPage() {
  useEffect(() => {
    if (window.location.hash === "#tenders-content") {
      const scrollToContent = () => {
        const section = document.getElementById("tenders-content");

        if (section) {
          const position =
            section.getBoundingClientRect().top + window.scrollY;

          window.scrollTo({
            top: position,
            behavior: "instant",
          });

          window.history.replaceState(null, "", "/notice/tenders");
        }
      };

      requestAnimationFrame(scrollToContent);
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
                  Procurement Information
                </p>
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Tenders
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Explore official procurement opportunities, tender
                announcements, submission requirements, and procurement
                information from the Addis Ababa City Administration.
              </p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#123B5D]/30 to-transparent"></div>
      </section>

      {/* Introduction */}
      <section
        id="tenders-content"
        className="bg-[#F4F7F9] py-16 md:py-20"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-[2px] w-10 bg-[#D4A72C]"></div>

              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#123B5D]">
                Procurement Opportunities
              </p>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#123B5D] md:text-4xl">
              Latest Tender Information
            </h2>

            <p className="mt-5 text-base leading-relaxed text-gray-600 md:text-lg">
              View procurement opportunities, tender announcements,
              submission requirements, and other official procurement
              information from the Addis Ababa City Administration.
            </p>
          </div>
        </div>
      </section>

      {/* Tender Content */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
              Current Opportunities
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#123B5D] md:text-4xl">
              Tender Announcements
            </h2>
          </div>

          <div
            role="status"
            aria-live="polite"
            className="rounded-xl border border-dashed border-gray-300 bg-[#F4F7F9] px-6 py-16 text-center"
          >
            <div
              aria-hidden="true"
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-sm"
            >
              📄
            </div>

            <h3 className="text-2xl font-bold text-[#123B5D]">
              No Tender Announcements Available
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-gray-600">
              Tender announcements will appear here when they are officially
              published by the Addis Ababa City Administration.
            </p>
          </div>
        </div>
      </section>

      {/* Procurement Information */}
      <section className="bg-[#F4F7F9] py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
              Procurement Guidance
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-[#123B5D] md:text-4xl">
              Important Tender Information
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <article className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/50 hover:shadow-lg">
              <div
                aria-hidden="true"
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white transition duration-300 group-hover:bg-[#D4A72C]"
              >
                📋
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Tender Documents
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Access tender documents, specifications, terms, and other
                relevant procurement materials.
              </p>
            </article>

            <article className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/50 hover:shadow-lg">
              <div
                aria-hidden="true"
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white transition duration-300 group-hover:bg-[#D4A72C]"
              >
                ⏰
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Submission Deadlines
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Check the official submission deadlines and important dates
                associated with each tender opportunity.
              </p>
            </article>

            <article className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/50 hover:shadow-lg">
              <div
                aria-hidden="true"
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white transition duration-300 group-hover:bg-[#D4A72C]"
              >
                ℹ️
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Procurement Information
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Review official procurement information and requirements
                before submitting a tender.
              </p>
            </article>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

