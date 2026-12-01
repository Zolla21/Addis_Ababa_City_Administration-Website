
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

export default function ProjectsAchievementsPage() {
  const { language } = useSiteLanguage();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      try {
        const response = await fetch("/api/public/news");

        if (!response.ok) {
          throw new Error("Failed to load news.");
        }

        const data = await response.json();

        if (data.success) {
          const projectCategories = [
            "transport & infrastructure",
            "business & economy",
            "infrastructure",
            "development",
            "project",
            "projects",
            "projects & achievements",
          ];

          const projects = data.news.filter(
            (item: NewsItem) =>
              projectCategories.includes(
                item.category.trim().toLowerCase()
              )
          );

          setNews(projects);
        }
      } catch (error) {
        console.error(
          "PROJECTS & ACHIEVEMENTS ERROR:",
          error
        );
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

  const getExcerpt = (content: string) => {
    const cleanContent = content
      .replace(/\s+/g, " ")
      .trim();

    if (cleanContent.length <= 260) {
      return cleanContent;
    }

    return `${cleanContent.substring(0, 260).trim()}...`;
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative h-[500px] w-full overflow-hidden">
        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa City"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/70 to-[#123B5D]/25" />

        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="max-w-3xl text-white">

              {/* Gold Accent */}
              <div className="mb-5 flex items-center gap-3">
                <div className="h-[2px] w-12 bg-[#D4A72C]" />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Addis Ababa City Administration
                </p>
              </div>

              {/* Title */}
              <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
                Projects & Achievements
              </h1>

              {/* Description */}
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Explore major development projects, infrastructure
                initiatives, public investments, and achievements
                contributing to the growth and transformation of
                Addis Ababa.
              </p>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-md bg-[#D4A72C] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-[#B98F20]"
                >
                  View Projects
                </a>

                <Link
                  href="/news"
                  className="rounded-md border border-white/70 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#123B5D]"
                >
                  All Latest News
                </Link>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom transition */}
<div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#071F33]/55 via-[#123B5D]/25 to-transparent" />

<div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#D4A72C]" />
      </section>

      {/* =====================================================
          INTRODUCTION
      ===================================================== */}
      <section className="border-b border-gray-100 bg-[#F4F7F9] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              City Development
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#123B5D]">
              Projects & Achievements
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Stay informed about major development projects,
              infrastructure improvements, public investments,
              digital initiatives, and achievements from the
              Addis Ababa City Administration.
            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          PROJECTS & ACHIEVEMENTS
      ===================================================== */}
      <section
        id="projects"
        className="py-14"
      >
        <div className="mx-auto max-w-7xl px-6">

          {/* Section Heading */}
          <div className="mb-8 flex items-end justify-between gap-4">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                Latest
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#123B5D]">
                Projects & Achievements
              </h2>
            </div>

            <Link
              href="/news"
              className="hidden rounded-lg border border-[#123B5D] px-4 py-2 text-sm font-semibold text-[#123B5D] transition hover:bg-[#123B5D] hover:text-white sm:inline-flex"
            >
              ← All News
            </Link>

          </div>

          {/* Loading */}
          {loading ? (
            <div className="py-20 text-center">

              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#D4A72C] border-t-transparent" />

              <p className="text-sm text-gray-500">
                Loading projects and achievements...
              </p>

            </div>
          ) : news.length === 0 ? (

            /* Empty */
            <div className="rounded-2xl border border-gray-200 bg-[#F4F7F9] px-6 py-16 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#123B5D] text-2xl text-white">
                🏗️
              </div>

              <h3 className="text-xl font-bold text-[#123B5D]">
                No Projects & Achievements Available
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500">
                There are currently no published projects or
                achievements available. Please check again later.
              </p>

            </div>

          ) : (

            /* Project Records */
            <div className="space-y-6">

              {news.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="grid lg:grid-cols-[360px_1fr]">

                    {/* =================================================
                        MEDIA
                    ================================================= */}
                    <div className="relative h-[250px] bg-gray-100 lg:h-[270px]">

                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={
                            item.imageDescription ||
                            getLocalizedTitle(item, language)
                          }
                          fill
                          sizes="(max-width: 1024px) 100vw, 360px"
                          className="object-contain transition duration-500"
                        />
                      ) : item.video ? (
                        <video
                          src={item.video}
                          controls
                          className="h-full w-full bg-black object-contain"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center bg-[#123B5D]">
                          <span className="text-4xl text-white">
                            🏗️
                          </span>
                        </div>
                      )}

                    </div>

                    {/* =================================================
                        CONTENT
                    ================================================= */}
                    <div className="flex flex-col justify-center p-7">

                      <div className="flex flex-wrap items-center gap-3">

                        {/* Category */}
                        <span className="rounded-full bg-[#D4A72C]/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#123B5D]">
                          {item.category}
                        </span>

                        {/* Date */}
                        <span className="text-xs text-gray-400">
                          {formatDate(
                            item.publishedAt ||
                            item.createdAt
                          )}
                        </span>

                      </div>

                      {/* Title */}
                      <h3 className="mt-4 text-2xl font-bold leading-tight text-[#123B5D]">
                        {getLocalizedTitle(item, language)}
                      </h3>

                      {/* Excerpt */}
                      <p className="mt-3 text-sm leading-7 text-gray-600">
                        {getExcerpt(item.content)}
                      </p>

                      {/* Image Description */}
                      {item.imageDescription && (
                        <p className="mt-3 text-xs italic text-gray-400">
                          {item.imageDescription}
                        </p>
                      )}

                      {/* Read More */}
                      <div className="mt-5">

                        <Link
                          href={`/news/${item.id}`}
                          className="inline-flex items-center rounded-lg bg-[#123B5D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#D4A72C]"
                        >
                          Read Full Story →
                        </Link>

                      </div>

                    </div>

                  </div>
                </article>
              ))}

            </div>
          )}

        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="bg-[#F4F7F9] py-14">
        <div className="mx-auto max-w-5xl px-6 text-center">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
            City Development
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#123B5D] md:text-4xl">
            Building a Better Addis Ababa
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Explore the latest projects, development initiatives,
            infrastructure improvements, and achievements from
            the Addis Ababa City Administration.
          </p>

          <Link
            href="/news"
            className="mt-7 inline-flex rounded-lg bg-[#D4A72C] px-7 py-3 font-semibold text-white transition hover:bg-[#B98F20]"
          >
            View Latest News
          </Link>

        </div>
      </section>

      <Footer />
    </main>
  );
}

