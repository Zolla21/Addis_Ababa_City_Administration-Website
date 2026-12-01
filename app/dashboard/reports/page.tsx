"use client";

import { useEffect, useState } from "react";
import DashboardPageHeader from "@/components/DashboardPageHeader";

type Period =
  | "today"
  | "month"
  | "3months"
  | "6months"
  | "year"
  | "all"
  | "custom";

interface ReportData {
  period: {
    name: string;
    from: string | null;
    to: string | null;
  };

  overview: {
    totalServices: number;
    activeServices: number;
    inactiveServices: number;
    totalProjects: number;
    totalNews: number;
    totalUsers: number;
    activeUsers: number;
    inactiveUsers: number;
    totalRequests: number;
  };

  projectStatusReport: {
    status: string;
    total: number;
  }[];

  newsStatusReport: {
    status: string;
    total: number;
  }[];

  serviceCategoryReport: {
    category: string;
    total: number;
  }[];

  requestStatusReport: {
    status: string;
    total: number;
  }[];

  requestPriorityReport: {
    priority: string;
    total: number;
  }[];

  requestTypeReport: {
    requestType: string;
    total: number;
  }[];

  monthlyRequestTrend: {
    year: number;
    month: number;
    label: string;
    total: number;
  }[];

  activity: {
    id: string;
    type: string;
    title: string;
    description: string;
    status: string;
    createdAt: string;
  }[];
}

interface ReportCardProps {
  title: string;
  value: number;
  description?: string;
}

function ReportCard({
  title,
  value,
  description,
}: ReportCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold text-[#071F33]">
        {value.toLocaleString()}
      </p>

      {description && (
        <p className="mt-1 text-xs text-gray-500">
          {description}
        </p>
      )}
    </div>
  );
}

interface MiniStatProps {
  label: string;
  value: number;
}

function MiniStat({
  label,
  value,
}: MiniStatProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </p>

      <p className="mt-1 text-2xl font-bold text-[#071F33]">
        {value.toLocaleString()}
      </p>
    </div>
  );
}

function formatStatus(status: string) {
  return status
    .replaceAll("_", " ")
    .toLowerCase()
    .replace(/\b\w/g, (letter) =>
      letter.toUpperCase()
    );
}

function getStatusClass(status: string) {
  const normalized = status.toUpperCase();

  if (
    normalized === "ACTIVE" ||
    normalized === "PUBLISHED" ||
    normalized === "COMPLETED" ||
    normalized === "RESPONDED" ||
    normalized === "CLOSED"
  ) {
    return "bg-green-100 text-green-700";
  }

  if (
    normalized === "ONGOING" ||
    normalized === "IN_PROGRESS" ||
    normalized === "UNDER_REVIEW" ||
    normalized === "ASSIGNED"
  ) {
    return "bg-blue-100 text-blue-700";
  }

  if (
    normalized === "PENDING" ||
    normalized === "PLANNED" ||
    normalized === "DRAFT"
  ) {
    return "bg-yellow-100 text-yellow-700";
  }

  if (
    normalized === "URGENT" ||
    normalized === "HIGH" ||
    normalized === "SUSPENDED"
  ) {
    return "bg-red-100 text-red-700";
  }

  return "bg-gray-100 text-gray-700";
}

