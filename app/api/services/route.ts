
import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { getSessionUser } from "@/lib/auth";

/*
 * Check whether the current user is authorized
 * to manage Citizen Services.
 *
 * Allowed roles:
 * SUPER_ADMIN
 * SERVICE_OFFICER
 */
async function checkServiceAccess() {
  const user = await getSessionUser();

  if (!user) {
    return null;
  }

  const allowedRoles = [
    "SUPER_ADMIN",
    "SERVICE_OFFICER",
  ];

  if (!allowedRoles.includes(user.role)) {
    return null;
  }

  return user;
}

/*
 * GET
 * Return all citizen services.
 */
export async function GET() {
  try {
    const user = await checkServiceAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access.",
        },
        { status: 401 }
      );
    }

    const services =
      await prisma.citizenService.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json({
      success: true,
      services,
    });
  } catch (error) {
    console.error(
      "GET SERVICES API ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to load citizen services.",
      },
      { status: 500 }
    );
  }
}

/*
 * POST
 * Create a new citizen service.
 */
export async function POST(
  request: Request
) {
  try {
    const user = await checkServiceAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access.",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const title = body.title?.trim();
    const titleAmharic = body.titleAmharic?.trim() || null;
    const titleOromo = body.titleOromo?.trim() || null;
    const description =
      body.description?.trim();
    const category = body.category?.trim();
    const status = body.status || "ACTIVE";

    if (
      !title ||
      !description ||
      !category
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Title, description, and category are required.",
        },
        { status: 400 }
      );
    }

    if (
      !["ACTIVE", "INACTIVE"].includes(status)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid service status.",
        },
        { status: 400 }
      );
    }

    const service =
      await prisma.citizenService.create({
        data: {
          title,
          titleAmharic,
          titleOromo,
          description,
          category,
          status,
        },
      });

    return NextResponse.json(
      {
        success: true,
        message:
          "Citizen service created successfully.",
        service,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "CREATE SERVICE API ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to create citizen service.",
      },
      { status: 500 }
    );
  }
}

/*
 * PUT
 * Update an existing citizen service.
 */
export async function PUT(
  request: Request
) {
  try {
    const user = await checkServiceAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access.",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const id = Number(body.id);

    const title = body.title?.trim();
    const titleAmharic = body.titleAmharic?.trim() || null;
    const titleOromo = body.titleOromo?.trim() || null;
    const description =
      body.description?.trim();
    const category = body.category?.trim();
    const status = body.status;

    if (!id || Number.isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Valid service ID is required.",
        },
        { status: 400 }
      );
    }

    if (
      !title ||
      !description ||
      !category
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Title, description, and category are required.",
        },
        { status: 400 }
      );
    }

    if (
      !["ACTIVE", "INACTIVE"].includes(status)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid service status.",
        },
        { status: 400 }
      );
    }

    const existingService =
      await prisma.citizenService.findUnique({
        where: {
          id,
        },
      });

    if (!existingService) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Citizen service not found.",
        },
        { status: 404 }
      );
    }

    const service =
      await prisma.citizenService.update({
        where: {
          id,
        },
        data: {
          title,
          titleAmharic,
          titleOromo,
          description,
          category,
          status,
        },
      });

    return NextResponse.json({
      success: true,
      message:
        "Citizen service updated successfully.",
      service,
    });
  } catch (error) {
    console.error(
      "UPDATE SERVICE API ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to update citizen service.",
      },
      { status: 500 }
    );
  }
}

/*
 * DELETE
 * Delete a citizen service.
 */
export async function DELETE(
  request: Request
) {
  try {
    const user = await checkServiceAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized access.",
        },
        { status: 401 }
      );
    }

    /*
     * Read the service ID from:
     * /api/services?id=1
     */
    const { searchParams } =
      new URL(request.url);

    const id = Number(
      searchParams.get("id")
    );

    if (!id || Number.isNaN(id)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Valid service ID is required.",
        },
        { status: 400 }
      );
    }

    /*
     * Check that the service exists.
     */
    const existingService =
      await prisma.citizenService.findUnique({
        where: {
          id,
        },
      });

    if (!existingService) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Citizen service not found.",
        },
        { status: 404 }
      );
    }

    /*
     * Delete the service.
     */
    await prisma.citizenService.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message:
        "Citizen service deleted successfully.",
    });
  } catch (error) {
    console.error(
      "DELETE SERVICE API ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to delete citizen service.",
      },
      { status: 500 }
    );
  }
}

