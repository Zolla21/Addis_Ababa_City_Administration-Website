import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim() ?? "";

  if (query.length < 2) {
    return NextResponse.json({ success: true, results: [] });
  }

  if (query.length > 80) {
    return NextResponse.json(
      { success: false, message: "Search text is too long." },
      { status: 400 },
    );
  }

  try {
    const contains = { contains: query, mode: "insensitive" as const };

    const [services, projects, news] = await Promise.all([
      prisma.citizenService.findMany({
        where: {
          status: "ACTIVE",
          OR: [
            { title: contains },
            { titleAmharic: contains },
            { titleOromo: contains },
            { description: contains },
            { category: contains },
          ],
        },
        select: { id: true, title: true, titleAmharic: true, titleOromo: true },
        orderBy: { createdAt: "desc" },
        take: 4,
      }),
      prisma.project.findMany({
        where: {
          OR: [
            { title: contains },
            { titleAmharic: contains },
            { titleOromo: contains },
            { description: contains },
            { location: contains },
          ],
        },
        select: { id: true, title: true, titleAmharic: true, titleOromo: true },
        orderBy: { createdAt: "desc" },
        take: 4,
      }),
      prisma.news.findMany({
        where: {
          status: "PUBLISHED",
          OR: [
            { title: contains },
            { titleAmharic: contains },
            { titleOromo: contains },
            { content: contains },
            { category: contains },
          ],
        },
        select: { id: true, title: true, titleAmharic: true, titleOromo: true },
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
        take: 4,
      }),
    ]);

    const results = [
      ...services.map((item) => ({ ...item, type: "service", href: `/services/${item.id}` })),
      ...projects.map((item) => ({ ...item, type: "project", href: "/#projects" })),
      ...news.map((item) => ({ ...item, type: "news", href: `/news/${item.id}` })),
    ].slice(0, 8);

    return NextResponse.json({ success: true, results });
  } catch (error) {
    console.error("PUBLIC SEARCH ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Unable to search public content." },
      { status: 500 },
    );
  }
}