function formatDate(date: string) {
  return new Date(date).toLocaleString(
    "en-US",
    {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );
}

function formatPeriodName(
  period: Period
) {
  switch (period) {
    case "today":
      return "Today";

    case "month":
      return "This Month";

    case "3months":
      return "Last 3 Months";

    case "6months":
      return "Last 6 Months";

    case "year":
      return "This Year";

    case "custom":
      return "Custom Date Range";

    default:
      return "All Time";
  }
}

export default function ReportsPage() {
  const [data, setData] =
    useState<ReportData | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [period, setPeriod] =
    useState<Period>("year");

  const [fromDate, setFromDate] =
    useState("");

  const [toDate, setToDate] =
    useState("");

  const loadReports = async (
    selectedPeriod: Period = period,
    selectedFrom = fromDate,
    selectedTo = toDate
  ) => {
    try {
      setLoading(true);
      setError("");

      const params =
        new URLSearchParams();

      params.set(
        "period",
        selectedPeriod
      );

      if (
        selectedPeriod === "custom"
      ) {
        if (
          !selectedFrom ||
          !selectedTo
        ) {
          setError(
            "Please select both start and end dates."
          );

          setLoading(false);

          return;
        }

        params.set(
          "from",
          selectedFrom
        );

        params.set(
          "to",
          selectedTo
        );
      }

      const response =
        await fetch(
          `/api/reports?${params.toString()}`,
          {
            cache: "no-store",
          }
        );

      const result =
        await response.json();

      if (
        !response.ok ||
        !result.success
      ) {
        throw new Error(
          result.message ||
            "Unable to load reports."
        );
      }

      setData(
        result as ReportData
      );
    } catch (error) {
      console.error(
        "LOAD REPORTS ERROR:",
        error
      );

      setError(
        error instanceof Error
          ? error.message
          : "Unable to load reports."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReports("year");
  }, []);

  const handlePeriodChange = (
    value: Period
  ) => {
    setPeriod(value);

    if (value !== "custom") {
      loadReports(
        value,
        fromDate,
        toDate
      );
    }
  };

  const handleCustomSearch = () => {
    loadReports(
      "custom",
      fromDate,
      toDate
    );
  };

  if (loading && !data) {
    return (
      <div className="flex min-h-[500px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#D4A72C]" />

          <p className="mt-4 text-sm text-gray-500">
            Loading administration reports...
          </p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <h2 className="text-lg font-semibold text-red-700">
          Unable to Load Reports
        </h2>

        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>

        <button
          onClick={() =>
            loadReports()
          }
          className="mt-4 rounded-lg bg-[#071F33] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#0B2E4A]"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  const {
    overview,
    projectStatusReport,
    newsStatusReport,
    serviceCategoryReport,
    requestStatusReport,
    requestPriorityReport,
    requestTypeReport,
    monthlyRequestTrend,
    activity,
  } = data;

  const maximumMonthlyRequests =
    Math.max(
      ...monthlyRequestTrend.map(
        (item) => item.total
      ),
      1
    );

  return (
    <main className="w-full min-w-0 overflow-x-hidden bg-[#F4F7F9]">
      <DashboardPageHeader
        title="Administration Reports"
        description="Monitor administration services, projects, news, users and citizen requests."
        actions={(
          <button onClick={() => loadReports()} disabled={loading} className="inline-flex min-h-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60">
            {loading ? "Refreshing..." : "Refresh Reports"}
          </button>
        )}
      />

      <section className="w-full min-w-0 py-5">
        {error && data && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <section className="mb-6">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
                Administration Analytics
              </p>

              <h2 className="mt-1 text-xl font-bold text-[#123B5D]">
                Reports and Performance Overview
              </h2>

              <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                Review administration statistics and citizen service activity.
              </p>
            </div>
          </div>

          <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-lg font-semibold text-[#071F33]">
                Report Period
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Select the period used to calculate administration statistics.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                {
                  value: "today" as Period,
                  label: "Today",
                },
                {
                  value: "month" as Period,
                  label: "This Month",
                },
                {
                  value: "3months" as Period,
                  label: "Last 3 Months",
                },
                {
                  value: "6months" as Period,
                  label: "Last 6 Months",
                },
                {
                  value: "year" as Period,
                  label: "This Year",
                },
                {
                  value: "all" as Period,
                  label: "All Time",
                },
                {
                  value: "custom" as Period,
                  label: "Custom Range",
                },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() =>
                    handlePeriodChange(
                      item.value
                    )
                  }
                  className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                    period === item.value
                      ? "border-[#071F33] bg-[#071F33] text-white"
                      : "border-gray-200 bg-white text-gray-600 hover:border-[#071F33] hover:text-[#071F33]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {period === "custom" && (
              <div className="mt-5 rounded-lg border border-gray-200 bg-gray-50 p-4">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      Start Date
                    </label>

                    <input
                      type="date"
                      value={fromDate}
                      onChange={(event) =>
                        setFromDate(
                          event.target.value
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#071F33] focus:ring-1 focus:ring-[#071F33]"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                      End Date
                    </label>

                    <input
                      type="date"
                      value={toDate}
                      onChange={(event) =>
                        setToDate(
                          event.target.value
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#071F33] focus:ring-1 focus:ring-[#071F33]"
                    />
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={
                        handleCustomSearch
                      }
                      className="w-full rounded-lg bg-[#071F33] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#0B2E4A]"
                    >
                      Generate Report
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="mt-3 text-sm text-red-600">
                    {error}
                  </p>
                )}
              </div>
            )}

            <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
              <span className="font-medium text-[#071F33]">
                Current period:
              </span>

              <span>
                {formatPeriodName(
                  period
                )}
              </span>
            </div>
          </section>
        </section>

        <section>
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
              Key Statistics
            </p>

            <h2 className="mt-1 text-lg font-semibold text-[#071F33]">
              Administration Overview
            </h2>

            <p className="text-sm text-gray-500">
              Statistics for the selected reporting period.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ReportCard
              title="Total Services"
              value={
                overview.totalServices
              }
              description={`${overview.activeServices} active services`}
            />

            <ReportCard
              title="Total Projects"
              value={
                overview.totalProjects
              }
            />

            <ReportCard
              title="Total News"
              value={
                overview.totalNews
              }
            />

            <ReportCard
              title="Service Requests"
              value={
                overview.totalRequests
              }
              description="Citizen requests received"
            />
          </div>
        </section>

        <section className="mt-6 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
              Data Analysis
            </p>

            <h2 className="mt-1 text-lg font-semibold text-[#071F33]">
              Visual Analytics
            </h2>

            <p className="text-sm text-gray-500">
              Visual summary for the selected period.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
              <h3 className="text-base font-semibold text-[#071F33]">
                Monthly Service Request Trend
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Service requests received during the selected period.
              </p>
            </div>

            {monthlyRequestTrend.length ===
            0 ? (
              <p className="text-sm text-gray-500">
                No request trend data available.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <div className="flex h-72 min-w-[650px] items-end gap-3 border-b border-gray-200 px-2 pb-8 sm:gap-5">
                  {monthlyRequestTrend.map(
                    (item) => {
                      const height =
                        item.total === 0
                          ? 4
                          : Math.max(
                              (item.total /
                                maximumMonthlyRequests) *
                                100,
                              8
                            );

                      return (
                        <div
                          key={`${item.year}-${item.month}`}
                          className="flex h-full min-w-[40px] flex-1 flex-col items-center justify-end"
                        >
                          <span className="mb-2 text-xs font-semibold text-[#071F33]">
                            {item.total}
                          </span>

                          <div
                            className="w-full max-w-[46px] rounded-t-md bg-[#071F33] transition-all duration-500 hover:bg-[#0B2E4A]"
                            style={{
                              height: `${height}%`,
                            }}
                            title={`${item.label} ${item.year}: ${item.total} requests`}
                          />

                          <span className="mt-2 text-xs text-gray-500">
                            {item.label}
                          </span>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-base font-semibold text-[#071F33]">
                Request Status Distribution
              </h3>

              <div className="mt-6 space-y-5">
                {requestStatusReport.map(
                  (item) => {
                    const percentage =
                      overview.totalRequests >
                      0
                        ? Math.round(
                            (item.total /
                              overview.totalRequests) *
                              100
                          )
                        : 0;

                    return (
                      <div
                        key={item.status}
                      >
                        <div className="mb-2 flex justify-between">
                          <span className="text-sm font-medium text-gray-700">
                            {formatStatus(
                              item.status
                            )}
                          </span>

                          <span className="text-sm font-semibold text-[#071F33]">
                            {item.total}
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className="h-full rounded-full bg-[#071F33]"
                            style={{
                              width: `${percentage}%`,
                            }}
                          />
                        </div>

                        <p className="mt-1 text-right text-xs text-gray-400">
                          {percentage}%
                        </p>
                      </div>
                    );
                  }
                )}

                {requestStatusReport.length ===
                  0 && (
                  <p className="text-sm text-gray-500">
                    No request status data.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-base font-semibold text-[#071F33]">
                Request Priority Distribution
              </h3>

              <div className="mt-6 space-y-5">
                {requestPriorityReport.map(
                  (item) => {
                    const percentage =
                      overview.totalRequests >
                      0
                        ? Math.round(
                            (item.total /
                              overview.totalRequests) *
                              100
                          )
                        : 0;

                    return (
                      <div
                        key={item.priority}
                      >
                        <div className="mb-2 flex justify-between">
                          <span className="text-sm font-medium text-gray-700">
                            {formatStatus(
                              item.priority
                            )}
                          </span>

                          <span className="text-sm font-semibold text-[#071F33]">
                            {item.total}
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className="h-full rounded-full bg-[#D4A72C]"
                            style={{
                              width: `${percentage}%`,
                            }}
                          />
                        </div>

                        <p className="mt-1 text-right text-xs text-gray-400">
                          {percentage}%
                        </p>
                      </div>
                    );
                  }
                )}

                {requestPriorityReport.length ===
                  0 && (
                  <p className="text-sm text-gray-500">
                    No priority data.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-base font-semibold text-[#071F33]">
                Project Status
              </h3>

              <div className="mt-6 space-y-5">
                {projectStatusReport.map(
                  (item) => {
                    const maximum =
                      Math.max(
                        ...projectStatusReport.map(
                          (entry) =>
                            entry.total
                        ),
                        1
                      );

                    const percentage =
                      (item.total /
                        maximum) *
                      100;

                    return (
                      <div
                        key={item.status}
                      >
                        <div className="mb-2 flex justify-between">
                          <span className="text-sm font-medium text-gray-700">
                            {formatStatus(
                              item.status
                            )}
                          </span>

                          <span className="text-sm font-semibold text-[#071F33]">
                            {item.total}
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className="h-full rounded-full bg-[#071F33]"
                            style={{
                              width: `${percentage}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  }
                )}

                {projectStatusReport.length ===
                  0 && (
                  <p className="text-sm text-gray-500">
                    No project data.
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-base font-semibold text-[#071F33]">
                News Status
              </h3>

              <div className="mt-6 space-y-5">
                {newsStatusReport.map(
                  (item) => {
                    const maximum =
                      Math.max(
                        ...newsStatusReport.map(
                          (entry) =>
                            entry.total
                        ),
                        1
                      );

                    const percentage =
                      (item.total /
                        maximum) *
                      100;

                    return (
                      <div
                        key={item.status}
                      >
                        <div className="mb-2 flex justify-between">
                          <span className="text-sm font-medium text-gray-700">
                            {formatStatus(
                              item.status
                            )}
                          </span>

                          <span className="text-sm font-semibold text-[#071F33]">
                            {item.total}
                          </span>
                        </div>

                        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className="h-full rounded-full bg-[#D4A72C]"
                            style={{
                              width: `${percentage}%`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  }
                )}

                {newsStatusReport.length ===
                  0 && (
                  <p className="text-sm text-gray-500">
                    No news data.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="text-base font-semibold text-[#071F33]">
              Service Category Distribution
            </h3>

            <div className="mt-6 space-y-5">
              {serviceCategoryReport.map(
                (item) => {
                  const maximum =
                    Math.max(
                      ...serviceCategoryReport.map(
                        (entry) =>
                          entry.total
                      ),
                      1
                    );

                  const percentage =
                    (item.total /
                      maximum) *
                    100;

                  return (
                    <div
                      key={item.category}
                    >
                      <div className="mb-2 flex justify-between">
                        <span className="text-sm font-medium text-gray-700">
                          {item.category}
                        </span>

                        <span className="text-sm font-semibold text-[#071F33]">
                          {item.total}
                        </span>
                      </div>

                      <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                        <div
                          className="h-full rounded-full bg-[#071F33]"
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                }
              )}

              {serviceCategoryReport.length ===
                0 && (
                <p className="text-sm text-gray-500">
                  No service category data.
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
              Administration Accounts
            </p>

            <h2 className="mt-1 text-lg font-semibold text-[#071F33]">
              User Statistics
            </h2>

            <p className="text-sm text-gray-500">
              Administration system user accounts.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <MiniStat
              label="Total Users"
              value={
                overview.totalUsers
              }
            />

            <MiniStat
              label="Active Users"
              value={
                overview.activeUsers
              }
            />

            <MiniStat
              label="Inactive Users"
              value={
                overview.inactiveUsers
              }
            />
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
              Citizen Communication
            </p>

            <h2 className="mt-1 text-lg font-semibold text-[#071F33]">
              Request Types
            </h2>

            <p className="text-sm text-gray-500">
              Distribution of citizen request categories.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {requestTypeReport.map(
              (item) => (
                <div
                  key={item.requestType}
                  className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-4 transition hover:border-[#D4A72C] hover:bg-white"
                >
                  <span className="text-sm text-gray-700">
                    {formatStatus(
                      item.requestType
                    )}
                  </span>

                  <span className="rounded-full bg-[#071F33] px-3 py-1 text-xs font-semibold text-white">
                    {item.total}
                  </span>
                </div>
              )
            )}

            {requestTypeReport.length ===
              0 && (
              <p className="text-sm text-gray-500">
                No request type data.
              </p>
            )}
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
              System Monitoring
            </p>

            <h2 className="mt-1 text-lg font-semibold text-[#071F33]">
              Recent Administration Activity
            </h2>

            <p className="text-sm text-gray-500">
              Latest activity for the selected reporting period.
            </p>
          </div>

          {activity.length === 0 ? (
            <p className="text-sm text-gray-500">
              No recent activity available.
            </p>
          ) : (
            <div className="space-y-4">
              {activity.map(
                (item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-lg border border-gray-100 bg-gray-50 p-4 transition hover:border-gray-200 hover:bg-white sm:flex-row sm:items-start sm:justify-between"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#071F33] px-2.5 py-1 text-xs font-medium text-white">
                          {item.type}
                        </span>

                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${getStatusClass(
                            item.status
                          )}`}
                        >
                          {formatStatus(
                            item.status
                          )}
                        </span>
                      </div>

                      <h3 className="mt-2 text-sm font-semibold text-[#071F33]">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-gray-600">
                        {item.description}
                      </p>
                    </div>

                    <div className="shrink-0 text-xs text-gray-500">
                      {formatDate(
                        item.createdAt
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
