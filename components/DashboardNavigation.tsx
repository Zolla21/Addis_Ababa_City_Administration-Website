"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getRolePermissions } from "@/lib/permissions";

type DashboardUser = {
  name: string;
  email: string;
  role: string;
};

type DashboardNavigationProps = {
  user: DashboardUser;
};

const navigationItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "⌂",
    permission: null,
  },
  {
    label: "User Management",
    href: "/dashboard/users",
    icon: "👥",
    permission: "users",
  },
  {
    label: "Citizen Services",
    href: "/dashboard/services",
    icon: "⚙",
    permission: "services",
  },
  {
    label: "Service Requests",
    href: "/dashboard/service-requests",
    icon: "📋",
    permission: "service-requests",
  },
  {
    label: "Projects",
    href: "/dashboard/projects",
    icon: "📁",
    permission: "projects",
  },
  {
    label: "News",
    href: "/dashboard/news",
    icon: "📰",
    permission: "news",
  },
  {
    label: "Contact Messages",
    href: "/dashboard/contact-messages",
    icon: "✉",
    permission: "contact-messages",
  },
  {
    label: "Reports",
    href: "/dashboard/reports",
    icon: "📊",
    permission: "reports",
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: "⚙",
    permission: "settings",
  },
];

export default function DashboardNavigation({
  user,
}: DashboardNavigationProps) {
  const pathname = usePathname();

  const permissions = getRolePermissions(user.role);

  const visibleNavigationItems =
    navigationItems.filter((item) => {
      if (item.permission === null) {
        return true;
      }

      return permissions.includes(
        item.permission as (typeof permissions)[number]
      );
    });

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }

    return pathname.startsWith(href);
  };

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/10 bg-[#071F33] text-white lg:block">
        <div className="flex h-full flex-col">

          <div className="border-b border-white/10 px-6 py-6">
            <Link
              href="/dashboard"
              className="flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border-2 border-[#D4A72C] bg-white shadow-lg">
                <img
                  src="/images/ethiopia.jpg"
                  alt="Ethiopia"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A72C]">
                  Addis Ababa
                </p>

                <h1 className="text-sm font-bold text-white">
                  Administration Portal
                </h1>
              </div>
            </Link>
          </div>

          <div className="border-b border-white/10 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D4A72C] font-bold text-[#071F33]">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {user.name}
                </p>

                <p className="truncate text-xs text-white/50">
                  {user.email}
                </p>

                <span className="mt-1 inline-block rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#D4A72C]">
                  {user.role === "SUPER_ADMIN"
                    ? "Super Admin"
                    : user.role}
                </span>
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-5">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white/35">
              Main Navigation
            </p>

            <div className="space-y-1">
              {visibleNavigationItems.map((item) => {
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-[#D4A72C] text-[#071F33] shadow-md"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base ${
                        active
                          ? "bg-[#071F33]/10"
                          : "bg-white/5 group-hover:bg-white/10"
                      }`}
                    >
                      {item.icon}
                    </span>

                    <span className="truncate">
                      {item.label}
                    </span>

                    {active && (
                      <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-[#071F33]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="border-t border-white/10 p-4">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/60 transition hover:bg-white/10 hover:text-white"
            >
              <span>←</span>

              <span>Back to Website</span>
            </Link>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071F33] text-white lg:hidden">
        <div className="flex items-center justify-between px-4 py-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-lg border border-[#D4A72C] bg-white">
              <img
                src="/images/ethiopia.jpg"
                alt="Ethiopia"
                className="h-full w-full object-cover"
              />
            </div>

            <div>
              <p className="text-[9px] font-bold uppercase tracking-wider text-[#D4A72C]">
                Addis Ababa
              </p>

              <p className="text-xs font-bold">
                Administration Portal
              </p>
            </div>
          </Link>

          <Link
            href="/dashboard"
            className="rounded-lg bg-[#D4A72C] px-3 py-2 text-xs font-bold text-[#071F33]"
          >
            Dashboard
          </Link>
        </div>

        <div className="border-t border-white/10 px-3 py-3">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {visibleNavigationItems.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                    active
                      ? "bg-[#D4A72C] text-[#071F33]"
                      : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.icon}</span>

                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </header>
    </>
  );
}
