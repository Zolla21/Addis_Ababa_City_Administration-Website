
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getLocalizedTitle, useSiteLanguage } from "./LanguageProvider";

type Service = {
  id: number;
  title: string;
  titleAmharic?: string | null;
  titleOromo?: string | null;
  description: string;
  category: string;
  status: string;
};

const defaultServices: Service[] = [
  {
    id: 101,
    title: "Civil Registration",
    description:
      "Access essential civil registration services, including birth, marriage, and other official registration services.",
    category: "Citizen Services",
    status: "AVAILABLE",
  },
  {
    id: 102,
    title: "Land and Property",
    description:
      "Access information and services related to land administration, property registration, and urban land management.",
    category: "Land Services",
    status: "AVAILABLE",
  },
  {
    id: 103,
    title: "Business Services",
    description:
      "Access business registration, licensing, permits, and other services that support businesses in Addis Ababa.",
    category: "Business Services",
    status: "AVAILABLE",
  },
  {
    id: 104,
    title: "Construction Permits",
    description:
      "Find information about construction permits, approvals, requirements, and related urban development services.",
    category: "Urban Development",
    status: "AVAILABLE",
  },
  {
    id: 105,
    title: "Tax and Revenue",
    description:
      "Access tax registration, payment information, revenue services, and other related public services.",
    category: "Revenue Services",
    status: "AVAILABLE",
  },
  {
    id: 106,
    title: "Health Services",
    description:
      "Find information about public health services, health facilities, programs, and citizen support.",
    category: "Health Services",
    status: "AVAILABLE",
  },
  {
    id: 107,
    title: "Education Services",
    description:
      "Access information about education services, schools, educational programs, and related city services.",
    category: "Education Services",
    status: "AVAILABLE",
  },
  {
    id: 108,
    title: "Transport Services",
    description:
      "Access information about transportation services, mobility programs, permits, and city transport facilities.",
    category: "Transport Services",
    status: "AVAILABLE",
  },
];

const amharicServiceText: Record<string, { title: string; category: string; description: string }> = {
  "Civil Registration": { title: "የሲቪል ምዝገባ", category: "የዜጎች አገልግሎቶች", description: "የልደት፣ የጋብቻ እና ሌሎች ኦፊሴላዊ የሲቪል ምዝገባ አገልግሎቶችን ያግኙ።" },
  "Land and Property": { title: "መሬት እና ንብረት", category: "የመሬት አገልግሎቶች", description: "ከመሬት አስተዳደር፣ ከንብረት ምዝገባ እና ከከተማ መሬት አጠቃቀም ጋር የተያያዙ መረጃዎችን እና አገልግሎቶችን ያግኙ።" },
  "Business Services": { title: "የንግድ አገልግሎቶች", category: "የንግድ አገልግሎቶች", description: "በአዲስ አበባ ንግድን የሚደግፉ የንግድ ምዝገባ፣ ፈቃድ እና ሌሎች አገልግሎቶችን ያግኙ።" },
  "Construction Permits": { title: "የግንባታ ፈቃዶች", category: "የከተማ ልማት", description: "ስለ ግንባታ ፈቃዶች፣ ማጽደቂያዎች፣ መስፈርቶች እና ተዛማጅ የከተማ ልማት አገልግሎቶች መረጃ ያግኙ።" },
  "Tax and Revenue": { title: "ግብር እና ገቢ", category: "የገቢ አገልግሎቶች", description: "የግብር ምዝገባ፣ የክፍያ መረጃዎች፣ የገቢ አገልግሎቶች እና ተዛማጅ መረጃዎችን ያግኙ።" },
  "Health Services": { title: "የጤና አገልግሎቶች", category: "የጤና አገልግሎቶች", description: "ስለ የህዝብ ጤና አገልግሎቶች፣ የጤና ተቋማት፣ ፕሮግራሞች እና የዜጎች ድጋፍ መረጃ ያግኙ።" },
  "Education Services": { title: "የትምህርት አገልግሎቶች", category: "የትምህርት አገልግሎቶች", description: "ስለ ትምህርት አገልግሎቶች፣ ትምህርት ቤቶች፣ ፕሮግራሞች እና ተዛማጅ የከተማ አገልግሎቶች መረጃ ያግኙ።" },
  "Transport Services": { title: "የትራንስፖርት አገልግሎቶች", category: "የትራንስፖርት አገልግሎቶች", description: "ስለ ትራንስፖርት አገልግሎቶች፣ የእንቅስቃሴ ፕሮግራሞች፣ ፈቃዶች እና የከተማ ትራንስፖርት ተቋማት መረጃ ያግኙ።" },
};

