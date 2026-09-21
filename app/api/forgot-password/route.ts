
import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import crypto from "crypto";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const email = body.email?.trim().toLowerCase();

    if (!email) {
      return NextResponse.json(
        {
          success: false,
          message: "Email address is required.",
        },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        email,
      },
    });

    /*
     * Always return the same message whether the
     * email exists or not.
     */
    if (!user) {
      return NextResponse.json({
        success: true,
        message:
          "If an account with that email exists, a password reset link has been sent.",
      });
    }

    /*
     * Remove any previous reset tokens for this user.
     */
    await prisma.passwordResetToken.deleteMany({
      where: {
        userId: user.id,
      },
    });

    /*
     * Generate a secure reset token.
     */
    const token = crypto.randomBytes(32).toString("hex");

    /*
     * Token expires after 30 minutes.
     */
    const expiresAt = new Date(
      Date.now() + 30 * 60 * 1000
    );

    await prisma.passwordResetToken.create({
      data: {
        token,
        userId: user.id,
        expiresAt,
      },
    });

    /*
     * Application URL.
     */
    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      "http://localhost:3000";

    const resetUrl =
      `${appUrl}/reset-password?token=${token}`;

    /*
     * Send password reset email.
     */
    const { error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: "Addis Ababa City Administration Password Reset",
      html: `
        <div style="font-family: Arial, sans-serif; background:#f4f7f9; padding:40px 20px;">
          <div style="max-width:600px; margin:0 auto; background:white; border-radius:10px; overflow:hidden; box-shadow:0 4px 15px rgba(0,0,0,0.08);">

            <div style="background:#123B5D; padding:25px; text-align:center;">
              <h1 style="color:white; margin:0; font-size:24px;">
                Addis Ababa City Administration
              </h1>
            </div>

            <div style="padding:35px;">
              <h2 style="color:#123B5D;">
                Password Reset Request
              </h2>

              <p style="color:#444; font-size:15px; line-height:1.6;">
                Hello ${user.name},
              </p>

              <p style="color:#444; font-size:15px; line-height:1.6;">
                We received a request to reset the password
                for your Addis Ababa City Administration account.
              </p>

              <p style="color:#444; font-size:15px; line-height:1.6;">
                Click the button below to create a new password.
              </p>

              <div style="text-align:center; margin:30px 0;">
                <a
                  href="${resetUrl}"
                  style="
                    display:inline-block;
                    background:#D4A72C;
                    color:#123B5D;
                    padding:13px 25px;
                    text-decoration:none;
                    border-radius:6px;
                    font-weight:bold;
                  "
                >
                  Reset My Password
                </a>
              </div>

              <p style="color:#666; font-size:14px; line-height:1.6;">
                This password reset link will expire in
                <strong>30 minutes</strong>.
              </p>

              <p style="color:#666; font-size:14px; line-height:1.6;">
                If you did not request a password reset,
                you can safely ignore this email.
              </p>

              <hr style="border:none; border-top:1px solid #eee; margin:30px 0;" />

              <p style="color:#888; font-size:12px; line-height:1.5;">
                For security reasons, this link can only be used once.
              </p>
            </div>

            <div style="background:#123B5D; padding:18px; text-align:center;">
              <p style="color:white; margin:0; font-size:12px;">
                Addis Ababa City Administration
              </p>
            </div>

          </div>
        </div>
      `,
    });

    if (error) {
      console.error(
        "RESEND EMAIL ERROR:",
        error
      );

      /*
       * Remove the token if email delivery fails.
       */
      await prisma.passwordResetToken.deleteMany({
        where: {
          userId: user.id,
        },
      });

      return NextResponse.json(
        {
          success: false,
          message:
            "We could not send the password reset email. Please try again later.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "If an account with that email exists, a password reset link has been sent.",
    });
  } catch (error) {
    console.error(
      "FORGOT PASSWORD API ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "An unexpected server error occurred.",
      },
      { status: 500 }
    );
  }
}

