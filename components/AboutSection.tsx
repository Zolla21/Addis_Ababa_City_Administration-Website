
"use client";

import Image from "next/image";
import Link from "next/link";
import { useSiteLanguage } from "./LanguageProvider";

export default function AboutSection() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  return (
    <section id="about" className="scroll-mt-6 bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Image */}
          <div className="relative overflow-hidden rounded-xl">
            <Image
              src="/images/addis-ababa-city.jpg"
              alt={oromo ? "Magaalaa Finfinnee" : amharic ? "አዲስ አበባ ከተማ" : "Addis Ababa City"}
              width={900}
              height={600}
              className="h-[380px] w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/60 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 rounded-md bg-[#123B5D]/90 px-5 py-3 text-white backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
                {oromo ? "Magaalaa Guddoo Itoophiyaa" : amharic ? "የኢትዮጵያ ዋና ከተማ" : "Capital City of Ethiopia"}
              </p>

              <p className="mt-1 text-sm font-semibold">
                {oromo ? "Finfinnee" : amharic ? "አዲስ አበባ" : "Addis Ababa"}
              </p>
            </div>
          </div>

          {/* Content */}
          <div>

            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-10 bg-[#D4A72C]" />

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                {oromo ? "Waa'ee Finfinnee" : amharic ? "ስለ አዲስ አበባ" : "About Addis Ababa"}
              </p>
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#123B5D] md:text-4xl">
              {oromo ? "Magaalaa Carraa," : amharic ? "የዕድል ከተማ፣" : "A City of Opportunity,"}
              <span className="block text-[#D4A72C]">
                {oromo ? "Guddinaa fi Jijjiirama" : amharic ? "እድገት እና ለውጥ" : "Growth and Transformation"}
              </span>
            </h2>

            <p className="mt-6 text-base leading-relaxed text-gray-600">
              {oromo
                ? "Finfinneen magaalaa guddoo Itoophiyaa fi wiirtuu mootummaa, daldalaa, diploomaasii, barnootaa fi aadaa ti. Bulchiinsi magaalichaa tajaajila uummataa qulqullina qabu dhiheessuu fi misooma magaalaa itti fufiinsa qabu deeggaruuf hojjeta."
                : amharic
                ? "አዲስ አበባ የኢትዮጵያ ዋና ከተማ ስትሆን የመንግሥት፣ የንግድ፣ የዲፕሎማሲ፣ የትምህርት እና የባህል ማዕከል ናት። የከተማ አስተዳደሩ ጥራት ያላቸውን የህዝብ አገልግሎቶች ለማቅረብና ዘላቂ የከተማ ልማትን ለመደገፍ ይሰራል።"
                : "Addis Ababa is the capital city of Ethiopia and a major center for government, business, diplomacy, education, and culture. The city administration works to provide quality public services and support sustainable urban development."}
            </p>

            <p className="mt-4 text-base leading-relaxed text-gray-600">
              {oromo
                ? "Bu'uuraalee misoomaa ammayyaa, tajaajiloota dijitaalaa, misooma hunda hammataa fi bulchiinsa lammiilee irratti xiyyeeffatuun, Finfinneen magaalaa guddoo socho'aa fi walitti hidhame ta'uu itti fuftee jirti."
                : amharic
                ? "በዘመናዊ መሠረተ ልማት፣ በዲጂታል አገልግሎቶች፣ በአካታች ልማት እና በዜጎች ላይ ባተኮረ አስተዳደር አዲስ አበባ ተለዋዋጭና የተገናኘች ዋና ከተማ ሆና ትቀጥላለች።"
                : "Through modern infrastructure, digital services, inclusive development, and citizen-focused administration, Addis Ababa continues to evolve as a vibrant and connected capital city."}
            </p>

            {/* Highlights */}
            <div className="mt-7 grid grid-cols-2 gap-5 border-t border-gray-100 pt-6">

              <div>
                <p className="text-xl font-bold text-[#123B5D]">
                  {oromo ? "Dijitaalaa" : amharic ? "ዲጂታል" : "Digital"}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {oromo ? "Tajaajiloota Ummataa" : amharic ? "የህዝብ አገልግሎቶች" : "Public Services"}
                </p>
              </div>

              <div>
                <p className="text-xl font-bold text-[#123B5D]">
                  {oromo ? "Itti Fufiinsa Qabu" : amharic ? "ዘላቂ" : "Sustainable"}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  {oromo ? "Misooma Magaalaa" : amharic ? "የከተማ ልማት" : "Urban Development"}
                </p>
              </div>

            </div>

            {/* Button */}
            <div className="mt-7">
              <Link
                href="/about#about-content"
                className="inline-flex items-center gap-2 rounded-md bg-[#123B5D] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#0F334F]"
              >
                {oromo ? "Dabalata Baradhaa" : amharic ? "ተጨማሪ ይወቁ" : "Learn More"}
                <span>→</span>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

