import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#123B5D] text-white">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* City Administration */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              Addis Ababa
            </h3>

            <p className="text-sm leading-relaxed text-white/75">
              Official website of the Addis Ababa City Administration.
              Access city information, public services, projects,
              news, and important notices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              Quick Links
            </h3>

            <div className="space-y-2 text-sm">

              <Link
                href="/"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                Home
              </Link>

              <Link
                href="/about"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                About Us
              </Link>

              <Link
                href="/services"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                Services
              </Link>

              <Link
                href="/news"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                News
              </Link>

            </div>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              Important Links
            </h3>

            <div className="space-y-2 text-sm">

              <Link
                href="/notice"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                Public Notices
              </Link>

              <Link
                href="/notice/tenders"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                Tenders
              </Link>

              <Link
                href="/notice/vacancies"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                Vacancies
              </Link>

              <Link
                href="/contact"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                Contact
              </Link>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              Contact Us
            </h3>

            <div className="space-y-3 text-sm text-white/75">

              <p>
                Addis Ababa, Ethiopia
              </p>

              <p>
                ☎ +251 XXX XXX XXX
              </p>

              <p>
                ✉ info@addisababa.gov.et
              </p>

            </div>
          </div>

        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">

        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-center text-sm text-white/70 md:flex-row md:items-center md:justify-between md:text-left">

          <p>
            © {new Date().getFullYear()} Addis Ababa City Administration.
            All rights reserved.
          </p>

          <p>
            Official City Administration Website
          </p>

        </div>

      </div>

    </footer>
  );
}