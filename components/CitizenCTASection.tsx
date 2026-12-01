"use client";

import Link from "next/link";
import { useSiteLanguage } from "./LanguageProvider";

export default function CitizenCTASection() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  return (
    <section id="contact" className="scroll-mt-6 bg-white py-20">

      <div className="mx-auto max-w-7xl px-6">

        <div className="relative overflow-hidden rounded-2xl bg-[#123B5D] px-8 py-12 shadow-xl md:px-12 md:py-14">

          {/* Decorative Elements */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-[#D4A72C]/20" />

          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1fr_auto]">

            {/* Content */}
            <div className="max-w-3xl">

              <div className="mb-4 flex items-center gap-3">

                <div className="h-px w-10 bg-[#D4A72C]" />

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  {oromo ? "Lammiilee Dursa" : amharic ? "ዜጋ ቅድሚያ" : "Citizen First"}
                </p>

              </div>

              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white md:text-4xl">
                {oromo ? "Magaalaa Keessan Waliin Wal Quunnamaa" : amharic ? "ከከተማዎ ጋር ይገናኙ" : "Connect With Your City"}
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                {oromo
                  ? "Tajaajiloota mootummaa argadhaa, odeeffannoo barbaachisaa barbaadaa, akkasumas tajaajiloota dijitaalaa lammiilee irratti xiyyeeffatan keenya fayyadamuun Bulchiinsa Magaalaa Finfinnee waliin wal quunnamaa."
                  : amharic
                  ? "የመንግሥት አገልግሎቶችን ያግኙ፣ አስፈላጊ መረጃዎችን ይፈልጉ እና በዜጎች ላይ ባተኮሩ ዲጂታል አገልግሎቶቻችን ከአዲስ አበባ ከተማ አስተዳደር ጋር ይገናኙ።"
                  : "Access government services, find important information, and connect with Addis Ababa City Administration through our citizen-focused digital services."}
              </p>

              {/* Highlights */}
              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">

                <div className="flex items-center gap-2 text-sm text-white/80">
                  <span className="text-[#D4A72C]">✓</span>
                  {oromo ? "Tajaajiloota Dijitaalaa" : amharic ? "ዲጂታል አገልግሎቶች" : "Digital Services"}
                </div>

                <div className="flex items-center gap-2 text-sm text-white/80">
                  <span className="text-[#D4A72C]">✓</span>
                  {oromo ? "Odeeffannoo Ummataa" : amharic ? "የህዝብ መረጃ" : "Public Information"}
                </div>

                <div className="flex items-center gap-2 text-sm text-white/80">
                  <span className="text-[#D4A72C]">✓</span>
                  {oromo ? "Deeggarsa Lammiilee" : amharic ? "የዜጎች ድጋፍ" : "Citizen Support"}
                </div>

              </div>

            </div>

            {/* Actions */}
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">

              <Link
                href="/services"
                className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-md bg-[#D4A72C] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B98F20] hover:shadow-xl"
              >
                {oromo ? "Tajaajiloota Ilaalaa" : amharic ? "አገልግሎቶችን ይመልከቱ" : "Explore Services"}
                <span>→</span>
              </Link>

              <Link
                href="/contact#contact-information"
                className="inline-flex min-w-[180px] items-center justify-center gap-2 rounded-md border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-[#123B5D]"
              >
                {oromo ? "Nu Quunnamaa" : amharic ? "ያግኙን" : "Contact Us"}
                <span>→</span>
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}
