import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        title: true,
        titleAmharic: true,
        titleOromo: true,
        description: true,
        location: true,
        status: true,
        startDate: true,
        endDate: true,
      },
    });

    return NextResponse.json({
      success: true,
      projects,
    });
  } catch (error) {
    console.error(
      "GET PUBLIC PROJECTS ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Unable to retrieve public projects.",
      },
      { status: 500 }
    );
  }
}
