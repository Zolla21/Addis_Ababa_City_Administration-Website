
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PressReleasesPage() {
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
                News and Information
              </p>

              <h1 className="text-4xl font-bold md:text-5xl">
                Press Releases
              </h1>

            </div>

          </div>

        </div>

      </section>

      {/* Introduction */}
      <section className="bg-[#F4F7F9] py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="max-w-4xl">

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Official Communication
            </p>

            <h2 className="mb-6 text-3xl font-bold text-[#123B5D] md:text-4xl">
              Official Press Releases
            </h2>

            <p className="text-lg leading-relaxed text-gray-600">
              Access official statements, media releases, institutional
              updates, and other public communications issued by the
              Addis Ababa City Administration.
            </p>

          </div>

        </div>

      </section>

      {/* Press Release Categories */}
      <section className="py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10">

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Communication
            </p>

            <h2 className="text-3xl font-bold text-[#123B5D] md:text-4xl">
              Press Release Categories
            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-lg border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white">
                📰
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Official Statements
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Official statements and communications concerning
                important city administration matters.
              </p>

            </div>

            <div className="rounded-lg border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white">
                🏛️
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Administration Updates
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Updates about city administration activities, programs,
                initiatives, and institutional developments.
              </p>

            </div>

            <div className="rounded-lg border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white">
                📊
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Development Updates
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Public communications about development activities,
                projects, programs, and city initiatives.
              </p>

            </div>

            <div className="rounded-lg border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-[#123B5D] text-2xl text-white">
                📣
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#123B5D]">
                Media Information
              </h3>

              <p className="text-sm leading-relaxed text-gray-600">
                Information prepared for media organizations,
                journalists, partners, and the general public.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Latest Press Releases */}
      <section className="bg-[#F4F7F9] py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 text-center">

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
              Media Center
            </p>

            <h2 className="text-3xl font-bold text-[#123B5D] md:text-4xl">
              Latest Press Releases
            </h2>

          </div>

          <div className="rounded-lg border border-gray-200 bg-white p-10 text-center shadow-sm">

            <div className="mb-4 text-5xl">
              📰
            </div>

            <h3 className="mb-3 text-2xl font-bold text-[#123B5D]">
              No Press Releases Available
            </h3>

            <p className="mx-auto max-w-2xl text-gray-600">
              Official press releases will be published here as they
              become available.
            </p>

          </div>

        </div>

      </section>

      {/* Media Information */}
      <section className="py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-lg bg-[#123B5D] px-8 py-12 text-white">

            <div className="max-w-3xl">

              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#D4A72C]">
                Media and Public Information
              </p>

              <h2 className="mb-5 text-3xl font-bold">
                Access Official City Communications
              </h2>

              <p className="leading-relaxed text-white/80">
                This section provides a central location for official
                communications and public information issued by the
                city administration. Check regularly for new updates
                and official statements.
              </p>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}
