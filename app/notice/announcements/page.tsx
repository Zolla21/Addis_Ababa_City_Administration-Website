"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getLocalizedTitle, useSiteLanguage } from "@/components/LanguageProvider";
import { classifyNews } from "@/lib/newsClassification";

type Announcement = {
  id: number;
  title: string;
  titleAmharic?: string | null;
  titleOromo?: string | null;
  content: string;
  image?: string | null;
  imageDescription?: string | null;
  category: string;
  status: string;
  publishedAt?: string | null;
  createdAt: string;
};

export default function AnnouncementsPage() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnnouncements() {
      try {
        const response = await fetch("/api/public/news", { cache: "no-store" });
        if (!response.ok) throw new Error("Failed to load announcements.");
        const data = await response.json();
        if (data.success && Array.isArray(data.news)) {
          setAnnouncements(
            data.news.filter((item: Announcement) => classifyNews(item) === "ANNOUNCEMENT"),
          );
        }
      } catch (error) {
        console.error("ANNOUNCEMENTS ERROR:", error);
      } finally {
        setLoading(false);
      }
    }

    loadAnnouncements();
  }, []);

  const dateLabel = (date: string) =>
    new Date(date).toLocaleDateString(language === "am" ? "am-ET" : language === "om" ? "om-ET" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const excerpt = (content: string) => {
    const clean = content.replace(/\s+/g, " ").trim();
    return clean.length > 220 ? `${clean.slice(0, 220).trim()}…` : clean;
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />

      <section className="relative h-[480px] w-full overflow-hidden md:h-[560px]">
        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa city"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/95 via-[#123B5D]/75 to-[#123B5D]/25" />
        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="max-w-3xl text-white">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-[2px] w-12 bg-[#D4A72C]" />
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                  {oromo ? "Odeeffannoo mootummaa" : amharic ? "ይፋዊ መረጃ" : "Official Information"}
                </p>
              </div>
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                {oromo ? "Beeksisota" : amharic ? "ማስታወቂያዎች" : "Announcements"}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                {oromo
                  ? "Odeeffannoo, beeksisota fi haaromsa Bulchiinsa Magaalaa Finfinnee irraa bahu hordofaa."
                  : amharic
                    ? "ከአዲስ አበባ ከተማ አስተዳደር የሚወጡ ይፋዊ ማስታወቂያዎችን፣ መረጃዎችን እና ወቅታዊ ዜናዎችን ይከታተሉ።"
                    : "Stay up to date with official announcements, public information, and important updates from the Addis Ababa City Administration."}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a href="#announcements" className="rounded-md bg-[#D4A72C] px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#B98F20]">
                  {oromo ? "Beeksisota ilaalaa" : amharic ? "ማስታወቂያዎችን ይመልከቱ" : "View Announcements"}
                </a>
                <Link href="/news" className="rounded-md border border-white/70 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#123B5D]">
                  {oromo ? "Oduu hunda" : amharic ? "ሁሉንም ዜናዎች" : "All Latest News"}
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#123B5D]/35 to-transparent" />
      </section>

      <section className="bg-[#F4F7F9] py-14 md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#D4A72C]" />
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#123B5D]">
                {oromo ? "Odeeffannoo magaalaa" : amharic ? "የከተማ መረጃ" : "City Communications"}
              </p>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-[#123B5D] md:text-4xl">
              {oromo ? "Beeksisota mootummaa" : amharic ? "ይፋዊ ማስታወቂያዎች" : "Official City Announcements"}
            </h2>
            <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
              {oromo
                ? "Beeksisota, odeeffannoo galmee, yeroo xumuraa fi ergaa barbaachisoo bulchiinsa irraa bahu asitti argadhaa."
                : amharic
                  ? "ከከተማ አስተዳደሩ የሚወጡ ማስታወቂያዎችን፣ የምዝገባ መረጃዎችን፣ የመጨረሻ ቀናትን እና ሌሎች አስፈላጊ መልዕክቶችን እዚህ ያግኙ።"
                  : "Find announcements, registration information, deadlines, invitations, and other important communications from the city administration."}
            </p>
          </div>
          <div className="grid min-w-[230px] grid-cols-2 gap-3">
            <div className="rounded-xl border border-white bg-white p-4 shadow-sm">
              <p className="text-2xl font-extrabold text-[#123B5D]">{announcements.length}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gray-500">{oromo ? "Beeksisota" : amharic ? "ማስታወቂያዎች" : "Announcements"}</p>
            </div>
            <div className="rounded-xl border border-white bg-white p-4 shadow-sm">
              <span className="text-2xl" aria-hidden="true">📢</span>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-gray-500">{oromo ? "Odeeffannoo mootummaa" : amharic ? "ይፋዊ መረጃ" : "Official Updates"}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="announcements" className="scroll-mt-24 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                {oromo ? "Oduu haaraa" : amharic ? "የቅርብ ጊዜ" : "Latest Updates"}
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#123B5D] md:text-4xl">
                {oromo ? "Beeksisota haaraa" : amharic ? "የቅርብ ጊዜ ማስታወቂያዎች" : "Latest Announcements"}
              </h2>
            </div>
            <Link href="/news" className="inline-flex items-center gap-2 rounded-md border border-[#123B5D] px-4 py-2.5 text-sm font-semibold text-[#123B5D] transition hover:bg-[#123B5D] hover:text-white">
              {oromo ? "Oduu hunda" : amharic ? "ሁሉንም ዜናዎች" : "All News"} <span aria-hidden="true">→</span>
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2">
              {[0, 1].map((item) => <div key={item} className="h-72 animate-pulse rounded-2xl bg-[#F4F7F9]" />)}
            </div>
          ) : announcements.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-[#F4F7F9] px-6 py-16 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-sm" aria-hidden="true">📢</div>
              <h3 className="text-2xl font-bold text-[#123B5D]">
                {oromo ? "Beeksisni hin jiru" : amharic ? "ማስታወቂያ የለም" : "No Announcements Available"}
              </h3>
              <p className="mx-auto mt-3 max-w-xl leading-7 text-gray-600">
                {oromo ? "Beeksisni mootummaa yeroo maxxanfamu asitti ni mul'ata." : amharic ? "ይፋዊ ማስታወቂያዎች ሲታተሙ እዚህ ይታያሉ።" : "Official announcements will appear here when they are published by the city administration."}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {announcements.map((item) => (
                <article key={item.id} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#D4A72C]/70 hover:shadow-xl">
                  <Link href={`/news/${item.id}`} className="flex h-full flex-col">
                    <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#123B5D] to-[#071F33]">
                      {item.image ? (
                        <Image src={item.image} alt={item.imageDescription || getLocalizedTitle(item, language)} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_top_right,_rgba(212,167,44,0.35),_transparent_45%)] text-6xl" aria-hidden="true">📢</div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071F33]/70 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-4 rounded-full bg-[#D4A72C] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#123B5D]">
                        {item.category || (amharic ? "ማስታወቂያ" : "Announcement")}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-7">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">{dateLabel(item.publishedAt || item.createdAt)}</p>
                      <h3 className="mt-3 line-clamp-2 text-xl font-bold leading-snug text-[#123B5D] transition group-hover:text-[#B98F20]">
                        {getLocalizedTitle(item, language)}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">{excerpt(item.content)}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#123B5D]">
                        {oromo ? "Oduu guutuu dubbisaa" : amharic ? "ሙሉውን ያንብቡ" : "Read full announcement"}
                        <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#123B5D] py-14 md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
              {oromo ? "Odeeffannoo argadhaa" : amharic ? "መረጃ ያግኙ" : "Stay Informed"}
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
              {oromo ? "Oduu magaalaa hunda daawwadhaa" : amharic ? "ሁሉንም የከተማ ዜናዎች ይመልከቱ" : "Explore All City News"}
            </h2>
            <p className="mt-2 max-w-2xl leading-6 text-white/70">
              {oromo ? "Oduu, taateewwan, pirojektootaa fi odeeffannoo bulchiinsa irraa argadhaa." : amharic ? "ዜናዎችን፣ ዝግጅቶችን፣ ፕሮጀክቶችን እና ከአስተዳደሩ የሚወጡ መረጃዎችን ይመልከቱ።" : "Browse news, events, projects, and updates from the Addis Ababa City Administration."}
            </p>
          </div>
          <Link href="/news" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-[#D4A72C] px-6 py-3 font-bold text-white transition hover:bg-[#B98F20]">
            {oromo ? "Oduu hunda" : amharic ? "ሁሉንም ዜናዎች" : "View All News"} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
