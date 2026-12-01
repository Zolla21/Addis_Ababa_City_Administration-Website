
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getLocalizedTitle, useSiteLanguage } from "@/components/LanguageProvider";

type NewsItem = {
  id: number;
  title: string;
  titleAmharic?: string | null;
  titleOromo?: string | null;
  content: string;
  image?: string | null;
  imageDescription?: string | null;
  video?: string | null;
  category: string;
  status: string;
  publishedAt?: string | null;
  createdAt: string;
};

export default function NewsPage() {
  const { language } = useSiteLanguage();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadNews() {
      try {
        const response = await fetch("/api/public/news");

        if (!response.ok) {
          throw new Error("Failed to load news.");
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.message || "Failed to load news.");
        }

        setNews(data.news || []);
      } catch (err) {
        console.error("PUBLIC NEWS ERROR:", err);
        setError("Unable to load news at this time.");
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, []);

  const formatDate = (date?: string | null) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getExcerpt = (content: string, maxLength = 320) => {
    const cleanContent = content.replace(/\s+/g, " ").trim();

    if (cleanContent.length <= maxLength) {
      return cleanContent;
    }

    return `${cleanContent.slice(0, maxLength).trim()}...`;
  };

  const renderMedia = (
    item: NewsItem,
    featured = false
  ) => {
    const mediaHeight = featured
      ? "h-[300px] md:h-[340px] lg:h-[380px]"
      : "h-[250px] md:h-[280px]";

    {/* Photo */}
    if (item.image) {
      return (
        <div
          className={`relative w-full overflow-hidden bg-gray-100 ${mediaHeight}`}
        >
          <Image
            src={item.image}
            alt={item.imageDescription || getLocalizedTitle(item, language)}
            fill
            className="object-contain transition duration-500"
          />

          {item.imageDescription && (
            <div className="absolute bottom-0 left-0 right-0 bg-black/65 px-4 py-3 text-xs leading-5 text-white">
              {item.imageDescription}
            </div>
          )}
        </div>
      );
    }

    {/* Video */}
    if (item.video) {
      return (
        <div
          className={`flex w-full items-center justify-center overflow-hidden bg-black ${mediaHeight}`}
        >
          <video
            src={item.video}
            controls
            className="h-full w-full object-contain"
          />
        </div>
      );
    }

    {/* No Media */}
    return (
      <div
        className={`flex w-full items-center justify-center bg-[#F4F7F9] ${mediaHeight}`}
      >
        <div className="text-center">

          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#123B5D] text-xl font-bold text-white">
            N
          </div>

          <p className="text-sm font-medium text-gray-500">
            News Article
          </p>

        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-white">

      {/* =========================================================
          HEADER
      ========================================================= */}
      <Header />

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative h-[560px] w-full overflow-hidden">

        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa City"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Professional Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/65 to-[#123B5D]/20"></div>

        <div className="relative z-10 flex h-full items-center">

          <div className="mx-auto w-full max-w-7xl px-6">

            <div className="max-w-3xl text-white">

              <div className="mb-5 flex items-center gap-3">

                <div className="h-[2px] w-12 bg-[#D4A72C]"></div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Addis Ababa City Administration
                </p>

              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Latest News
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Stay informed with the latest news, announcements,
                events, projects, achievements, and official
                information from the Addis Ababa City Administration.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <a
                  href="#latest-news"
                  className="rounded-md bg-[#D4A72C] px-6 py-3 font-semibold text-white shadow-lg transition duration-200 hover:bg-[#B98F20]"
                >
                  Explore Latest News
                </a>

                <a
                  href="#news-information"
                  className="rounded-md border border-white/70 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition duration-200 hover:bg-white hover:text-[#123B5D]"
                >
                  News Information
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Transition */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#123B5D]/35 to-transparent"></div>

      </section>

      {/* =========================================================
          INTRODUCTION
      ========================================================= */}
      <section
        id="news-information"
        className="border-b border-gray-100 bg-[#F4F7F9] py-14"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-4 flex items-center justify-center gap-3">

              <div className="h-[2px] w-10 bg-[#D4A72C]"></div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                News & Information
              </p>

              <div className="h-[2px] w-10 bg-[#D4A72C]"></div>

            </div>

            <h2 className="mb-5 text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              Stay Informed About Addis Ababa
            </h2>

            <p className="text-base leading-relaxed text-gray-600 md:text-lg">
              Explore official news and information from the Addis
              Ababa City Administration, including public affairs,
              development activities, community initiatives, city
              projects, and important announcements.
            </p>

          </div>

        </div>

      </section>

      {/* =========================================================
          NEWS
      ========================================================= */}
      <section
        id="latest-news"
        className="py-16"
      >

        <div className="mx-auto max-w-7xl px-6">

          {/* Section Heading */}
          <div className="mb-10 text-center">

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Official Updates
            </p>

            <h2 className="text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              Latest News
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#D4A72C]"></div>

          </div>

          {/* Loading */}
          {loading && (
            <div className="flex min-h-[300px] items-center justify-center">

              <div className="text-center">

                <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#D4A72C] border-t-transparent"></div>

                <p className="text-sm font-medium text-gray-500">
                  Loading latest news...
                </p>

              </div>

            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-white p-10 text-center shadow-sm">

              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-xl text-red-600">
                !
              </div>

              <h2 className="text-xl font-bold text-[#123B5D]">
                Unable to Load News
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {error}
              </p>

            </div>
          )}

          {/* Empty */}
          {!loading && !error && news.length === 0 && (
            <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center shadow-sm">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#123B5D] text-xl font-bold text-white">
                N
              </div>

              <h2 className="text-2xl font-bold text-[#123B5D]">
                No News Available
              </h2>

              <p className="mt-3 text-sm text-gray-500">
                There are currently no published news articles.
              </p>

            </div>
          )}

          {/* =====================================================
              FEATURED NEWS
          ===================================================== */}
          {!loading && !error && news.length > 0 && (
            <>

              <div className="mb-6 flex items-center gap-3">

                <div className="h-1 w-12 rounded-full bg-[#D4A72C]"></div>

                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#123B5D]">
                  Featured News
                </span>

              </div>

              <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">

                <div className="grid lg:grid-cols-2">

                  {/* Media */}
                  <div className="min-h-full">
                    {renderMedia(news[0], true)}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col justify-center p-7 md:p-9 lg:p-11">

                    <div className="mb-4 flex flex-wrap items-center gap-3">

                      <span className="rounded-full bg-[#D4A72C]/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#123B5D]">
                        {news[0].category}
                      </span>

                      <span className="text-xs font-medium text-gray-400">
                        {formatDate(
                          news[0].publishedAt || news[0].createdAt
                        )}
                      </span>

                    </div>

                    <h2 className="text-2xl font-bold leading-tight text-[#123B5D] md:text-3xl">
                      {getLocalizedTitle(news[0], language)}
                    </h2>

                    <p className="mt-5 line-clamp-5 text-sm leading-7 text-gray-600 md:text-base">
                      {getExcerpt(news[0].content)}
                    </p>

                    <div className="mt-7">

                      <Link
                        href={`/news/${news[0].id}`}
                        className="inline-flex items-center rounded-lg bg-[#123B5D] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#D4A72C]"
                      >
                        Read Full Story

                        <span className="ml-2">
                          →
                        </span>

                      </Link>

                    </div>

                  </div>

                </div>

              </article>

              {/* =================================================
                  MORE NEWS
              ================================================= */}
              {news.length > 1 && (
                <div className="mt-14">

                  <div className="mb-7 flex items-center gap-3">

                    <div className="h-1 w-12 rounded-full bg-[#D4A72C]"></div>

                    <h2 className="text-2xl font-bold text-[#123B5D]">
                      More News
                    </h2>

                  </div>

                  <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

                    {news.slice(1).map((item) => (
                      <article
                        key={item.id}
                        className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                      >

                        {/* Media */}
                        {renderMedia(item)}

                        {/* Content */}
                        <div className="flex flex-col p-6">

                          <div className="mb-3 flex flex-wrap items-center gap-2">

                            <span className="rounded-full bg-[#D4A72C]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#123B5D]">
                              {item.category}
                            </span>

                            <span className="text-[11px] text-gray-400">
                              {formatDate(
                                item.publishedAt || item.createdAt
                              )}
                            </span>

                          </div>

                          <h3 className="line-clamp-2 text-xl font-bold leading-snug text-[#123B5D]">
                            {getLocalizedTitle(item, language)}
                          </h3>

                          <p className="mt-3 line-clamp-4 text-sm leading-6 text-gray-600">
                            {getExcerpt(item.content, 240)}
                          </p>

                          <div className="mt-5 pt-2">

                            <Link
                              href={`/news/${item.id}`}
                              className="inline-flex items-center text-sm font-bold text-[#123B5D] transition hover:text-[#D4A72C]"
                            >
                              Read Full Story

                              <span className="ml-2 transition group-hover:translate-x-1">
                                →
                              </span>

                            </Link>

                          </div>

                        </div>

                      </article>
                    ))}

                  </div>

                </div>
              )}

            </>
          )}

        </div>

      </section>

      {/* =========================================================
          INFORMATION CTA
      ========================================================= */}
      <section className="bg-[#F4F7F9] py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="relative overflow-hidden rounded-2xl bg-[#123B5D] px-7 py-10 shadow-xl md:px-12 md:py-12">

            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border-[35px] border-[#D4A72C]/10"></div>

            <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full border-[40px] border-white/5"></div>

            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

              <div className="max-w-2xl">

                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Stay Informed
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white md:text-3xl">
                  Follow the Latest City Updates
                </h2>

                <p className="mt-3 text-sm leading-6 text-white/70">
                  Access official information about city
                  administration activities, public services,
                  development projects, and community events.
                </p>

              </div>

              <Link
                href="/"
                className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#D4A72C] px-6 py-3 text-sm font-bold text-[#123B5D] transition hover:bg-white"
              >
                Back to Home

                <span className="ml-2">
                  →
                </span>

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <Footer />

    </main>
  );
}
