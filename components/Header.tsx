"use client";

import Image from "next/image";
import Link from "next/link";
import Navigation from "./Navigation";
import { useSiteLanguage } from "./LanguageProvider";

export default function Header() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  return (
    <div className="sticky top-0 z-50 bg-[#123B5D] text-white shadow-lg">
      <header>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-5 px-4 py-2 sm:px-6 xl:flex-nowrap xl:gap-6">
          <Link href="/#home" className="group order-1 flex min-w-0 items-center gap-3">
            <Image
              src="/images/ethiopia.jpg"
              alt="Ethiopia emblem"
              width={48}
              height={48}
              priority
              className="h-11 w-11 shrink-0 rounded-full border-2 border-white/80 object-cover shadow-sm transition-transform group-hover:scale-105 sm:h-12 sm:w-12"
            />
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#E8BD49] sm:text-[10px]">{oromo ? "Bulchiinsa Magaalaa" : amharic ? "የከተማ አስተዳደር" : "City Administration"}</p>
              <h1 className="truncate text-lg font-bold leading-tight tracking-tight sm:text-xl">{oromo ? "Finfinnee" : amharic ? "አዲስ አበባ" : "Addis Ababa"}</h1>
              <p className="hidden text-[10px] leading-tight text-white/65 sm:block">{oromo ? "Weebsaayitii Mootummaa" : amharic ? "ይፋዊ የመንግሥት ድረ ገጽ" : "Official Government Website"}</p>
            </div>
          </Link>

          <div className="order-2 xl:order-3">
            <Link
              href="/contact#contact-information"
              className="group inline-flex min-h-9 items-center justify-center rounded-lg bg-[#D4A72C] px-3.5 text-xs font-bold text-[#123B5D] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F0C95E] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm"
            >
              {oromo ? "Nu Quunnamaa" : amharic ? "ያግኙን" : "Contact Us"} <span className="ml-1.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="order-3 w-full border-t border-white/10 pt-1 xl:order-2 xl:w-auto xl:border-0 xl:pt-0">
            <Navigation />
          </div>
        </div>
      </header>
    </div>
  );
}
