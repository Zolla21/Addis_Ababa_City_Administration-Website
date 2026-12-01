
import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";

async function checkProjectAccess() {
  const user = await getSessionUser();

  if (!user) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        {
          success: false,
          message: "Authentication required.",
        },
        { status: 401 }
      ),
    };
  }

  if (!hasPermission(user.role, "projects")) {
    return {
      authorized: false as const,
      response: NextResponse.json(
        {
          success: false,
          message: "You do not have permission to manage projects.",
        },
        { status: 403 }
      ),
    };
  }

  return {
    authorized: true as const,
    user,
  };
}

export async function GET() {
  try {
    const access = await checkProjectAccess();

    if (!access.authorized) {
      return access.response;
    }

    const projects = await prisma.project.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      projects,
    });
  } catch (error) {
    console.error("GET PROJECTS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to retrieve projects.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const access = await checkProjectAccess();

    if (!access.authorized) {
      return access.response;
    }

    const body = await request.json();

    const title = body.title?.trim();
    const titleAmharic = body.titleAmharic?.trim() || null;
    const titleOromo = body.titleOromo?.trim() || null;
    const description = body.description?.trim();
    const location = body.location?.trim();
    const status = body.status?.trim();

    const startDate = body.startDate
      ? new Date(body.startDate)
      : null;

    const endDate = body.endDate
      ? new Date(body.endDate)
      : null;

    if (!title || !description || !location || !status) {
      return NextResponse.json(
        {
          success: false,
          message: "All required fields must be provided.",
        },
        { status: 400 }
      );
    }

    const validStatuses = [
      "PLANNED",
      "ONGOING",
      "COMPLETED",
      "CANCELLED",
    ];

    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid project status.",
        },
        { status: 400 }
      );
    }

    if (
      (startDate && Number.isNaN(startDate.getTime())) ||
      (endDate && Number.isNaN(endDate.getTime()))
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid project date.",
        },
        { status: 400 }
      );
    }

    if (
      startDate &&
      endDate &&
      endDate.getTime() < startDate.getTime()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "End date cannot be earlier than start date.",
        },
        { status: 400 }
      );
    }

    const project = await prisma.project.create({
      data: {
        title,
        titleAmharic,
        titleOromo,
        description,
        location,
        status,
        startDate,
        endDate,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Project created successfully.",
        project,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE PROJECT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create project.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  try {
    const access = await checkProjectAccess();

    if (!access.authorized) {
      return access.response;
    }

    const body = await request.json();

    const id = Number(body.id);
    const title = body.title?.trim();
    const titleAmharic = body.titleAmharic?.trim() || null;
    const titleOromo = body.titleOromo?.trim() || null;
    const description = body.description?.trim();
    const location = body.location?.trim();
    const status = body.status?.trim();

    const startDate = body.startDate
      ? new Date(body.startDate)
      : null;

    const endDate = body.endDate
      ? new Date(body.endDate)
      : null;

    if (!id || !title || !description || !location || !status) {
      return NextResponse.json(
        {
          success: false,
          message: "All required fields must be provided.",
        },
        { status: 400 }
      );
    }

    const validStatuses = [
      "PLANNED",
      "ONGOING",
      "COMPLETED",
      "CANCELLED",
    ];

    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid project status.",
        },
        { status: 400 }
      );
    }

    if (
      (startDate && Number.isNaN(startDate.getTime())) ||
      (endDate && Number.isNaN(endDate.getTime()))
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid project date.",
        },
        { status: 400 }
      );
    }

    if (
      startDate &&
      endDate &&
      endDate.getTime() < startDate.getTime()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "End date cannot be earlier than start date.",
        },
        { status: 400 }
      );
    }

    const existingProject = await prisma.project.findUnique({
      where: {
        id,
      },
    });

    if (!existingProject) {
      return NextResponse.json(
        {
          success: false,
          message: "Project not found.",
        },
        { status: 404 }
      );
    }

    const project = await prisma.project.update({
      where: {
        id,
      },
      data: {
        title,
        titleAmharic,
        titleOromo,
        description,
        location,
        status,
        startDate,
        endDate,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Project updated successfully.",
      project,
    });
  } catch (error) {
    console.error("UPDATE PROJECT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update project.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const access = await checkProjectAccess();

    if (!access.authorized) {
      return access.response;
    }

    const body = await request.json();

    const id = Number(body.id);

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "Project ID is required.",
        },
        { status: 400 }
      );
    }

    const existingProject = await prisma.project.findUnique({
      where: {
        id,
      },
    });

    if (!existingProject) {
      return NextResponse.json(
        {
          success: false,
          message: "Project not found.",
        },
        { status: 404 }
      );
    }

    await prisma.project.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Project deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE PROJECT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete project.",
      },
      { status: 500 }
    );
  }
}

