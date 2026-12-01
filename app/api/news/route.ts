
import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { getSessionUser } from "@/lib/auth";

/*
 * Check whether the current user is authorized
 * to manage News.
 *
 * Allowed roles:
 * SUPER_ADMIN
 * CONTENT_MANAGER
 */
async function checkNewsAccess() {
  const user = await getSessionUser();

  if (!user) {
    return null;
  }

  const allowedRoles = [
    "SUPER_ADMIN",
    "CONTENT_MANAGER",
  ];

  if (!allowedRoles.includes(user.role)) {
    return null;
  }

  return user;
}

// GET - Get all news
export async function GET() {
  try {
    const user = await checkNewsAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const news = await prisma.news.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      news,
    });
  } catch (error) {
    console.error("GET NEWS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load news.",
      },
      { status: 500 }
    );
  }
}

// POST - Create news
export async function POST(request: Request) {
  try {
    const user = await checkNewsAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const title = body.title?.trim();
    const titleAmharic = body.titleAmharic?.trim() || null;
    const titleOromo = body.titleOromo?.trim() || null;
    const content = body.content?.trim();
    const image = body.image?.trim() || null;
    const imageDescription =
      body.imageDescription?.trim() || null;
    const video = body.video?.trim() || null;
    const category = body.category?.trim();
    const status = body.status?.trim();
    const publishedAtValue = body.publishedAt;

    if (!title) {
      return NextResponse.json(
        {
          success: false,
          message: "News title is required.",
        },
        { status: 400 }
      );
    }

    if (!content) {
      return NextResponse.json(
        {
          success: false,
          message: "News content is required.",
        },
        { status: 400 }
      );
    }

    if (!category) {
      return NextResponse.json(
        {
          success: false,
          message: "News category is required.",
        },
        { status: 400 }
      );
    }

    if (!["DRAFT", "PUBLISHED"].includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid news status.",
        },
        { status: 400 }
      );
    }

    let publishedAt: Date | null = null;

    if (publishedAtValue) {
      const parsedDate = new Date(publishedAtValue);

      if (Number.isNaN(parsedDate.getTime())) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid publication date.",
          },
          { status: 400 }
        );
      }

      publishedAt = parsedDate;
    }

    // If published without a date, use current date/time.
    if (status === "PUBLISHED" && !publishedAt) {
      publishedAt = new Date();
    }

    const news = await prisma.news.create({
      data: {
        title,
        titleAmharic,
        titleOromo,
        content,
        image,
        imageDescription,
        video,
        category,
        status,
        publishedAt,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "News created successfully.",
        news,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE NEWS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create news.",
      },
      { status: 500 }
    );
  }
}

// PUT - Update news
export async function PUT(request: Request) {
  try {
    const user = await checkNewsAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const id = Number(body.id);

    if (!id || Number.isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid news ID is required.",
        },
        { status: 400 }
      );
    }

    const existingNews = await prisma.news.findUnique({
      where: {
        id,
      },
    });

    if (!existingNews) {
      return NextResponse.json(
        {
          success: false,
          message: "News not found.",
        },
        { status: 404 }
      );
    }

    const title = body.title?.trim();
    const titleAmharic = body.titleAmharic?.trim() || null;
    const titleOromo = body.titleOromo?.trim() || null;
    const content = body.content?.trim();
    const image = body.image?.trim() || null;
    const imageDescription =
      body.imageDescription?.trim() || null;
    const video = body.video?.trim() || null;
    const category = body.category?.trim();
    const status = body.status?.trim();
    const publishedAtValue = body.publishedAt;

    if (!title) {
      return NextResponse.json(
        {
          success: false,
          message: "News title is required.",
        },
        { status: 400 }
      );
    }

    if (!content) {
      return NextResponse.json(
        {
          success: false,
          message: "News content is required.",
        },
        { status: 400 }
      );
    }

    if (!category) {
      return NextResponse.json(
        {
          success: false,
          message: "News category is required.",
        },
        { status: 400 }
      );
    }

    if (!["DRAFT", "PUBLISHED"].includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid news status.",
        },
        { status: 400 }
      );
    }

    let publishedAt: Date | null = null;

    if (publishedAtValue) {
      const parsedDate = new Date(publishedAtValue);

      if (Number.isNaN(parsedDate.getTime())) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid publication date.",
          },
          { status: 400 }
        );
      }

      publishedAt = parsedDate;
    }

    // If changing to published and no date is supplied,
    // keep the existing date or use the current date.
    if (status === "PUBLISHED" && !publishedAt) {
      publishedAt = existingNews.publishedAt || new Date();
    }

    const news = await prisma.news.update({
      where: {
        id,
      },
      data: {
        title,
        titleAmharic,
        titleOromo,
        content,
        image,
        imageDescription,
        video,
        category,
        status,
        publishedAt,
      },
    });

    return NextResponse.json({
      success: true,
      message: "News updated successfully.",
      news,
    });
  } catch (error) {
    console.error("UPDATE NEWS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update news.",
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete news
export async function DELETE(request: Request) {
  try {
    const user = await checkNewsAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    if (!id || Number.isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Valid news ID is required.",
        },
        { status: 400 }
      );
    }

    const existingNews = await prisma.news.findUnique({
      where: {
        id,
      },
    });

    if (!existingNews) {
      return NextResponse.json(
        {
          success: false,
          message: "News not found.",
        },
        { status: 404 }
      );
    }

    await prisma.news.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "News deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE NEWS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete news.",
      },
      { status: 500 }
    );
  }
}

