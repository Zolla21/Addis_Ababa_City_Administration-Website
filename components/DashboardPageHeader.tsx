import Link from "next/link";
import type { ReactNode } from "react";

type DashboardPageHeaderProps = {
  title: string;
  description: string;
  eyebrow?: string;
  actions?: ReactNode;
  showDashboardLink?: boolean;
};

export default function DashboardPageHeader({
  title,
  description,
  eyebrow = "Addis Ababa City Administration",
  actions,
  showDashboardLink = true,
}: DashboardPageHeaderProps) {
  return (
    <header className="min-h-[112px] overflow-hidden rounded-xl bg-gradient-to-br from-[#071F33] via-[#123B5D] to-[#174B73] text-white shadow-md">
      <div className="h-1 w-full bg-[#D4A72C]" />
      <div className="flex min-h-[108px] flex-col justify-center gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
            {eyebrow}
          </p>
          <h1 className="mt-1 text-xl font-bold leading-tight sm:text-2xl">
            {title}
          </h1>
          <p className="mt-1 line-clamp-2 text-xs leading-5 text-white/65 sm:text-sm">
            {description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
          {showDashboardLink && (
            <Link
              href="/dashboard"
              className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#D4A72C] px-4 py-2 text-xs font-bold text-[#071F33] transition hover:bg-[#F0C95E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Dashboard
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
