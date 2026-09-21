
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/src/lib/prisma";
import { getSessionUser } from "@/lib/auth";

const allowedRoles = [
  "SUPER_ADMIN",
  "PROJECT_MANAGER",
  "SERVICE_OFFICER",
  "CONTENT_MANAGER",
];

const allowedStatuses = ["Active", "Inactive"];

async function checkSuperAdmin() {
  const user = await getSessionUser();

  if (!user || user.role !== "SUPER_ADMIN") {
    return null;
  }

  return user;
}

// GET - Get all users
export async function GET() {
  try {
    const admin = await checkSuperAdmin();

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const users = await prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      users,
    });
  } catch (error) {
    console.error("GET USERS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load users.",
      },
      { status: 500 }
    );
  }
}

// POST - Create new user
export async function POST(request: Request) {
  try {
    const admin = await checkSuperAdmin();

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const phone = body.phone?.trim() || null;
    const password = body.password;
    const role = body.role?.trim();
    const status = body.status?.trim();

    if (!name || name.length < 3) {
      return NextResponse.json(
        {
          success: false,
          message: "Name must contain at least 3 characters.",
        },
        { status: 400 }
      );
    }

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!password || password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must contain at least 8 characters.",
        },
        { status: 400 }
      );
    }

    if (!allowedRoles.includes(role)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid user role.",
        },
        { status: 400 }
      );
    }

    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid user status.",
        },
        { status: 400 }
      );
    }

    if (phone) {
      const cleanedPhone = phone.replace(/\s/g, "");

      const validPhone =
        /^(?:09|07)\d{8}$|^\+251(?:9|7)\d{8}$/.test(
          cleanedPhone
        );

      if (!validPhone) {
        return NextResponse.json(
          {
            success: false,
            message: "Please enter a valid Ethiopian phone number.",
          },
          { status: 400 }
        );
      }
    }

    const existingEmail = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    if (existingEmail) {
      return NextResponse.json(
        {
          success: false,
          message: "A user with this email already exists.",
        },
        { status: 409 }
      );
    }

    if (phone) {
      const cleanedPhone = phone.replace(/\s/g, "");

      const existingPhone = await prisma.user.findUnique({
        where: {
          phone: cleanedPhone,
        },
      });

      if (existingPhone) {
        return NextResponse.json(
          {
            success: false,
            message: "A user with this phone number already exists.",
          },
          { status: 409 }
        );
      }
    }

    const cleanedPhone = phone
      ? phone.replace(/\s/g, "")
      : null;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        phone: cleanedPhone,
        password: hashedPassword,
        role,
        status,
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "User created successfully.",
        user,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("CREATE USER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create user.",
      },
      { status: 500 }
    );
  }
}

// PUT - Update user
export async function PUT(request: Request) {
  try {
    const admin = await checkSuperAdmin();

    if (!admin) {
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
    const name = body.name?.trim();
    const email = body.email?.trim().toLowerCase();
    const phone = body.phone?.trim() || null;
    const password = body.password;
    const role = body.role?.trim();
    const status = body.status?.trim();

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        {
          success: false,
          message: "A valid user ID is required.",
        },
        { status: 400 }
      );
    }

    if (!name || name.length < 3) {
      return NextResponse.json(
        {
          success: false,
          message: "Name must contain at least 3 characters.",
        },
        { status: 400 }
      );
    }

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    if (!allowedRoles.includes(role)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid user role.",
        },
        { status: 400 }
      );
    }

    if (!allowedStatuses.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid user status.",
        },
        { status: 400 }
      );
    }

    if (password && password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must contain at least 8 characters.",
        },
        { status: 400 }
      );
    }

    if (phone) {
      const cleanedPhone = phone.replace(/\s/g, "");

      const validPhone =
        /^(?:09|07)\d{8}$|^\+251(?:9|7)\d{8}$/.test(
          cleanedPhone
        );

      if (!validPhone) {
        return NextResponse.json(
          {
            success: false,
            message: "Please enter a valid Ethiopian phone number.",
          },
          { status: 400 }
        );
      }
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 }
      );
    }

    const existingEmail = await prisma.user.findFirst({
      where: {
        email,
        NOT: {
          id,
        },
      },
    });

    if (existingEmail) {
      return NextResponse.json(
        {
          success: false,
          message: "A user with this email already exists.",
        },
        { status: 409 }
      );
    }

    const cleanedPhone = phone
      ? phone.replace(/\s/g, "")
      : null;

    if (cleanedPhone) {
      const existingPhone = await prisma.user.findFirst({
        where: {
          phone: cleanedPhone,
          NOT: {
            id,
          },
        },
      });

      if (existingPhone) {
        return NextResponse.json(
          {
            success: false,
            message: "A user with this phone number already exists.",
          },
          { status: 409 }
        );
      }
    }

    const updateData: {
      name: string;
      email: string;
      phone: string | null;
      role: string;
      status: string;
      password?: string;
    } = {
      name,
      email,
      phone: cleanedPhone,
      role,
      status,
    };

    if (password?.trim()) {
      updateData.password = await bcrypt.hash(
        password,
        10
      );
    }

    const updatedUser = await prisma.user.update({
      where: {
        id,
      },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "User updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("UPDATE USER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update user.",
      },
      { status: 500 }
    );
  }
}

// DELETE - Delete user
export async function DELETE(request: Request) {
  try {
    const admin = await checkSuperAdmin();

    if (!admin) {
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
          message: "A valid user ID is required.",
        },
        { status: 400 }
      );
    }

    if (id === admin.id) {
      return NextResponse.json(
        {
          success: false,
          message: "You cannot delete your own account.",
        },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found.",
        },
        { status: 404 }
      );
    }

    await prisma.user.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      success: true,
      message: "User deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE USER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete user.",
      },
      { status: 500 }
    );
  }
}
