
import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { getSessionUser } from "@/lib/auth";

async function checkContactMessageAccess() {
  const user = await getSessionUser();


const allowedRoles = [
  "SUPER_ADMIN",
  "PROJECT_MANAGER",
  "CONTENT_MANAGER",
  "SERVICE_OFFICER",
];



  if (!user || !allowedRoles.includes(user.role)) {
    return null;
  }

  return user;
}

// GET - Get all contact messages
export async function GET() {
  try {
    const user = await checkContactMessageAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const messages = await prisma.contactMessage.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      success: true,
      messages,
    });
  } catch (error) {
    console.error("GET CONTACT MESSAGES ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load contact messages.",
      },
      { status: 500 }
    );
  }
}

// PATCH - Update message status
export async function PATCH(request: Request) {
  try {
    const user = await checkContactMessageAccess();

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
    const status = body.status?.trim();

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "A valid message ID is required.",
        },
        { status: 400 }
      );
    }

    const allowedStatuses = [
      "NEW",
      "READ",
      "RESOLVED",
    ];

    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid message status.",
        },
        { status: 400 }
      );
    }

    const updatedMessage =
      await prisma.contactMessage.update({
        where: {
          id,
        },
        data: {
          status,
        },
      });

    return NextResponse.json({
      success: true,
      message:
        "Contact message status updated successfully.",
      contactMessage: updatedMessage,
    });
  } catch (error) {
    console.error(
      "UPDATE CONTACT MESSAGE ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update contact message.",
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete a contact message
export async function DELETE(request: Request) {
  try {
    const user = await checkContactMessageAccess();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const { searchParams } =
      new URL(request.url);

    const id = Number(
      searchParams.get("id")
    );

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "A valid message ID is required.",
        },
        { status: 400 }
      );
    }

    await prisma.contactMessage.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message:
        "Contact message deleted successfully.",
    });
  } catch (error) {
    console.error(
      "DELETE CONTACT MESSAGE ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to delete contact message.",
      },
      { status: 500 }
    );
  }
}

