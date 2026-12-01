
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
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
                  Addis Ababa City Administration
                </p>
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Contact Us
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Connect with the Addis Ababa City Administration
                for information, official communication,
                assistance, feedback, complaints, and other
                inquiries.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact/request"
                  className="rounded-md bg-[#D4A72C] px-6 py-3 font-semibold text-white shadow-lg transition duration-200 hover:bg-[#B98F20]"
                >
                  Submit a Request
                </Link>

                <a
                  href="#contact-information"
                  className="rounded-md border border-white/70 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition duration-200 hover:bg-white hover:text-[#123B5D]"
                >
                  Contact Information
                </a>
              </div>

            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#123B5D]/35 to-transparent"></div>
      </section>

      {/* Introduction */}
      <section className="border-b border-gray-100 bg-[#F4F7F9] py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-4 flex items-center justify-center gap-3">
              <div className="h-[2px] w-10 bg-[#D4A72C]"></div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                Citizen and Institutional Communication
              </p>

              <div className="h-[2px] w-10 bg-[#D4A72C]"></div>
            </div>

            <h2 className="mb-5 text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              We Are Here to Help
            </h2>

            <p className="text-base leading-relaxed text-gray-600 md:text-lg">
              Citizens, government offices, organizations,
              academic institutions, businesses, and other
              partners can connect with the Addis Ababa City
              Administration through our official communication
              channels.
            </p>

          </div>
        </div>
      </section>

      {/* Leadership and Contact Persons */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6">

          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Contact Persons
            </p>

            <h2 className="text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              Meet Our Contact Team
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#D4A72C]"></div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">

            {/* Manager */}
            <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="relative h-[400px] w-full overflow-hidden bg-[#F4F7F9]">
                <Image
                  src="/images/manager.jpg"
                  alt="Manager"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain object-center"
                />

                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#123B5D]/80 to-transparent"></div>
              </div>

              <div className="p-7 text-center">

                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Manager
                </p>

                <h3 className="text-2xl font-bold text-[#123B5D]">
                  Manager
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Addis Ababa City Administration
                </p>

              </div>
            </div>

            {/* Officer */}
            <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="relative h-[400px] w-full overflow-hidden bg-[#F4F7F9]">
                <Image
                  src="/images/officer.jpg"
                  alt="Officer"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain object-center"
                />

                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#123B5D]/80 to-transparent"></div>
              </div>

              <div className="p-7 text-center">

                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Officer
                </p>

                <h3 className="text-2xl font-bold text-[#123B5D]">
                  Officer
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Addis Ababa City Administration
                </p>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section
        id="contact-information"
        className="bg-[#F4F7F9] py-16"
      >
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Get In Touch
            </p>

            <h2 className="text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              Contact Information
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#D4A72C]"></div>
          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {/* Phone */}
            <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="absolute left-0 top-0 h-1 w-full bg-[#123B5D] transition-colors duration-300 group-hover:bg-[#D4A72C]"></div>

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123B5D] text-2xl text-white shadow-md transition-all duration-300 group-hover:rounded-full group-hover:bg-[#D4A72C]">
                ☎
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#123B5D]">
                Phone
              </h3>

              <p className="mb-4 text-sm text-gray-500">
                Main Contact Line
              </p>

              <p className="font-semibold text-[#123B5D]">
                +251 XXX XXX XXX
              </p>

            </div>

            {/* Email */}
            <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="absolute left-0 top-0 h-1 w-full bg-[#D4A72C]"></div>

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123B5D] text-2xl text-white shadow-md transition-all duration-300 group-hover:rounded-full group-hover:bg-[#D4A72C]">
                ✉
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#123B5D]">
                Email
              </h3>

              <p className="mb-4 text-sm text-gray-500">
                General Inquiries
              </p>

              <a
                href="mailto:info@addisababa.gov.et"
                className="break-all font-semibold text-[#123B5D] transition hover:text-[#D4A72C]"
              >
                info@addisababa.gov.et
              </a>

            </div>

            {/* Office */}
            <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="absolute left-0 top-0 h-1 w-full bg-[#123B5D] transition-colors duration-300 group-hover:bg-[#D4A72C]"></div>

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123B5D] text-2xl text-white shadow-md transition-all duration-300 group-hover:rounded-full group-hover:bg-[#D4A72C]">
                🏢
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#123B5D]">
                City Administration
              </h3>

              <p className="mb-4 text-sm text-gray-500">
                Main Administrative Office
              </p>

              <p className="font-semibold text-[#123B5D]">
                Addis Ababa, Ethiopia
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* Request CTA */}
      <section className="bg-[#123B5D] py-16">
        <div className="mx-auto max-w-4xl px-6 text-center text-white">

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
            Citizen and Institutional Support
          </p>

          <h2 className="text-3xl font-extrabold md:text-4xl">
            Need to Submit a Request?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75">
            Use our dedicated request center to submit
            service requests, complaints, feedback,
            official communication, meeting requests,
            partnership requests, and other inquiries.
          </p>

          <Link
            href="/contact/request"
            className="mt-8 inline-flex rounded-lg bg-[#D4A72C] px-8 py-3.5 font-semibold text-white shadow-lg transition duration-200 hover:bg-[#B98F20]"
          >
            Submit a Request
          </Link>

        </div>
      </section>

      {/* Location */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 text-center">

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Our Location
            </p>

            <h2 className="text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              Addis Ababa City Administration
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#D4A72C]"></div>

          </div>

          <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-[#F4F7F9] shadow-lg">

            <div className="absolute inset-0 opacity-10">
              <div className="h-full w-full bg-[radial-gradient(circle_at_center,#123B5D_1px,transparent_1px)] [background-size:24px_24px]"></div>
            </div>

            <div className="relative flex min-h-[260px] items-center justify-center">

              <div className="text-center">

                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#123B5D] text-4xl text-white shadow-xl">
                  📍
                </div>

                <h3 className="mb-2 text-2xl font-bold text-[#123B5D]">
                  Addis Ababa, Ethiopia
                </h3>

                <p className="text-sm text-gray-600">
                  Official location information will be
                  provided here.
                </p>

              </div>

            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}

