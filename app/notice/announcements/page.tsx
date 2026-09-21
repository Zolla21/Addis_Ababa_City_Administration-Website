import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AnnouncementsPage() {
  return (
    <main className="min-h-screen bg-white">

      <Header />

      {/* City Image */}
      <section className="relative h-[550px] w-full overflow-hidden">

        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa City"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 flex h-full items-center">

          <div className="mx-auto w-full max-w-7xl px-6">

            <div className="max-w-3xl text-white">

              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
                Official Information
              </p>

              <h1 className="text-4xl font-bold md:text-5xl">
                Official Announcements
              </h1>

            </div>

          </div>

        </div>

      </section>

      {/* Introduction */}
      <section className="bg-[#F4F7F9] py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-3xl">

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              City Communications
            </p>

            <h2 className="mb-6 text-3xl font-bold text-[#123B5D] md:text-4xl">
              Official City Announcements
            </h2>

            <p className="text-lg leading-relaxed text-gray-600">
              Access official announcements and public communications
              from the Addis Ababa City Administration.
            </p>

          </div>

        </div>

      </section>

      {/* Announcements */}
      <section className="py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10">

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Latest Updates
            </p>

            <h2 className="text-3xl font-bold text-[#123B5D]">
              Latest Official Announcements
            </h2>

            <p className="mt-3 max-w-2xl text-gray-600">
              Official announcements and public communications
              published by the city administration will appear here.
            </p>

          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-10 text-center shadow-sm">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#F4F7F9] text-3xl">
              📰
            </div>

            <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
              No Announcements Available
            </h3>

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-gray-600">
              Official announcements will appear in this section when
              they are published by the Addis Ababa City Administration.
            </p>

          </div>

        </div>

      </section>

      {/* Communication Categories */}
      <section className="bg-[#F4F7F9] py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 text-center">

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Public Communication
            </p>

            <h2 className="text-3xl font-bold text-[#123B5D]">
              Stay Informed
            </h2>

          </div>

          <div className="grid gap-8 md:grid-cols-3">

            <div className="rounded-lg bg-white p-7 shadow-sm">

              <div className="mb-4 text-3xl">
                🏛️
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                City Administration
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Receive official information concerning activities,
                decisions, programs, and services of the city
                administration.
              </p>

            </div>

            <div className="rounded-lg bg-white p-7 shadow-sm">

              <div className="mb-4 text-3xl">
                📢
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Public Information
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Find important information intended for residents,
                businesses, organizations, and other stakeholders.
              </p>

            </div>

            <div className="rounded-lg bg-white p-7 shadow-sm">

              <div className="mb-4 text-3xl">
                🔔
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Important Updates
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Stay informed about important updates and official
                communications released by the administration.
              </p>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}