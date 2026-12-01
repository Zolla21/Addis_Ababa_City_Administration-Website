
"use client";

import Image from "next/image";
import Link from "next/link";
import { useSiteLanguage } from "./LanguageProvider";

export default function Hero() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  return (
    <section id="home" className="relative min-h-[590px] w-full overflow-hidden bg-[#071F33] sm:min-h-[640px] lg:min-h-[690px]">

      {/* Background Image */}
      <Image
        src="/images/addis-ababa-city.jpg"
        alt={oromo ? "Magaalaa Finfinnee" : amharic ? "አዲስ አበባ ከተማ" : "Addis Ababa City"}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Professional Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/95 via-[#123B5D]/75 to-[#123B5D]/25"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/60 via-transparent to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center">

        <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-10">

          <div className="max-w-3xl text-white">

            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">

              <div className="h-[2px] w-12 bg-[#D4A72C]"></div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8BD49] sm:text-sm">
                {oromo ? "Onnee Itoophiyaa" : amharic ? "የኢትዮጵያ ልብ" : "The heart of Ethiopia"}
              </p>

            </div>

            {/* Main Heading */}
            <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              {oromo ? "Magaalaa fooyya'aa" : amharic ? "የተሻለ ከተማ" : "Building a Better"}
              <span className="block text-[#D4A72C]">
                {oromo ? "Waliin haa ijaarru." : amharic ? "አብረን እንገንባ።" : "City Together."}
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
              {oromo
                ? "Baga gara weebsaayitii mootummaa Bulchiinsa Magaalaa Finfinnee dhuftan. Tajaajiloota magaalaa, odeeffannoo, pirojektoota misoomaa, oduu fi beeksisota barbaachisoo argadhaa."
                : amharic
                ? "ወደ አዲስ አበባ ከተማ አስተዳደር ይፋዊ ድረ ገጽ እንኳን በደህና መጡ። የከተማ አገልግሎቶችን፣ መረጃዎችን፣ የልማት ፕሮጀክቶችን፣ ዜናዎችን እና አስፈላጊ የህዝብ ማስታወቂያዎችን ያግኙ።"
                : "Welcome to the official website of Addis Ababa City Administration. Access city services, information, development projects, news, and important public notices."}
            </p>

            {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">

              <Link
                href="/services"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#D4A72C] px-7 py-3.5 text-sm font-bold text-[#123B5D] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-[#F0C95E] hover:shadow-xl"
              >
                {oromo ? "Tajaajiloota Ilaalaa" : amharic ? "አገልግሎቶችን ይመልከቱ" : "Explore Services"}
              </Link>

              <Link
                href="/about#about-content"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/55 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-[#123B5D]"
              >
                {oromo ? "Dabalata Baradhaa" : amharic ? "ተጨማሪ ይወቁ" : "Learn More"}
              </Link>

            </div>

            {/* Quick Information */}
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/20 pt-6 sm:gap-8">

              <div>
                <p className="text-xl font-bold text-white md:text-2xl">
                  {oromo ? "Finfinnee" : amharic ? "አዲስ አበባ" : "Addis Ababa"}
                </p>

                <p className="mt-1 text-xs uppercase tracking-wider text-white/60">
                  {oromo ? "Magaalaa Guddoo" : amharic ? "ዋና ከተማ" : "Capital City"}
                </p>
              </div>

              <div>
                <p className="text-xl font-bold text-white md:text-2xl">
                  {oromo ? "Ammayyaa" : amharic ? "ዘመናዊ" : "Modern"}
                </p>

                <p className="mt-1 text-xs uppercase tracking-wider text-white/60">
                  {oromo ? "Misooma Magaalaa" : amharic ? "የከተማ ልማት" : "City Development"}
                </p>
              </div>

              <div>
                <p className="text-xl font-bold text-white md:text-2xl">
                  {oromo ? "Dijitaalaa" : amharic ? "ዲጂታል" : "Digital"}
                </p>

                <p className="mt-1 text-xs uppercase tracking-wider text-white/60">
                  {oromo ? "Tajaajiloota Ummataa" : amharic ? "የህዝብ አገልግሎቶች" : "Public Services"}
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#123B5D]/30 to-transparent"></div>

    </section>
  );
}

