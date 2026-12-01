import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactRequestForm from "@/components/ContactRequestForm";

export default function ContactRequestPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <section className="relative h-[470px] w-full overflow-hidden">
        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa City"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/70 to-[#123B5D]/25"></div>

        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-6">

            <div className="max-w-3xl text-white">

              <Link
                href="/contact"
                className="mb-6 inline-flex items-center text-sm font-semibold text-white/80 transition hover:text-[#D4A72C]"
              >
                ← Back to Contact
              </Link>

              <div className="mb-4 flex items-center gap-3">
                <div className="h-[2px] w-12 bg-[#D4A72C]"></div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Citizen Communication Center
                </p>
              </div>

              <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
                Submit a Request
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Submit your service request, complaint,
                feedback, official communication, meeting
                request, partnership request, or other
                inquiry directly to the Addis Ababa City
                Administration.
              </p>

            </div>
          </div>
        </div>
      </section>

      {/* Request Process */}
      <section className="border-b border-gray-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid gap-6 md:grid-cols-3">

            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#071F33] font-bold text-white">
                1
              </div>

              <div>
                <h3 className="font-bold text-[#071F33]">
                  Submit
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  Complete the request form with accurate
                  information.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D4A72C] font-bold text-white">
                2
              </div>

              <div>
                <h3 className="font-bold text-[#071F33]">
                  Review
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  The responsible office reviews and
                  processes your request.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#071F33] font-bold text-white">
                3
              </div>

              <div>
                <h3 className="font-bold text-[#071F33]">
                  Response
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  You receive a response through your
                  preferred communication method.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Request Form */}
      <ContactRequestForm />

      {/* Bottom CTA */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-6 text-center">

          <h2 className="text-2xl font-bold text-[#071F33] md:text-3xl">
            Need General Contact Information?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-600">
            For phone numbers, email information,
            communication team details, and office
            location, return to our main Contact Us page.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex rounded-md border border-[#071F33] px-6 py-3 font-semibold text-[#071F33] transition hover:bg-[#071F33] hover:text-white"
          >
            Back to Contact Us
          </Link>

        </div>
      </section>

      <Footer />
    </main>
  );
}