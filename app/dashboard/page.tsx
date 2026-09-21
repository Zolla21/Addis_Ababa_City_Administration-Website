
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getRolePermissions } from "@/lib/permissions";

type CurrentUser = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const roleLabels: Record<string, string> = {
  ADMIN: "Super Admin",
  MANAGER: "Manager",
  PROJECT_MANAGER: "Project Manager",
  SERVICE_OFFICER: "Service Officer",
  CONTENT_MANAGER: "Content Manager",
};

const managementCards = [
  {
    permission: "users",
    title: "User Management",
    description:
      "Manage system users, roles, permissions, and account status.",
    href: "/dashboard/users",
    icon: "👥",
    label: "Manage Users",
  },
  {
    permission: "services",
    title: "Citizen Services",
    description:
      "Manage city services and information available to citizens.",
    href: "/dashboard/services",
    icon: "⚙",
    label: "Manage Services",
  },
  {
    permission: "projects",
    title: "Projects",
    description:
      "Manage city development projects, locations, and progress.",
    href: "/dashboard/projects",
    icon: "📁",
    label: "Manage Projects",
  },
  {
    permission: "news",
    title: "News Management",
    description:
      "Create and manage news, announcements, events, and publications.",
    href: "/dashboard/news",
    icon: "📰",
    label: "Manage News",
  },
  {
    permission: "contact-messages",
    title: "Contact Messages",
    description:
      "Review and manage messages submitted by citizens through the website.",
    href: "/dashboard/contact-messages",
    icon: "✉",
    label: "View Messages",
  },
  {
    permission: "reports",
    title: "Reports",
    description:
      "View administration reports and system performance information.",
    href: "/dashboard/reports",
    icon: "📊",
    label: "View Reports",
  },
  {
    permission: "settings",
    title: "System Settings",
    description:
      "Manage system configuration and administration settings.",
    href: "/dashboard/settings",
    icon: "⚙",
    label: "Open Settings",
  },
];

