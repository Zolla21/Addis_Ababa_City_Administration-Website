
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type NewsItem = {
  id: number;
  title: string;
  content: string;
  image: string | null;
  category: string;
  status: string;
  publishedAt: string | null;
};

export default function NewsSection() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      try {
        const response = await fetch("/api/news");
        const data = await response.json();

        if (data.success) {
          const publishedNews = data.news.filter(
            (item: NewsItem) => item.status === "PUBLISHED"
          );

          setNews(publishedNews.slice(0, 3));
        }
      } catch (error) {
        console.error("Failed to load news:", error);
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, []);

  function formatDate(date: string | null) {
    if (!date) {
      return "";
    }

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  return (
    <section className="bg-[#F4F7F9] py-20">

      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <div className="mb-4 flex items-center justify-center gap-3">

            <div className="h-px w-10 bg-[#D4A72C]" />

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Latest Updates
            </p>

            <div className="h-px w-10 bg-[#D4A72C]" />

          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#123B5D] md:text-4xl">
            News and Announcements
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            Stay informed about the latest activities, announcements, events,
            and developments from Addis Ababa City Administration.
          </p>

        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
              >

                <div className="h-52 animate-pulse bg-gray-200" />

                <div className="space-y-4 p-7">

                  <div className="h-3 w-24 animate-pulse rounded bg-gray-200" />

                  <div className="h-6 w-5/6 animate-pulse rounded bg-gray-200" />

                  <div className="space-y-2">
                    <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
                    <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
                    <div className="h-3 w-4/6 animate-pulse rounded bg-gray-200" />
                  </div>

                  <div className="h-3 w-28 animate-pulse rounded bg-gray-200" />

                </div>

              </div>
            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && news.length === 0 && (
          <div className="rounded-xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#123B5D]/10 text-2xl">
              📰
            </div>

            <h3 className="text-lg font-bold text-[#123B5D]">
              No Published News Available
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              There are currently no published news articles or announcements.
            </p>

          </div>
        )}

        {/* News Cards */}
        {!loading && news.length > 0 && (
          <>
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

              {news.map((item) => (

                <article
                  key={item.id}
                  className="group flex overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  <div className="flex w-full flex-col">

                    {/* News Image */}
                    {item.image ? (
                      <div className="relative h-52 overflow-hidden">

                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Image Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                      </div>
                    ) : (
                      <div className="flex h-52 items-center justify-center bg-gradient-to-br from-[#123B5D] to-[#0F334F]">

                        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10 text-3xl">
                          📰
                        </div>

                      </div>
                    )}

                    {/* News Content */}
                    <div className="flex flex-1 flex-col p-7">

                      {/* Category */}
                      <div className="mb-3 flex items-center justify-between gap-3">

                        <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#D4A72C]">
                          {item.category}
                        </span>

                        {item.publishedAt && (
                          <span className="text-xs text-gray-400">
                            {formatDate(item.publishedAt)}
                          </span>
                        )}

                      </div>

                      {/* Title */}
                      <h3 className="text-xl font-bold leading-snug text-[#123B5D] transition-colors duration-300 group-hover:text-[#0F334F]">
                        {item.title}
                      </h3>

                      {/* Content */}
                      <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-gray-600">
                        {item.content}
                      </p>

                      {/* Read More */}
                      <div className="mt-6 border-t border-gray-100 pt-5">

                        <Link
                          href={`/news/${item.id}`}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#123B5D] transition-colors duration-300 hover:text-[#D4A72C]"
                        >
                          Read More
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        </Link>

                      </div>

                    </div>

                  </div>

                </article>

              ))}

            </div>

            {/* View All News */}
            <div className="mt-10 text-center">

              <Link
                href="/news"
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#123B5D] px-6 py-3 text-sm font-bold text-[#123B5D] transition-all duration-300 hover:bg-[#123B5D] hover:text-white"
              >
                View All News
                <span>→</span>
              </Link>

            </div>
          </>
        )}

      </div>

    </section>
  );
}
