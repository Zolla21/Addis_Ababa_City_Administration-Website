
import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function GET() {
  try {
    const news = await prisma.news.findMany({
      where: {
        status: "PUBLISHED",
      },
      orderBy: [
        {
          publishedAt: "desc",
        },
        {
          createdAt: "desc",
        },
      ],
    });

    return NextResponse.json({
      success: true,
      news,
    });
  } catch (error) {
    console.error("GET PUBLIC NEWS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load news.",
      },
      { status: 500 }
    );
  }
}