const oromoServiceTitles: Record<string, string> = {
  "Civil Registration": "Galmee Sivilii",
  "Land and Property": "Tajaajiloota Lafa fi Qabeenyaa",
  "Business Services": "Tajaajiloota Daldalaa",
  "Construction Permits": "Hayyama Ijaarsaa",
  "Tax and Revenue": "Gibira fi Galii",
  "Health Services": "Tajaajiloota Fayyaa",
  "Education Services": "Tajaajiloota Barnootaa",
  "Transport Services": "Tajaajiloota Geejjibaa",
};

export default function ServicesSection() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  const [services, setServices] = useState<Service[]>(defaultServices);

  useEffect(() => {
    async function loadServices() {
      try {
        const response = await fetch("/api/public/services", {
          cache: "no-store",
        });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        if (
          data.success &&
          Array.isArray(data.services) &&
          data.services.length > 0
        ) {
          setServices(data.services);
        }
      } catch (error) {
        console.error("Failed to load services:", error);
      }
    }

    loadServices();
  }, []);

  return (
    <section id="services" className="scroll-mt-6 bg-[#F4F7F9] py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#D4A72C]" />

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              {oromo ? "Tajaajiloota Lammiilee" : amharic ? "የዜጎች አገልግሎቶች" : "Citizen Services"}
            </p>

            <div className="h-px w-10 bg-[#D4A72C]" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#123B5D] md:text-4xl">
            {oromo ? "Tajaajiloota Lammiilee Keenyaaf" : amharic ? "ለዜጎቻችን የሚሰጡ አገልግሎቶች" : "Services for Our Citizens"}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            {oromo
              ? "Tajaajiloota barbaachisoo Bulchiinsa Magaalaa Finfinneetiin dhihaatan karaa salphaa fi lammiilee irratti xiyyeeffatuun argadhaa."
              : amharic
              ? "በአዲስ አበባ ከተማ አስተዳደር የሚሰጡ አስፈላጊ አገልግሎቶችን በቀላልና በዜጎች ላይ ባተኮሩ መንገዶች ያግኙ።"
              : "Access essential services provided by the Addis Ababa City Administration through convenient and citizen-focused service channels."}
          </p>

        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="group relative flex h-[330px] flex-col overflow-hidden rounded-lg border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A72C] hover:shadow-xl"
            >

              {/* Top Accent */}
              <div className="absolute left-0 top-0 h-1 w-full bg-[#D4A72C] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Icon */}
              <div className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white shadow-sm transition-all duration-300 group-hover:bg-[#D4A72C]">
                🏛️
              </div>

              {/* Category */}
              <p className="mb-2 truncate text-[11px] font-bold uppercase tracking-[0.15em] text-[#D4A72C]">
                {amharic ? amharicServiceText[service.title]?.category ?? service.category : service.category}
              </p>

              {/* Title */}
              <h3 className="line-clamp-2 min-h-[3.5rem] text-lg font-bold leading-snug text-[#123B5D]">
                {oromo
                  ? service.titleOromo || oromoServiceTitles[service.title] || service.title
                  : amharic
                    ? (service.titleAmharic && !/[?\uFFFD]{2,}/u.test(service.titleAmharic)
                        ? service.titleAmharic
                        : amharicServiceText[service.title]?.title || service.title)
                    : getLocalizedTitle(service, language)}
              </h3>

              {/* Short Description */}
              <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-relaxed text-gray-600">
                {amharic ? amharicServiceText[service.title]?.description ?? service.description : service.description}
              </p>

              {/* Bottom Information */}
              <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">

                <div className="flex items-center gap-2">

                  <span
                    className={`h-2 w-2 rounded-full ${
                      service.status.toUpperCase() === "ACTIVE" ||
                      service.status.toUpperCase() === "AVAILABLE"
                        ? "bg-green-600"
                        : "bg-gray-400"
                    }`}
                  />

                  <span className="text-xs font-medium text-gray-500">
                  {oromo ? "Hojii Irra Jira" : amharic ? "ንቁ" : service.status}
                  </span>

                </div>

                {/* View More */}
                <span className="text-sm font-bold text-[#123B5D] transition-transform duration-300 group-hover:translate-x-1">
                  {oromo ? "Dabalata Ilaalaa" : amharic ? "ተጨማሪ ይመልከቱ" : "View More"} →
                </span>

              </div>

            </Link>
          ))}

        </div>

        {/* View All Services */}
        <div className="mt-10 text-center">

          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-md border-2 border-[#123B5D] px-6 py-3 text-sm font-bold text-[#123B5D] transition-all duration-300 hover:bg-[#123B5D] hover:text-white"
          >
            {oromo ? "Tajaajiloota Hunda Ilaalaa" : amharic ? "ሁሉንም አገልግሎቶች ይመልከቱ" : "View All Services"}
            <span>→</span>
          </Link>

        </div>

      </div>
    </section>
  );
}

