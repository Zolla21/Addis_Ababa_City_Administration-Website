import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { getSessionUser } from "@/lib/auth";

const ALLOWED_ROLES = [
  "SUPER_ADMIN",
  "PROJECT_MANAGER",
  "CONTENT_MANAGER",
  "SERVICE_OFFICER",
];

const OFFICER_ROLES = [
  "SUPER_ADMIN",
  "PROJECT_MANAGER",
  "CONTENT_MANAGER",
  "SERVICE_OFFICER",
];

const ALLOWED_STATUSES = [
  "NEW",
  "UNDER_REVIEW",
  "ASSIGNED",
  "IN_PROGRESS",
  "RESPONDED",
  "CLOSED",
  "READ",
  "RESOLVED",
];

const ALLOWED_PRIORITIES = [
  "LOW",
  "MEDIUM",
  "HIGH",
  "URGENT",
];

async function checkContactMessageAccess() {
  const user = await getSessionUser();

  if (!user || !ALLOWED_ROLES.includes(user.role)) {
    return null;
  }

  return user;
}

/* =========================
   GET
========================= */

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

    const [messages, officers] = await Promise.all([
      prisma.contactMessage.findMany({
        orderBy: {
          createdAt: "desc",
        },
      }),

      prisma.user.findMany({
        where: {
          role: {
            in: OFFICER_ROLES,
          },
          status: "Active",
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
        },
        orderBy: {
          name: "asc",
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      messages,
      officers,
    });
  } catch (error) {
    console.error(
      "GET CONTACT MESSAGES ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to load contact messages.",
      },
      { status: 500 }
    );
  }
}

/* =========================
   PATCH
========================= */

export async function PATCH(
  request: Request
) {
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

    const existingMessage =
      await prisma.contactMessage.findUnique({
        where: {
          id,
        },
      });

    if (!existingMessage) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Contact request was not found.",
        },
        { status: 404 }
      );
    }

    const hasStatus =
      Object.prototype.hasOwnProperty.call(
        body,
        "status"
      );

    const hasPriority =
      Object.prototype.hasOwnProperty.call(
        body,
        "priority"
      );

    const hasDepartment =
      Object.prototype.hasOwnProperty.call(
        body,
        "assignedDepartment"
      );

    const hasAssignedTo =
      Object.prototype.hasOwnProperty.call(
        body,
        "assignedTo"
      );

    const hasResponseMessage =
      Object.prototype.hasOwnProperty.call(
        body,
        "responseMessage"
      );

    if (
      !hasStatus &&
      !hasPriority &&
      !hasDepartment &&
      !hasAssignedTo &&
      !hasResponseMessage
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "No changes were provided.",
        },
        { status: 400 }
      );
    }

    const data: {
      status?: string;
      priority?: string;
      assignedDepartment?: string | null;
      assignedTo?: number | null;
      responseMessage?: string | null;
      respondedAt?: Date;
    } = {};

    /* Status */

    if (hasStatus) {
      const status =
        body.status
          ?.toString()
          .trim()
          .toUpperCase();

      if (!ALLOWED_STATUSES.includes(status)) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Invalid request status.",
          },
          { status: 400 }
        );
      }

      data.status = status;
    }

    /* Priority */

    if (hasPriority) {
      const priority =
        body.priority
          ?.toString()
          .trim()
          .toUpperCase();

      if (
        !ALLOWED_PRIORITIES.includes(
          priority
        )
      ) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Invalid priority.",
          },
          { status: 400 }
        );
      }

      data.priority = priority;
    }

    /* Department */

    if (hasDepartment) {
      const department =
        body.assignedDepartment
          ?.toString()
          .trim() || null;

      if (
        department &&
        department.length > 150
      ) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Department name must not exceed 150 characters.",
          },
          { status: 400 }
        );
      }

      data.assignedDepartment =
        department;
    }

    /* Assigned Officer */

    if (hasAssignedTo) {
      let assignedTo:
        | number
        | null = null;

      if (
        body.assignedTo !== null &&
        body.assignedTo !== ""
      ) {
        assignedTo = Number(
          body.assignedTo
        );

        if (
          !Number.isInteger(
            assignedTo
          ) ||
          assignedTo <= 0
        ) {
          return NextResponse.json(
            {
              success: false,
              message:
                "Invalid assigned officer.",
            },
            { status: 400 }
          );
        }

        const officer =
          await prisma.user.findFirst({
            where: {
              id: assignedTo,
              status: "Active",
              role: {
                in: OFFICER_ROLES,
              },
            },
          });

        if (!officer) {
          return NextResponse.json(
            {
              success: false,
              message:
                "Selected officer is not available.",
            },
            { status: 400 }
          );
        }
      }

      data.assignedTo =
        assignedTo;
    }

    /* Response */

    if (hasResponseMessage) {
      const responseMessage =
        body.responseMessage
          ?.toString()
          .trim() || null;

      if (
        responseMessage &&
        responseMessage.length > 5000
      ) {
        return NextResponse.json(
          {
            success: false,
            message:
              "Response message must not exceed 5000 characters.",
          },
          { status: 400 }
        );
      }

      data.responseMessage =
        responseMessage;
    }

    /*
      Automatically record response date
      when the request becomes RESPONDED.
    */

    const resultingStatus =
      data.status ??
      existingMessage.status;

    const resultingResponse =
      hasResponseMessage
        ? data.responseMessage
        : existingMessage.responseMessage;

    if (
      resultingStatus === "RESPONDED" &&
      resultingResponse
    ) {
      data.respondedAt =
        existingMessage.respondedAt ??
        new Date();
    }

    const updatedMessage =
      await prisma.contactMessage.update({
        where: {
          id,
        },
        data,
      });

    return NextResponse.json({
      success: true,
      message:
        "Contact request updated successfully.",
      contactMessage:
        updatedMessage,
    });
  } catch (error) {
    console.error(
      "UPDATE CONTACT MESSAGE ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to update contact request.",
      },
      { status: 500 }
    );
  }
}

/* =========================
   DELETE
========================= */

export async function DELETE(
  request: Request
) {
  try {
    const user =
      await checkContactMessageAccess();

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

    if (
      !Number.isInteger(id) ||
      id <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "A valid message ID is required.",
        },
        { status: 400 }
      );
    }

    const existingMessage =
      await prisma.contactMessage.findUnique({
        where: {
          id,
        },
      });

    if (!existingMessage) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Contact request was not found.",
        },
        { status: 404 }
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
        "Contact request deleted successfully.",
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
          "Unable to delete contact request.",
      },
      { status: 500 }
    );
  }
}