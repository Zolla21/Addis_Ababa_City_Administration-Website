
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getLocalizedTitle, useSiteLanguage } from "./LanguageProvider";

type Project = {
  id: number;
  title: string;
  titleAmharic?: string | null;
  titleOromo?: string | null;
  description: string;
  location: string;
  status: string;
  startDate: string | null;
  endDate: string | null;
};

export default function ProjectsSection() {
  const { language } = useSiteLanguage();
  const amharic = language === "am";
  const oromo = language === "om";
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProjects() {
      try {
        const response = await fetch("/api/public/projects");
        const data = await response.json();

        if (data.success) {
          setProjects(data.projects);
        }
      } catch (error) {
        console.error("Failed to load projects:", error);
      } finally {
        setLoading(false);
      }
    }

    loadProjects();
  }, []);

  function formatDate(date: string | null) {
    if (!date) {
      return oromo ? "Hin Ibsaamne" : amharic ? "አልተገለጸም" : "Not specified";
    }

    return new Date(date).toLocaleDateString(oromo ? "om-ET" : amharic ? "am-ET" : "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function getStatusStyle(status: string) {
    const normalizedStatus = status.toLowerCase();

    if (
      normalizedStatus.includes("complete") ||
      normalizedStatus.includes("completed")
    ) {
      return "bg-green-50 text-green-700 border-green-200";
    }

    if (
      normalizedStatus.includes("progress") ||
      normalizedStatus.includes("active") ||
      normalizedStatus.includes("ongoing")
    ) {
      return "bg-blue-50 text-blue-700 border-blue-200";
    }

    if (
      normalizedStatus.includes("planned") ||
      normalizedStatus.includes("pending")
    ) {
      return "bg-amber-50 text-amber-700 border-amber-200";
    }

    return "bg-gray-50 text-gray-600 border-gray-200";
  }

  return (
    <section id="projects" className="scroll-mt-24 bg-white py-20">

      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <div className="mb-4 flex items-center justify-center gap-3">

            <div className="h-px w-10 bg-[#D4A72C]" />

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              {oromo ? "Misooma Magaalaa" : amharic ? "የከተማ ልማት" : "City Development"}
            </p>

            <div className="h-px w-10 bg-[#D4A72C]" />

          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#123B5D] md:text-4xl">
            {oromo ? "Finfinnee Jijjiiruu" : amharic ? "አዲስ አበባን መለወጥ" : "Transforming Addis Ababa"}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            {oromo
              ? "Pirojektoota misoomaa guddina, ammayyummaa fi jijjiirama Finfinneef gumaachan ilaalaa."
              : amharic
              ? "ለአዲስ አበባ እድገት፣ ዘመናዊነት እና ለውጥ አስተዋጽኦ የሚያደርጉ የልማት ፕሮጀክቶችን ይመልከቱ።"
              : "Explore development projects that are contributing to the growth, modernization, and transformation of Addis Ababa."}
          </p>

        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm"
              >

                <div className="h-16 animate-pulse bg-gray-200" />

                <div className="space-y-4 p-7">

                  <div className="h-6 w-3/4 animate-pulse rounded bg-gray-200" />

                  <div className="space-y-2">
                    <div className="h-3 w-full animate-pulse rounded bg-gray-200" />
                    <div className="h-3 w-5/6 animate-pulse rounded bg-gray-200" />
                    <div className="h-3 w-4/6 animate-pulse rounded bg-gray-200" />
                  </div>

                  <div className="h-12 animate-pulse rounded bg-gray-100" />

                </div>

              </div>
            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && projects.length === 0 && (
          <div className="rounded-lg border border-gray-100 bg-[#F4F7F9] px-6 py-16 text-center">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#123B5D]/10 text-2xl">
              🏗️
            </div>

            <h3 className="text-lg font-bold text-[#123B5D]">
              {oromo ? "Pirojektiin Hin Jiru" : amharic ? "ፕሮጀክቶች የሉም" : "No Projects Available"}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {oromo ? "Yeroo ammaa pirojektoonni misoomaa uummataa agarsiifaman hin jiran." : amharic ? "በአሁኑ ጊዜ የሚታዩ የህዝብ የልማት ፕሮጀክቶች የሉም።" : "There are currently no public development projects to display."}
            </p>

          </div>
        )}

        {/* Project Cards */}
        {!loading && projects.length > 0 && (
          <>
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

              {projects.map((project) => (

                <article
                  key={project.id}
                  className="group relative flex overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >

                  {/* Top Accent */}
                  <div className="absolute left-0 top-0 h-1 w-full bg-[#D4A72C] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="flex w-full flex-col">

                    {/* Project Header */}
                    <div className="bg-[#123B5D] px-6 py-5">

                      <div className="flex items-start justify-between gap-4">

                        <span className="text-xs font-semibold uppercase tracking-wide text-white/70">
                          {oromo ? "Pirojektii Misoomaa" : amharic ? "የልማት ፕሮጀክት" : "Development Project"}
                        </span>

                        <span
                          className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wide ${getStatusStyle(
                            project.status
                          )}`}
                        >
                          {amharic
                            ? oromo
                              ? ({ PLANNED: "Karoorfameera", ONGOING: "Hojjetamaa jira", COMPLETED: "Xumurameera", CANCELLED: "Haqameera" } as Record<string, string>)[project.status] ?? project.status
                              : ({ PLANNED: "ታቅዷል", ONGOING: "በሂደት ላይ", COMPLETED: "ተጠናቋል", CANCELLED: "ተሰርዟል" } as Record<string, string>)[project.status] ?? project.status
                            : project.status}
                        </span>

                      </div>

                      <div className="mt-4 flex items-center gap-2 text-sm text-white/80">

                        <span className="text-[#D4A72C]">
                          📍
                        </span>

                        <span className="truncate">
                          {project.location}
                        </span>

                      </div>

                    </div>

                    {/* Project Content */}
                    <div className="flex flex-1 flex-col p-7">

                      <h3 className="text-xl font-bold leading-snug text-[#123B5D] transition-colors duration-300 group-hover:text-[#0F334F]">
                        {getLocalizedTitle(project, language)}
                      </h3>

                      <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-600">
                        {project.description}
                      </p>

                      {/* Dates */}
                      <div className="mt-7 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5">

                        <div>

                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            {oromo ? "Guyyaa Jalqabaa" : amharic ? "የመጀመሪያ ቀን" : "Start Date"}
                          </p>

                          <p className="mt-1 text-sm font-semibold text-gray-700">
                            {formatDate(project.startDate)}
                          </p>

                        </div>

                        <div className="border-l border-gray-100 pl-4">

                          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                            {oromo ? "Guyyaa Xumuraa" : amharic ? "የመጨረሻ ቀን" : "End Date"}
                          </p>

                          <p className="mt-1 text-sm font-semibold text-gray-700">
                            {formatDate(project.endDate)}
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                </article>

              ))}

            </div>

            {/* View All Projects */}
            <div className="mt-10 text-center">

              <Link
                href="/news/projects-achievements"
                className="inline-flex items-center gap-2 rounded-md border-2 border-[#123B5D] px-6 py-3 text-sm font-bold text-[#123B5D] transition-all duration-300 hover:bg-[#123B5D] hover:text-white"
              >
                {oromo ? "Pirojektoota Hunda Ilaalaa" : amharic ? "ሁሉንም ፕሮጀክቶች ይመልከቱ" : "View All Projects"}
                <span>→</span>
              </Link>

            </div>
          </>
        )}

      </div>

    </section>
  );
}

