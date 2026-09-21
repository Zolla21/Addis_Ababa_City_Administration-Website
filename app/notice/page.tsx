
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NoticePage() {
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
                  Public Information
                </p>
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Public Notices
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Access official public notices, tenders, vacancies, and
                announcements from the Addis Ababa City Administration.
              </p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#123B5D]/30 to-transparent"></div>
      </section>

      {/* Introduction */}
      <section className="bg-[#F4F7F9] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#D4A72C]">
              Information Center
            </p>

            <h2 className="mb-6 text-3xl font-bold text-[#123B5D] md:text-4xl">
              Important Public Information
            </h2>

            <p className="text-lg leading-relaxed text-gray-600">
              Access official public notices, tenders, vacancies, and
              announcements from the Addis Ababa City Administration.
            </p>
          </div>
        </div>
      </section>

      {/* Notice Categories */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#D4A72C]">
              Information Center
            </p>

            <h2 className="text-3xl font-bold text-[#123B5D] md:text-4xl">
              Notices and Opportunities
            </h2>
          </div>

          <div
            aria-label="Notice categories"
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
          >
            {/* Public Notices */}
            <Link
              href="/notice"
              aria-label="View Public Notices — official notices and important public information"
              className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4A72C] focus:ring-offset-2"
            >
              <div
                aria-hidden="true"
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white transition duration-300 group-hover:bg-[#D4A72C]"
              >
                📢
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Public Notices
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Official notices and important information published for
                the public.
              </p>

              <span
                aria-hidden="true"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D4A72C] transition group-hover:text-[#123B5D]"
              >
                View Notices
                <span>→</span>
              </span>
            </Link>

            {/* Tenders */}
            <Link
              href="/notice/tenders"
              aria-label="View Tenders — procurement opportunities and official tender announcements"
              className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4A72C] focus:ring-offset-2"
            >
              <div
                aria-hidden="true"
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white transition duration-300 group-hover:bg-[#D4A72C]"
              >
                📄
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Tenders
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Procurement opportunities and official tender announcements.
              </p>

              <span
                aria-hidden="true"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D4A72C] transition group-hover:text-[#123B5D]"
              >
                View Tenders
                <span>→</span>
              </span>
            </Link>

            {/* Vacancies */}
            <Link
              href="/notice/vacancies"
              aria-label="View Vacancies — current employment opportunities and recruitment announcements"
              className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4A72C] focus:ring-offset-2"
            >
              <div
                aria-hidden="true"
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white transition duration-300 group-hover:bg-[#D4A72C]"
              >
                💼
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Vacancies
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Current employment opportunities and recruitment
                announcements.
              </p>

              <span
                aria-hidden="true"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D4A72C] transition group-hover:text-[#123B5D]"
              >
                View Vacancies
                <span>→</span>
              </span>
            </Link>

            {/* Official Announcements */}
            <Link
              href="/notice/announcements"
              aria-label="View Official Announcements — official announcements and public communications"
              className="group rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/50 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D4A72C] focus:ring-offset-2"
            >
              <div
                aria-hidden="true"
                className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white transition duration-300 group-hover:bg-[#D4A72C]"
              >
                📰
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Official Announcements
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Official announcements and public communications from the
                city administration.
              </p>

              <span
                aria-hidden="true"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#D4A72C] transition group-hover:text-[#123B5D]"
              >
                View Announcements
                <span>→</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="bg-[#F4F7F9] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm md:p-10">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#D4A72C]">
              Stay Connected
            </p>

            <h2 className="mb-4 text-2xl font-bold text-[#123B5D] md:text-3xl">
              Stay Informed
            </h2>

            <p className="max-w-3xl leading-relaxed text-gray-600">
              This section provides a central location for accessing
              important public information from the Addis Ababa City
              Administration. Residents and stakeholders can use these
              resources to stay informed about city activities,
              opportunities, and official communications.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