export default function DashboardPage() {
  const [user, setUser] = useState<CurrentUser | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadCurrentUser();
  }, []);

  const loadCurrentUser = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/me");
      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message || "Unable to load user information."
        );
        return;
      }

      setUser(data.user);
    } catch (error) {
      console.error("LOAD CURRENT USER ERROR:", error);

      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/logout", {
        method: "POST",
      });

      window.location.href = "/login";
    } catch (error) {
      console.error("LOGOUT ERROR:", error);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-4">
        <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="h-1 w-full bg-[#D4A72C]" />

          <div className="p-7 text-center">
            <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-gray-200 border-t-[#123B5D]" />

            <p className="text-sm font-semibold text-[#123B5D]">
              Loading dashboard...
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Please wait a moment.
            </p>
          </div>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="flex min-h-[65vh] items-center justify-center px-4">
        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="h-1 w-full bg-red-500" />

          <div className="p-7 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-xl font-bold text-red-600">
              !
            </div>

            <h1 className="mt-4 text-lg font-bold text-gray-800">
              Unable to load dashboard
            </h1>

            <p className="mt-2 text-sm text-red-600">
              {error || "Authentication required."}
            </p>

            <Link
              href="/login"
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#123B5D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B2A43]"
            >
              Go to Login
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const permissions = getRolePermissions(user.role);

  const roleLabel = roleLabels[user.role] || user.role;

  const visibleCards = managementCards.filter((card) =>
    permissions.includes(
      card.permission as Parameters<typeof permissions.includes>[0]
    )
  );

  return (
    <main className="w-full min-w-0 space-y-5 overflow-x-hidden">
      {/* Welcome Header */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#071F33] via-[#123B5D] to-[#174B73] shadow-md">
        <div className="absolute -right-16 -top-20 h-52 w-52 rounded-full border-[32px] border-white/5" />

        <div className="absolute -bottom-24 right-24 h-40 w-40 rounded-full border-[24px] border-[#D4A72C]/10" />

        <div className="relative z-10 p-5 sm:p-6 lg:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                Administration Portal
              </p>

              <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Welcome, {user.name}
              </h1>

              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/65 sm:text-sm">
                Manage Addis Ababa City Administration services,
                projects, news, users, and digital operations from one
                central portal.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-3.5 py-3 backdrop-blur-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4A72C] text-sm font-bold text-[#071F33]">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>

              <div className="min-w-0">
                <p className="text-[10px] text-white/50">
                  Signed in as
                </p>

                <p className="truncate text-sm font-bold text-white">
                  {roleLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
              Overview
            </p>

            <h2 className="mt-0.5 text-lg font-bold text-[#123B5D]">
              Administration at a Glance
            </h2>
          </div>

          <span className="hidden text-[11px] text-gray-400 sm:block">
            Current system overview
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {/* Services */}
          <div className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-gray-500">
                  Total Services
                </p>

                <p className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                  24
                </p>
              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#123B5D] text-base text-white">
                ⚙
              </div>
            </div>

            <p className="mt-3 text-[10px] font-medium text-gray-400">
              Available citizen services
            </p>
          </div>

          {/* Citizens */}
          <div className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-gray-500">
                  Citizens
                </p>

                <p className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                  12,540
                </p>
              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D4A72C] text-base">
                👥
              </div>
            </div>

            <p className="mt-3 text-[10px] font-medium text-gray-400">
              Registered citizens
            </p>
          </div>

          {/* Projects */}
          <div className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-gray-500">
                  Projects
                </p>

                <p className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                  18
                </p>
              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#123B5D] text-base text-white">
                📁
              </div>
            </div>

            <p className="mt-3 text-[10px] font-medium text-gray-400">
              Active development projects
            </p>
          </div>

          {/* News */}
          <div className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-gray-500">
                  News
                </p>

                <p className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                  36
                </p>
              </div>

              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D4A72C] text-base">
                📰
              </div>
            </div>

            <p className="mt-3 text-[10px] font-medium text-gray-400">
              Published news articles
            </p>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="h-1 w-full bg-[#D4A72C]" />

        <div className="p-4 sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                Quick Actions
              </p>

              <h2 className="mt-0.5 text-lg font-bold text-[#123B5D]">
                Administration Management
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                Select a module to manage its information and operations.
              </p>
            </div>

            <Link
              href="/"
              className="text-xs font-semibold text-[#123B5D] transition hover:text-[#D4A72C]"
            >
              View Public Website →
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {visibleCards.map((card) => (
              <div
                key={card.href}
                className="group flex min-w-0 flex-col rounded-xl border border-gray-200 bg-[#F8FAFB] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#D4A72C]/50 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#123B5D] text-base text-white transition group-hover:bg-[#D4A72C] group-hover:text-[#071F33]">
                    {card.icon}
                  </div>

                  <span className="text-sm text-gray-300 transition group-hover:text-[#D4A72C]">
                    →
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-bold text-[#123B5D]">
                  {card.title}
                </h3>

                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-gray-500">
                  {card.description}
                </p>

                <Link
                  href={card.href}
                  className="mt-4 inline-flex w-fit items-center rounded-lg bg-[#123B5D] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#D4A72C] hover:text-[#071F33]"
                >
                  {card.label}
                  <span className="ml-1.5">→</span>
                </Link>
              </div>
            ))}
          </div>

          {visibleCards.length === 0 && (
            <div className="mt-4 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-7 text-center">
              <p className="text-sm font-semibold text-gray-700">
                No management modules are available.
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Please contact an administrator if you need additional access.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Account + Security */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Account Information */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:col-span-2">
          <div className="h-1 w-full bg-[#D4A72C]" />

          <div className="p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#123B5D] text-sm text-white">
                👤
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A72C]">
                  Account
                </p>

                <h2 className="text-base font-bold text-[#123B5D]">
                  Account Information
                </h2>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-[#F4F7F9] p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Full Name
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                  {user.name}
                </p>
              </div>

              <div className="rounded-lg bg-[#F4F7F9] p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Email Address
                </p>

                <p className="mt-1 break-all text-sm font-semibold text-gray-800">
                  {user.email}
                </p>
              </div>

              <div className="rounded-lg bg-[#F4F7F9] p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Role
                </p>

                <p className="mt-1 text-sm font-semibold text-[#123B5D]">
                  {roleLabel}
                </p>
              </div>

              <div className="rounded-lg bg-[#F4F7F9] p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                  Access Level
                </p>

                <p className="mt-1 text-sm font-semibold text-[#123B5D]">
                  {permissions.length} Module
                  {permissions.length === 1 ? "" : "s"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="overflow-hidden rounded-2xl bg-[#123B5D] text-white shadow-sm">
          <div className="h-1 w-full bg-[#D4A72C]" />

          <div className="p-4 sm:p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#D4A72C] text-base text-[#071F33]">
              🔐
            </div>

            <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
              Security
            </p>

            <h2 className="mt-0.5 text-lg font-bold">
              Secure Administration
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-white/65">
              You are accessing a protected administration environment.
              Keep your credentials private and sign out when finished.
            </p>

            <button
              onClick={handleLogout}
              className="mt-4 w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#D4A72C] hover:text-[#071F33]"
            >
              Sign Out Securely
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="border-t border-gray-200 pb-2 pt-4 text-center">
        <p className="text-[10px] text-gray-400">
          Addis Ababa City Administration • Administration Portal • 2026
        </p>
      </div>
    </main>
  );
}

