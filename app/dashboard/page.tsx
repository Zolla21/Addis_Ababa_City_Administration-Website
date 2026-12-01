"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getRolePermissions } from "@/lib/permissions";
import DashboardPageHeader from "@/components/DashboardPageHeader";

type CurrentUser = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const roleLabels: Record<string, string> = {
  SUPER_ADMIN: "Super Admin",
  PROJECT_MANAGER: "Project Manager",
  CONTENT_MANAGER: "Content Manager",
  SERVICE_OFFICER: "Service Officer",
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
    permission: "service-requests",
    title: "Service Requests",
    description:
      "Review, assign, process, and respond to citizen service requests.",
    href: "/dashboard/service-requests",
    icon: "📋",
    label: "Manage Requests",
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
      "Review and manage general messages submitted through the public website.",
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
  const [user, setUser] =
    useState<CurrentUser | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadCurrentUser();
  }, []);

  const loadCurrentUser = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "/api/me",
        {
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
            "Unable to load user information."
        );
        return;
      }

      setUser(data.user);
    } catch (error) {
      console.error(
        "LOAD CURRENT USER ERROR:",
        error
      );

      setError(
        "Unable to connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const response = await fetch(
        "/api/logout",
        {
          method: "POST",
          cache: "no-store",
        }
      );

      if (!response.ok) {
        console.error(
          "Logout request failed."
        );
        return;
      }

      window.location.replace(
        "/login"
      );
    } catch (error) {
      console.error(
        "LOGOUT ERROR:",
        error
      );
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-[500px] items-center justify-center">
        <div className="w-full max-w-sm overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="h-1 w-full bg-[#D4A72C]" />

          <div className="p-7 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#123B5D]" />

            <p className="mt-4 text-sm font-semibold text-[#123B5D]">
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
      <main className="flex min-h-[500px] items-center justify-center">
        <div className="w-full max-w-md overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="h-1 w-full bg-red-500" />

          <div className="p-7 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-xl font-bold text-red-600">
              !
            </div>

            <h1 className="mt-4 text-lg font-bold text-gray-800">
              Unable to load dashboard
            </h1>

            <p className="mt-2 text-sm text-red-600">
              {error ||
                "Authentication required."}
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

  const permissions =
    getRolePermissions(user.role);

  const roleLabel =
    roleLabels[user.role] ||
    user.role;

  const visibleCards =
    managementCards.filter((card) =>
      permissions.includes(
        card.permission as Parameters<
          typeof permissions.includes
        >[0]
      )
    );

  return (
    <main className="w-full min-w-0 overflow-x-hidden">
      <DashboardPageHeader
        title="Administration Dashboard"
        description="Manage city services, service requests, contact messages, projects, news, users, and administration operations."
        showDashboardLink={false}
        actions={<div className="flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-3 py-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4A72C] text-sm font-bold text-[#071F33]">
              {user.name
                ?.charAt(0)
                .toUpperCase() || "U"}
            </div>

            <div className="min-w-0">
              <p className="text-[10px] text-white/50">
                Welcome
              </p>

              <p className="max-w-[180px] truncate text-sm font-bold text-white">
                {user.name}
              </p>

              <p className="text-[10px] font-medium text-[#D4A72C]">
                {roleLabel}
              </p>
            </div>
          </div>}
      />

      <section className="py-5">
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
            Administration Overview
          </p>

          <h2 className="mt-1 text-xl font-bold text-[#123B5D]">
            System at a Glance
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Current administration information and
            operational statistics.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
          <OverviewCard
            title="Total Services"
            value="24"
            description="Available citizen services"
            icon="⚙"
            iconClass="bg-[#123B5D] text-white"
          />

          <OverviewCard
            title="Service Requests"
            value="128"
            description="Citizen service requests"
            icon="📋"
            iconClass="bg-[#D4A72C] text-[#071F33]"
          />

          <OverviewCard
            title="Contact Messages"
            value="46"
            description="General website messages"
            icon="✉"
            iconClass="bg-[#123B5D] text-white"
          />

          <OverviewCard
            title="Projects"
            value="18"
            description="Active development projects"
            icon="📁"
            iconClass="bg-[#D4A72C] text-[#071F33]"
          />

          <OverviewCard
            title="News"
            value="36"
            description="Published news articles"
            icon="📰"
            iconClass="bg-[#123B5D] text-white"
          />
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="h-1 w-full bg-[#D4A72C]" />

        <div className="p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
                Quick Access
              </p>

              <h2 className="mt-1 text-lg font-bold text-[#123B5D]">
                Administration Management
              </h2>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Select a module to manage its information
                and operations.
              </p>
            </div>

            <Link
              href="/"
              className="shrink-0 text-xs font-semibold text-[#123B5D] transition hover:text-[#D4A72C]"
            >
              View Public Website →
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleCards.map((card) => (
              <div
                key={card.href}
                className="group flex min-w-0 flex-col rounded-xl border border-gray-200 bg-[#F8FAFB] p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#D4A72C]/60 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123B5D] text-base text-white transition group-hover:bg-[#D4A72C] group-hover:text-[#071F33]">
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

                  <span className="ml-1.5">
                    →
                  </span>
                </Link>
              </div>
            ))}
          </div>

          {visibleCards.length === 0 && (
            <div className="mt-5 rounded-xl border border-dashed border-gray-300 bg-gray-50 p-7 text-center">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-lg">
                🔒
              </div>

              <p className="mt-3 text-sm font-semibold text-gray-700">
                No management modules are available.
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Please contact an administrator if you
                need additional access.
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm lg:col-span-2">
          <div className="h-1 w-full bg-[#D4A72C]" />

          <div className="p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123B5D] text-sm text-white">
                👤
              </div>

              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                  Account
                </p>

                <h2 className="text-base font-bold text-[#123B5D]">
                  Account Information
                </h2>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <AccountItem
                label="Full Name"
                value={user.name}
              />

              <AccountItem
                label="Email Address"
                value={user.email}
              />

              <AccountItem
                label="Role"
                value={roleLabel}
                valueClass="text-[#123B5D]"
              />

              <AccountItem
                label="Access Level"
                value={`${permissions.length} Module${
                  permissions.length === 1
                    ? ""
                    : "s"
                }`}
                valueClass="text-[#123B5D]"
              />
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl bg-[#123B5D] text-white shadow-sm">
          <div className="h-1 w-full bg-[#D4A72C]" />

          <div className="p-4 sm:p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4A72C] text-base text-[#071F33]">
              🔐
            </div>

            <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
              Security
            </p>

            <h2 className="mt-1 text-lg font-bold">
              Secure Administration
            </h2>

            <p className="mt-2 text-xs leading-relaxed text-white/65">
              You are accessing a protected administration
              environment. Keep your credentials private
              and sign out when finished.
            </p>

            <button
              onClick={handleLogout}
              className="mt-5 w-full rounded-lg border border-white/15 bg-white/10 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#D4A72C] hover:text-[#071F33]"
            >
              Sign Out Securely
            </button>
          </div>
        </div>
      </section>

      <footer className="mt-5 border-t border-gray-200 py-4 text-center">
        <p className="text-[10px] text-gray-400">
          Addis Ababa City Administration •
          Administration Portal • 2026
        </p>
      </footer>
    </main>
  );
}

function OverviewCard({
  title,
  value,
  description,
  icon,
  iconClass,
}: {
  title: string;
  value: string;
  description: string;
  icon: string;
  iconClass: string;
}) {
  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-medium text-gray-500">
            {title}
          </p>

          <p className="mt-1 text-2xl font-extrabold text-[#123B5D]">
            {value}
          </p>
        </div>

        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-base ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-3 text-[10px] font-medium text-gray-400">
        {description}
      </p>
    </div>
  );
}

function AccountItem({
  label,
  value,
  valueClass = "text-gray-800",
}: {
  label: string;
  value: string;
  valueClass?: string;
}) {
  return (
    <div className="rounded-lg bg-[#F4F7F9] p-3">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p
        className={`mt-1 break-words text-sm font-semibold ${valueClass}`}
      >
        {value}
      </p>
    </div>
  );
}
