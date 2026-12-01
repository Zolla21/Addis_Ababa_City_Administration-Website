
"use client";

import Link from "next/link";
import { useSiteLanguage } from "./LanguageProvider";

const quickLinks = [
  {
    title: "Online Services",
    titleAm: "የመስመር ላይ አገልግሎቶች",
    titleOr: "Tajaajiloota Toora Interneetii",
    description: "Access digital government services quickly and conveniently.",
    descriptionAm: "የመንግሥት ዲጂታል አገልግሎቶችን በፍጥነትና በቀላሉ ያግኙ።",
    descriptionOr: "Tajaajiloota dijitaalaa mootummaa saffisaa fi salphaa ta'een argadhaa.",
    href: "/services/online",
    icon: "💻",
  },
  {
    title: "Public Notices",
    titleAm: "የህዝብ ማስታወቂያዎች",
    titleOr: "Beeksisota Ummataa",
    description: "View important notices and official public information.",
    descriptionAm: "አስፈላጊ ማስታወቂያዎችን እና ይፋዊ የህዝብ መረጃዎችን ይመልከቱ።",
    descriptionOr: "Beeksisota barbaachisoo fi odeeffannoo uummataa idilee ilaalaa.",
    href: "/notice",
    icon: "📢",
  },
  {
    title: "Tenders",
    titleAm: "ጨረታዎች",
    titleOr: "Dorgommii Bittaa",
    description: "Find current procurement opportunities and tender notices.",
    descriptionAm: "ወቅታዊ የግዥ ዕድሎችን እና የጨረታ ማስታወቂያዎችን ያግኙ።",
    descriptionOr: "Carraawwan bittaa fi beeksisota dorgommii yeroo ammaa jiru argadhaa.",
    href: "/notice/tenders",
    icon: "📋",
  },
  {
    title: "Vacancies",
    titleAm: "የሥራ ዕድሎች",
    titleOr: "Carraawwan Hojii",
    description: "Explore current employment opportunities from the city.",
    descriptionAm: "ከከተማው የቀረቡ ወቅታዊ የሥራ ዕድሎችን ይመልከቱ።",
    descriptionOr: "Carraawwan hojii magaalaan dhiheessite ilaalaa.",
    href: "/notice/vacancies",
    icon: "👥",
  },
  {
    title: "Contact Us",
    titleAm: "ያግኙን",
    titleOr: "Nu Quunnamaa",
    description: "Get in touch with Addis Ababa City Administration.",
    descriptionAm: "ከአዲስ አበባ ከተማ አስተዳደር ጋር ይገናኙ።",
    descriptionOr: "Bulchiinsa Magaalaa Finfinnee waliin quunnamaa.",
    href: "/contact#contact-information",
    icon: "☎️",
  },
];

export default function QuickAccessSection() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  return (
    <section className="border-b border-gray-100 bg-white">

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid md:grid-cols-3 lg:grid-cols-5">

          {quickLinks.map((item, index) => (
            <Link
              key={item.title}
              href={item.href}
              className={`group flex min-h-[170px] flex-col justify-center border-gray-100 px-6 py-8 transition-all duration-300 hover:bg-[#F4F7F9] ${
                index !== quickLinks.length - 1
                  ? "border-b md:border-r"
                  : ""
              }`}
            >

              {/* Icon */}
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg bg-[#123B5D] text-lg text-white transition-all duration-300 group-hover:bg-[#D4A72C]">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-[#123B5D] transition-colors duration-300 group-hover:text-[#D4A72C]">
                {oromo ? item.titleOr : amharic ? item.titleAm : item.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                {oromo ? item.descriptionOr : amharic ? item.descriptionAm : item.description}
              </p>

              {/* Arrow */}
              <div className="mt-4 text-sm font-bold text-[#123B5D] transition-transform duration-300 group-hover:translate-x-1">
                →
              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}

