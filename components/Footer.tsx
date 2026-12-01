"use client";

import Link from "next/link";
import { useSiteLanguage } from "./LanguageProvider";

export default function Footer() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  return (
    <footer className="bg-[#123B5D] text-white">

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* City Administration */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              {oromo ? "Finfinnee" : amharic ? "አዲስ አበባ" : "Addis Ababa"}
            </h3>

            <p className="text-sm leading-relaxed text-white/75">
              {oromo
                ? "Weebsaayitii idilee Bulchiinsa Magaalaa Finfinnee. Odeeffannoo magaalaa, tajaajiloota uummataa, pirojektoota, oduu fi beeksisota barbaachisoo argadhaa."
                : amharic
                ? "የአዲስ አበባ ከተማ አስተዳደር ይፋዊ ድረ ገጽ። የከተማ መረጃዎችን፣ የህዝብ አገልግሎቶችን፣ ፕሮጀክቶችን፣ ዜናዎችን እና አስፈላጊ ማስታወቂያዎችን ያግኙ።"
                : "Official website of the Addis Ababa City Administration. Access city information, public services, projects, news, and important notices."}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              {oromo ? "Liinkiiwwan Saffisaa" : amharic ? "ፈጣን አገናኞች" : "Quick Links"}
            </h3>

            <div className="space-y-2 text-sm">

              <Link
                href="/"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                {oromo ? "Fuula Jalqabaa" : amharic ? "መነሻ" : "Home"}
              </Link>

              <Link
                href="/about"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                {oromo ? "Waa'ee Keenya" : amharic ? "ስለ እኛ" : "About Us"}
              </Link>

              <Link
                href="/services"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                {oromo ? "Tajaajiloota" : amharic ? "አገልግሎቶች" : "Services"}
              </Link>

              <Link
                href="/news"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                {oromo ? "Oduu" : amharic ? "ዜና" : "News"}
              </Link>

            </div>
          </div>

          {/* Important Links */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              {oromo ? "Liinkiiwwan Barbaachisoo" : amharic ? "አስፈላጊ አገናኞች" : "Important Links"}
            </h3>

            <div className="space-y-2 text-sm">

              <Link
                href="/notice"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                {oromo ? "Beeksisota Ummataa" : amharic ? "የህዝብ ማስታወቂያዎች" : "Public Notices"}
              </Link>

              <Link
                href="/notice/tenders"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                {oromo ? "Dorgommii Bittaa" : amharic ? "ጨረታዎች" : "Tenders"}
              </Link>

              <Link
                href="/notice/vacancies"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                {oromo ? "Carraawwan Hojii" : amharic ? "የሥራ ዕድሎች" : "Vacancies"}
              </Link>

              <Link
                href="/contact"
                className="block text-white/75 transition hover:text-[#D4A72C]"
              >
                {oromo ? "Nu Quunnamaa" : amharic ? "ያግኙን" : "Contact"}
              </Link>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              {oromo ? "Nu Quunnamaa" : amharic ? "ያግኙን" : "Contact Us"}
            </h3>

            <div className="space-y-3 text-sm text-white/75">

              <p>
                {oromo ? "Finfinnee, Itoophiyaa" : amharic ? "አዲስ አበባ፣ ኢትዮጵያ" : "Addis Ababa, Ethiopia"}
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
            © {new Date().getFullYear()} {oromo ? "Bulchiinsa Magaalaa Finfinnee. Mirgi hundi seeraan eegama." : amharic ? "የአዲስ አበባ ከተማ አስተዳደር። መብቱ በህግ የተጠበቀ ነው።" : "Addis Ababa City Administration. All rights reserved."}
          </p>

          <p>
            {oromo ? "Weebsaayitii Idilee Bulchiinsa Magaalaa" : amharic ? "ይፋዊ የከተማ አስተዳደር ድረ ገጽ" : "Official City Administration Website"}
          </p>

          <Link
            href="/developer"
            className="group inline-flex items-center justify-center gap-2 self-center rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white/80 transition duration-300 hover:-translate-y-0.5 hover:border-[#D4A72C] hover:bg-white/5 hover:text-[#F0C95E] md:self-auto"
          >
            Developer
            <span aria-hidden="true" className="text-[10px] transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </Link>

        </div>

      </div>

    </footer>
  );
}
