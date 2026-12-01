
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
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

export default function NewsDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { language } = useSiteLanguage();
  const [news, setNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadNews() {
      try {
        const { id } = await params;

        const response = await fetch("/api/public/news");

        if (!response.ok) {
          throw new Error("Failed to load news.");
        }

        const data = await response.json();

        if (!data.success) {
          throw new Error(data.message || "Failed to load news.");
        }

        const selectedNews = data.news.find(
          (item: NewsItem) => item.id === Number(id)
        );

        if (!selectedNews) {
          setError("News article not found.");
          return;
        }

        setNews(selectedNews);
      } catch (err) {
        console.error("NEWS DETAIL ERROR:", err);
        setError("Unable to load this news article.");
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, [params]);

  const formatDate = (date?: string | null) => {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F4F7F9]">
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#D4A72C] border-t-transparent" />
            <p className="text-sm font-medium text-gray-500">
              Loading news article...
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (error || !news) {
    return (
      <main className="min-h-screen bg-[#F4F7F9]">
        <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6">
          <div className="w-full rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#123B5D] text-2xl text-white">
              !
            </div>

            <h1 className="text-2xl font-bold text-[#123B5D]">
              News Article Not Found
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
              The news article you are looking for could not be found or is no
              longer available.
            </p>

            <Link
              href="/news"
              className="mt-7 inline-flex items-center rounded-lg bg-[#123B5D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D4A72C]"
            >
              ← Back to Latest News
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F7F9]">
      {/* Top Accent */}
      <div className="h-1.5 w-full bg-[#D4A72C]" />

      {/* Page Header */}
      <section className="bg-[#123B5D]">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
          <Link
            href="/news"
            className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-[#D4A72C]"
          >
            ← Back to Latest News
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#D4A72C] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#123B5D]">
              {news.category}
            </span>

            <span className="text-sm text-white/60">
              Published {formatDate(news.publishedAt || news.createdAt)}
            </span>
          </div>

          <h1 className="mt-5 max-w-5xl text-3xl font-extrabold leading-tight text-white md:text-4xl lg:text-5xl">
            {getLocalizedTitle(news, language)}
          </h1>
        </div>
      </section>

      {/* Article */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            {/* Media */}
            {news.image && (
              <div>
                <div className="relative h-[280px] w-full bg-gray-100 sm:h-[360px] md:h-[460px] lg:h-[520px]">
                  <Image
                    src={news.image}
                    alt={news.imageDescription || getLocalizedTitle(news, language)}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>

                {news.imageDescription && (
                  <div className="border-b border-gray-200 bg-[#F4F7F9] px-6 py-3 text-sm italic text-gray-500">
                    {news.imageDescription}
                  </div>
                )}
              </div>
            )}

            {news.video && (
              <div className="bg-black">
                <video
                  src={news.video}
                  controls
                  className="mx-auto h-auto max-h-[560px] w-full object-contain"
                />
              </div>
            )}

            {/* Content */}
            <div className="px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
              <div className="mx-auto max-w-4xl">
                <div className="mb-8 flex items-center gap-3">
                  <div className="h-1 w-12 rounded-full bg-[#D4A72C]" />

                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#123B5D]">
                    Official News
                  </span>
                </div>

                <div className="whitespace-pre-line text-base leading-8 text-gray-700 md:text-lg md:leading-9">
                  {news.content}
                </div>

                <div className="mt-10 border-t border-gray-200 pt-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Addis Ababa City Administration
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Official News and Information
                      </p>
                    </div>

                    <Link
                      href="/news"
                      className="inline-flex items-center justify-center rounded-lg border border-[#123B5D] px-5 py-2.5 text-sm font-semibold text-[#123B5D] transition hover:bg-[#123B5D] hover:text-white"
                    >
                      ← More News
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-[#123B5D]">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center lg:px-8">
          <p className="text-xs text-white/60">
            © 2026 Addis Ababa City Administration. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

