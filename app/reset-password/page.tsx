
"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();

  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleResetPassword = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!token) {
      setError(
        "This password reset link is invalid or incomplete."
      );
      return;
    }

    if (!password || !confirmPassword) {
      setError("Please enter and confirm your new password.");
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Unable to reset your password. Please try again."
        );
        return;
      }

      if (data.success) {
        setSuccess(
          data.message ||
            "Your password has been reset successfully."
        );

        setPassword("");
        setConfirmPassword("");
      }
    } catch (error) {
      console.error("RESET PASSWORD ERROR:", error);

      setError(
        "Unable to connect to the server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden">

      {/* Background Image */}
      <Image
        src="/images/addis-ababa-city.jpg"
        alt="Addis Ababa City"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#071F33]/75" />

      {/* Decorative Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#071F33]/95 via-[#123B5D]/75 to-[#071F33]/90" />

      {/* Decorative Shapes */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full border border-white/10" />

      <div className="absolute -right-32 -bottom-32 h-96 w-96 rounded-full border border-[#D4A72C]/20" />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-5 py-10">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2">

          {/* Left Branding Section */}
          <div className="relative hidden min-h-[620px] overflow-hidden bg-[#123B5D] md:block">

            <Image
              src="/images/addis-ababa-city.jpg"
              alt="Addis Ababa"
              fill
              sizes="50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-br from-[#071F33]/95 via-[#123B5D]/75 to-[#071F33]/80" />

            <div className="relative z-10 flex h-full flex-col justify-between p-10">

              {/* Logo / Branding */}
              <div>

                <div className="mb-8 flex items-center gap-4">

                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white p-2 shadow-lg">

                    <Image
                      src="/images/ethiopia.jpg"
                      alt="Ethiopia"
                      width={52}
                      height={52}
                      className="h-full w-full rounded-lg object-cover"
                    />

                  </div>

                  <div>

                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D4A72C]">
                      Government Portal
                    </p>

                    <h2 className="mt-1 text-xl font-bold text-white">
                      Addis Ababa
                    </h2>

                  </div>

                </div>

                <div className="h-1 w-16 bg-[#D4A72C]" />

                <h1 className="mt-8 max-w-md text-4xl font-extrabold leading-tight text-white">
                  Create New Password
                </h1>

                <p className="mt-5 max-w-md text-base leading-relaxed text-white/75">
                  Secure your Addis Ababa City Administration
                  account by creating a new password.
                </p>

              </div>

              {/* Bottom Information */}
              <div>

                <div className="mb-5 grid grid-cols-3 gap-3">

                  <div className="rounded-lg border border-white/10 bg-white/10 p-4 backdrop-blur-sm">

                    <p className="text-2xl font-bold text-[#D4A72C]">
                      01
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Secure Link
                    </p>

                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/10 p-4 backdrop-blur-sm">

                    <p className="text-2xl font-bold text-[#D4A72C]">
                      02
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      New Password
                    </p>

                  </div>

                  <div className="rounded-lg border border-white/10 bg-white/10 p-4 backdrop-blur-sm">

                    <p className="text-2xl font-bold text-[#D4A72C]">
                      03
                    </p>

                    <p className="mt-1 text-xs text-white/70">
                      Account Access
                    </p>

                  </div>

                </div>

                <p className="text-xs text-white/50">
                  © 2026 Addis Ababa City Administration
                </p>

              </div>

            </div>

          </div>

          {/* Reset Password Section */}
          <div className="flex min-h-[620px] items-center justify-center bg-white px-6 py-10 sm:px-10">

            <div className="w-full max-w-md">

              {/* Mobile Branding */}
              <div className="mb-8 text-center md:hidden">

                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl bg-[#123B5D] p-2 shadow-md">

                  <Image
                    src="/images/ethiopia.jpg"
                    alt="Ethiopia"
                    width={52}
                    height={52}
                    className="h-full w-full rounded-lg object-cover"
                  />

                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4A72C]">
                  Government Portal
                </p>

                <h1 className="mt-2 text-xl font-bold text-[#123B5D]">
                  Addis Ababa City Administration
                </h1>

              </div>

              {/* Heading */}
              <div className="mb-8">

                <div className="mb-3 h-1 w-12 bg-[#D4A72C]" />

                <h2 className="text-3xl font-extrabold text-[#123B5D]">
                  Reset Password
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-gray-500">
                  Create a new password for your administration
                  portal account.
                </p>

              </div>

              {/* Error */}
              {error && (
                <div className="mb-6 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">

                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >

                    <path
                      fillRule="evenodd"
                      d="M18 10A8 8 0 1 1 2 10a8 8 0 0 1 16 0ZM9 5a1 1 0 0 1 2 0v4a1 1 0 1 1-2 0V5Zm1 8a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 10 13Z"
                      clipRule="evenodd"
                    />

                  </svg>

                  <span>{error}</span>

                </div>
              )}

              {/* Success */}
              {success && (
                <div className="mb-6 rounded-lg border border-green-200 bg-green-50 p-5">

                  <div className="flex items-start gap-3">

                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-700">

                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >

                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="m5 12 4 4L19 6"
                        />

                      </svg>

                    </div>

                    <div>

                      <p className="text-sm font-semibold text-green-800">
                        Password Reset Successful
                      </p>

                      <p className="mt-1 text-sm leading-relaxed text-green-700">
                        {success}
                      </p>

                    </div>

                  </div>

                  <Link
                    href="/login"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#123B5D] px-6 py-3 font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#0d2f4b] hover:shadow-lg"
                  >

                    Continue to Sign In

                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >

                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14M13 6l6 6-6 6"
                      />

                    </svg>

                  </Link>

                </div>
              )}

              {/* Invalid Token */}
              {!token && !success && (
                <div className="rounded-lg border border-red-200 bg-red-50 p-5">

                  <div className="flex items-start gap-3">

                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >

                      <path
                        fillRule="evenodd"
                        d="M18 10A8 8 0 1 1 2 10a8 8 0 0 1 16 0ZM9 5a1 1 0 0 1 2 0v4a1 1 0 1 1-2 0V5Zm1 8a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 10 13Z"
                        clipRule="evenodd"
                      />

                    </svg>

                    <div>

                      <p className="text-sm font-semibold text-red-800">
                        Invalid Reset Link
                      </p>

                      <p className="mt-1 text-sm leading-relaxed text-red-700">
                        This password reset link is missing or
                        invalid. Please request a new password
                        reset link.
                      </p>

                    </div>

                  </div>

                  <Link
                    href="/forgot-password"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#123B5D] px-6 py-3 font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#0d2f4b]"
                  >
                    Request New Link
                  </Link>

                </div>
              )}

              {/* Reset Form */}
              {token && !success && (
                <form
                  onSubmit={handleResetPassword}
                  className="space-y-5"
                >

                  {/* New Password */}
                  <div>

                    <label
                      htmlFor="password"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      New Password
                    </label>

                    <div className="relative">

                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">

                        <svg
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >

                          <rect
                            x="4"
                            y="10"
                            width="16"
                            height="10"
                            rx="2"
                          />

                          <path
                            strokeLinecap="round"
                            d="M8 10V7a4 4 0 0 1 8 0v3"
                          />

                        </svg>

                      </div>

                      <input
                        id="password"
                        type={
                          showPassword
                            ? "text"
                            : "password"
                        }
                        value={password}
                        onChange={(e) =>
                          setPassword(e.target.value)
                        }
                        placeholder="Enter your new password"
                        autoComplete="new-password"
                        required
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 py-3.5 pl-12 pr-12 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowPassword(!showPassword)
                        }
                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 transition hover:text-[#123B5D]"
                        aria-label={
                          showPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >

                        {showPassword ? (
                          <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >

                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 3l18 18"
                            />

                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10.6 10.6a2 2 0 0 0 2.8 2.8"
                            />

                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9.9 4.7A10.6 10.6 0 0 1 12 4.5c5.5 0 9 5.5 9 5.5a18.5 18.5 0 0 1-3.1 3.7M6.1 6.1C3.9 7.7 3 10 3 10s3.5 5.5 9 5.5c1.1 0 2.1-.2 3-.5"
                            />

                          </svg>
                        ) : (
                          <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >

                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 10s3.5-5.5 9-5.5S21 10 21 10s-3.5 5.5-9 5.5S3 10 3 10Z"
                            />

                            <circle
                              cx="12"
                              cy="10"
                              r="2.5"
                            />

                          </svg>
                        )}

                      </button>

                    </div>

                    <p className="mt-2 text-xs text-gray-400">
                      Password must contain at least 8
                      characters.
                    </p>

                  </div>

                  {/* Confirm Password */}
                  <div>

                    <label
                      htmlFor="confirmPassword"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Confirm New Password
                    </label>

                    <div className="relative">

                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">

                        <svg
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                        >

                          <rect
                            x="4"
                            y="10"
                            width="16"
                            height="10"
                            rx="2"
                          />

                          <path
                            strokeLinecap="round"
                            d="M8 10V7a4 4 0 0 1 8 0v3"
                          />

                        </svg>

                      </div>

                      <input
                        id="confirmPassword"
                        type={
                          showConfirmPassword
                            ? "text"
                            : "password"
                        }
                        value={confirmPassword}
                        onChange={(e) =>
                          setConfirmPassword(
                            e.target.value
                          )
                        }
                        placeholder="Confirm your new password"
                        autoComplete="new-password"
                        required
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 py-3.5 pl-12 pr-12 text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(
                            !showConfirmPassword
                          )
                        }
                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 transition hover:text-[#123B5D]"
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >

                        {showConfirmPassword ? (
                          <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >

                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 3l18 18"
                            />

                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M10.6 10.6a2 2 0 0 0 2.8 2.8"
                            />

                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9.9 4.7A10.6 10.6 0 0 1 12 4.5c5.5 0 9 5.5 9 5.5a18.5 18.5 0 0 1-3.1 3.7M6.1 6.1C3.9 7.7 3 10 3 10s3.5 5.5 9 5.5c1.1 0 2.1-.2 3-.5"
                            />

                          </svg>
                        ) : (
                          <svg
                            className="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          >

                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M3 10s3.5-5.5 9-5.5S21 10 21 10s-3.5 5.5-9 5.5S3 10 3 10Z"
                            />

                            <circle
                              cx="12"
                              cy="10"
                              r="2.5"
                            />

                          </svg>
                        )}

                      </button>

                    </div>

                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full overflow-hidden rounded-lg bg-[#123B5D] px-6 py-3.5 font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#0d2f4b] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                  >

                    <span className="relative z-10 flex items-center justify-center gap-2">

                      {loading ? (
                        <>
                          <svg
                            className="h-5 w-5 animate-spin"
                            viewBox="0 0 24 24"
                            fill="none"
                          >

                            <circle
                              cx="12"
                              cy="12"
                              r="9"
                              stroke="currentColor"
                              strokeWidth="3"
                              className="opacity-30"
                            />

                            <path
                              d="M21 12a9 9 0 0 1-9 9"
                              stroke="currentColor"
                              strokeWidth="3"
                              strokeLinecap="round"
                            />

                          </svg>

                          Resetting Password...
                        </>
                      ) : (
                        <>
                          Reset Password

                          <svg
                            className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >

                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 12h14M13 6l6 6-6 6"
                            />

                          </svg>
                        </>
                      )}

                    </span>

                    <span className="absolute inset-x-0 bottom-0 h-1 bg-[#D4A72C]" />

                  </button>

                </form>
              )}

              {/* Back to Login */}
              {!success && (
                <div className="mt-6 text-center">

                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#123B5D] transition hover:text-[#D4A72C]"
                  >

                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >

                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 12H5m7 6-6-6 6-6"
                      />

                    </svg>

                    Back to Sign In

                  </Link>

                </div>
              )}

              {/* Security Notice */}
              <div className="mt-8 border-t border-gray-100 pt-6">

                <div className="flex items-start gap-3">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4F7F9] text-[#123B5D]">

                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >

                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 3 5 6v5c0 4.6 2.9 8.1 7 10 4.1-1.9 7-5.4 7-10V6l-7-3Z"
                      />

                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m9.5 12 1.7 1.7 3.5-3.5"
                      />

                    </svg>

                  </div>

                  <div>

                    <p className="text-sm font-semibold text-gray-700">
                      Secure Password Recovery
                    </p>

                    <p className="mt-1 text-xs leading-relaxed text-gray-400">
                      Your new password is securely encrypted
                      and your reset link can only be used once.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

