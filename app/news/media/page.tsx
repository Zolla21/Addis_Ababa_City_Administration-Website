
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

export default function MediaPage() {
  const { language } = useSiteLanguage();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadNews() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/public/news", {
          method: "GET",
          cache: "no-store",
        });

        // Handle HTTP errors
        if (!response.ok) {
          throw new Error(
            `News API request failed with status ${response.status}.`
          );
        }

        // Safely parse JSON
        let data;

        try {
          data = await response.json();
        } catch {
          throw new Error(
            "The News API returned an invalid response."
          );
        }

        // Handle API-level failure
        if (!data || data.success !== true) {
          throw new Error(
            data?.message ||
              "Failed to load media from the News API."
          );
        }

        // Validate the expected news array
        if (!Array.isArray(data.news)) {
          throw new Error(
            "The News API returned invalid news data."
          );
        }

        // Media includes every published news item
        // that contains either an image or a video.
        const mediaNews = data.news.filter(
          (item: NewsItem) =>
            Boolean(item?.image || item?.video)
        );

        setNews(mediaNews);
      } catch (error) {
        console.error("MEDIA API ERROR:", error);

        setNews([]);

        setError(
          error instanceof Error
            ? error.message
            : "Unable to load media. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, []);

  const formatDate = (date?: string | null) => {
    if (!date) return "Not specified";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not specified";
    }

    return parsedDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getExcerpt = (content: string) => {
    const cleanContent = (content || "")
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

      {/* Hero */}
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

              <div className="mb-5 flex items-center gap-3">
                <div className="h-[2px] w-12 bg-[#D4A72C]" />

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Addis Ababa City Administration
                </p>
              </div>

              <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
                Media
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Official photographs, videos, visual stories, and
                multimedia updates from the Addis Ababa City
                Administration.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#media"
                  className="rounded-md bg-[#D4A72C] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-[#B98F20]"
                >
                  View Media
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

        {/* Hero / Content Boundary */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#071F33]/55 via-[#123B5D]/25 to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#D4A72C]" />
      </section>

      {/* Introduction */}
      <section className="border-b border-gray-100 bg-[#F4F7F9] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Official Media
            </p>

            <h2 className="mt-2 text-3xl font-bold text-[#123B5D]">
              City Administration Media
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Explore official photographs, videos, visual stories,
              and multimedia content published by the Addis Ababa
              City Administration. This section brings together
              visual content from city activities, announcements,
              events, projects, and public programs.
            </p>

          </div>
        </div>
      </section>

      {/* Media */}
      <section id="media" className="py-14">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-8 flex items-end justify-between gap-4">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                Visual Updates
              </p>

              <h2 className="mt-2 text-3xl font-bold text-[#123B5D]">
                Latest Media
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
                Loading media...
              </p>

            </div>
          ) : error ? (
            /* API Error */
            <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-16 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-2xl text-white">
                !
              </div>

              <h3 className="text-xl font-bold text-[#123B5D]">
                Unable to Load Media
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-600">
                We could not retrieve the latest media at this
                time. Please refresh the page or try again later.
              </p>

              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-6 rounded-lg bg-[#123B5D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D4A72C]"
              >
                Try Again
              </button>

            </div>
          ) : news.length === 0 ? (
            /* No Media */
            <div className="rounded-2xl border border-gray-200 bg-[#F4F7F9] px-6 py-16 text-center">

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#123B5D] text-2xl text-white">
                🎬
              </div>

              <h3 className="text-xl font-bold text-[#123B5D]">
                No Media Available
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500">
                There are currently no published photographs or
                videos available. Please check again later.
              </p>

            </div>
          ) : (
            /* Media Records */
            <div className="space-y-6">

              {news.map((item) => (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="grid lg:grid-cols-[360px_1fr]">

                    {/* Media */}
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
                      ) : null}

                    </div>

                    {/* Content */}
                    <div className="flex flex-col justify-center p-7">

                      <div className="flex flex-wrap items-center gap-3">

                        <span className="rounded-full bg-[#D4A72C]/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#123B5D]">
                          {item.category}
                        </span>

                        <span className="text-xs font-medium text-gray-400">
                          {item.image
                            ? "Photo"
                            : "Video"}
                        </span>

                        <span className="text-xs text-gray-400">
                          {formatDate(
                            item.publishedAt ||
                              item.createdAt
                          )}
                        </span>

                      </div>

                      <h3 className="mt-4 text-2xl font-bold leading-tight text-[#123B5D]">
                        {getLocalizedTitle(item, language)}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-gray-600">
                        {getExcerpt(item.content)}
                      </p>

                      {item.imageDescription && (
                        <p className="mt-3 text-xs italic text-gray-400">
                          {item.imageDescription}
                        </p>
                      )}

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

      {/* CTA */}
      <section className="bg-[#F4F7F9] py-14">
        <div className="mx-auto max-w-5xl px-6 text-center">

          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
            Stay Connected
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#123B5D] md:text-4xl">
            Stay Connected Through City Media
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
            Explore photographs, videos, visual stories, events,
            projects, announcements, and other updates from the
            Addis Ababa City Administration.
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

