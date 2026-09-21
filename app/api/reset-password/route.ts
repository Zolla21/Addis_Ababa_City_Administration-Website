
import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const token = body.token?.trim();
    const password = body.password;

    if (!token || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Reset token and new password are required.",
        },
        { status: 400 }
      );
    }

    /*
     * Basic password validation.
     */
    if (password.length < 8) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must contain at least 8 characters.",
        },
        { status: 400 }
      );
    }

    /*
     * Find the reset token.
     */
    const resetToken =
      await prisma.passwordResetToken.findUnique({
        where: {
          token,
        },
      });

    if (!resetToken) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid or expired password reset link.",
        },
        { status: 400 }
      );
    }

    /*
     * Check token expiration.
     */
    if (resetToken.expiresAt < new Date()) {
      await prisma.passwordResetToken.delete({
        where: {
          id: resetToken.id,
        },
      });

      return NextResponse.json(
        {
          success: false,
          message:
            "This password reset link has expired. Please request a new one.",
        },
        { status: 400 }
      );
    }

    /*
     * Hash the new password.
     */
    const hashedPassword = await bcrypt.hash(
      password,
      12
    );

    /*
     * Update the user's password.
     */
    await prisma.user.update({
      where: {
        id: resetToken.userId,
      },
      data: {
        password: hashedPassword,
        updatedAt: new Date(),
      },
    });

    /*
     * Delete the token after successful use.
     */
    await prisma.passwordResetToken.delete({
      where: {
        id: resetToken.id,
      },
    });

    /*
     * Invalidate existing sessions so the user
     * must log in again using the new password.
     */
    await prisma.session.deleteMany({
      where: {
        userId: resetToken.userId,
      },
    });

    return NextResponse.json({
      success: true,
      message:
        "Your password has been reset successfully. You can now log in with your new password.",
    });
  } catch (error) {
    console.error("RESET PASSWORD API ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "An unexpected server error occurred.",
      },
      { status: 500 }
    );
  }
}

