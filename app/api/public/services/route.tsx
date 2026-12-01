import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function GET() {
  try {
    const services = await prisma.citizenService.findMany({
      where: {
        status: "ACTIVE",
      },
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        title: true,
        titleAmharic: true,
        titleOromo: true,
        description: true,
        category: true,
        status: true,
      },
    });

    return NextResponse.json({
      success: true,
      services,
    });
  } catch (error) {
    console.error(
      "GET PUBLIC SERVICES ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Unable to retrieve public services.",
      },
      { status: 500 }
    );
  }
}
