
"use client";

import Link from "next/link";
import { useSiteLanguage } from "./LanguageProvider";

const notices = [
  {
    title: "Public Notices",
    titleAm: "የህዝብ ማስታወቂያዎች",
    titleOr: "Beeksisota Ummataa",
    description:
      "Important information and official notices from Addis Ababa City Administration.",
    descriptionAm: "ከአዲስ አበባ ከተማ አስተዳደር የሚሰጡ አስፈላጊ መረጃዎችን እና ይፋዊ ማስታወቂያዎችን ያግኙ።",
    descriptionOr: "Odeeffannoo barbaachisaa fi beeksisota idilee Bulchiinsa Magaalaa Finfinneerraa argadhaa.",
    href: "/notice",
    icon: "📢",
  },
  {
    title: "Tenders",
    titleAm: "ጨረታዎች",
    titleOr: "Dorgommii Bittaa",
    description:
      "View current procurement opportunities and tender announcements.",
    descriptionAm: "ወቅታዊ የግዥ ዕድሎችን እና የጨረታ ማስታወቂያዎችን ይመልከቱ።",
    descriptionOr: "Carraawwan bittaa fi beeksisota dorgommii yeroo ammaa jiru ilaalaa.",
    href: "/notice/tenders",
    icon: "📋",
  },
  {
    title: "Vacancies",
    titleAm: "የሥራ ዕድሎች",
    titleOr: "Carraawwan Hojii",
    description:
      "Explore available employment opportunities and recruitment notices.",
    descriptionAm: "ያሉ የሥራ ዕድሎችን እና የቅጥር ማስታወቂያዎችን ይመልከቱ።",
    descriptionOr: "Carraawwan hojii fi beeksisota qacarrii jiran ilaalaa.",
    href: "/notice/vacancies",
    icon: "👥",
  },
  {
    title: "Official Announcements",
    titleAm: "ይፋዊ ማስታወቂያዎች",
    titleOr: "Beeksisota Idilee",
    description:
      "Read official announcements and important updates from the city.",
    descriptionAm: "የከተማውን ይፋዊ ማስታወቂያዎች እና አስፈላጊ ዝማኔዎችን ያንብቡ።",
    descriptionOr: "Beeksisota idilee fi odeeffannoo haaraa barbaachisaa magaalaa dubbisaa.",
    href: "/notice/announcements",
    icon: "📰",
  },
];

export default function ImportantNoticesSection() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  return (
    <section id="notices" className="scroll-mt-6 bg-[#123B5D] py-20">

      <div className="mx-auto max-w-7xl px-6">

        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div className="max-w-2xl">

            <div className="mb-4 flex items-center gap-3">

              <div className="h-px w-10 bg-[#D4A72C]" />

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                {oromo ? "Odeeffannoo Argadhaa" : amharic ? "መረጃ ያግኙ" : "Stay Informed"}
              </p>

            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              {oromo ? "Beeksisota Barbaachisoo" : amharic ? "አስፈላጊ ማስታወቂያዎች" : "Important Notices"}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-white/70">
              {oromo
                ? "Odeeffannoo uummataa, carraawwan bittaa, iddoowwan hojii duwwaa fi beeksisota idilee Bulchiinsa Magaalaa Finfinneerraa argadhaa."
                : amharic
                ? "ከአዲስ አበባ ከተማ አስተዳደር አስፈላጊ የህዝብ መረጃዎችን፣ የግዥ ዕድሎችን፣ የሥራ ክፍት ቦታዎችን እና ይፋዊ ማስታወቂያዎችን ያግኙ።"
                : "Find important public information, procurement opportunities, vacancies, and official announcements from Addis Ababa City Administration."}
            </p>

          </div>

          <Link
            href="/notice"
            className="inline-flex w-fit items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-bold text-white transition-all duration-300 hover:border-[#D4A72C] hover:bg-[#D4A72C] hover:text-white"
          >
            {oromo ? "Beeksisota Hunda Ilaalaa" : amharic ? "ሁሉንም ማስታወቂያዎች ይመልከቱ" : "View All Notices"}
            <span>→</span>
          </Link>

        </div>

        {/* Notice Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">

          {notices.map((notice) => (
            <Link
              key={notice.title}
              href={notice.href}
              className="group rounded-lg border border-white/10 bg-white/10 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
            >

              {/* Icon */}
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#D4A72C] text-xl text-white transition-all duration-300 group-hover:bg-[#123B5D]">
                {notice.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#123B5D]">
                {oromo ? notice.titleOr : amharic ? notice.titleAm : notice.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-relaxed text-white/65 transition-colors duration-300 group-hover:text-gray-600">
                {oromo ? notice.descriptionOr : amharic ? notice.descriptionAm : notice.description}
              </p>

              {/* Arrow */}
              <div className="mt-5 text-sm font-bold text-[#D4A72C] transition-transform duration-300 group-hover:translate-x-1">
                {oromo ? "Odeeffannoo Ilaalaa" : amharic ? "መረጃ ይመልከቱ" : "View Information"} →
              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}

