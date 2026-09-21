
"use client";

export default function ReportsPage() {
  return (
    <main className="w-full min-w-0 overflow-x-hidden bg-[#F4F7F9]">
      {/* Page Header */}
      <section className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-[#071F33] text-white shadow-sm">
        <div className="h-1 w-full bg-[#D4A72C]" />

        <div className="flex flex-col gap-3 px-4 py-4 sm:px-5 sm:py-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D4A72C]">
              Addis Ababa City Administration
            </p>

            <h1 className="mt-1 text-2xl font-bold">
              Administration Reports
            </h1>

            <p className="mt-1 text-sm text-white/65">
              Overview of administration activities and system statistics.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full min-w-0">
        {/* Main Statistics */}
        <div className="mb-5">
          <div className="mb-3">
            <h2 className="text-lg font-bold text-[#123B5D]">
              Administration Overview
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Summary of key administration activities.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Services */}
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Total Services
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                    24
                  </h3>

                  <p className="mt-1 text-sm text-green-600">
                    20 Active Services
                  </p>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123B5D]/10 text-[#123B5D]">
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
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Citizens */}
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Registered Citizens
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                    12,540
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Citizen records
                  </p>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123B5D]/10 text-[#123B5D]">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="8" r="3" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 20a7 7 0 0 1 14 0"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Total Projects
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                    18
                  </h3>

                  <p className="mt-1 text-sm text-blue-600">
                    12 Ongoing Projects
                  </p>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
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
                      d="M4 7h16M4 7v13h16V7M9 7V4h6v3"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* News */}
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Published News
                  </p>

                  <h3 className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                    36
                  </h3>

                  <p className="mt-1 text-sm text-blue-600">
                    News articles
                  </p>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D4A72C]/10 text-[#D4A72C]">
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
                      d="M5 4h14v16H5z"
                    />

                    <path
                      strokeLinecap="round"
                      d="M8 8h8M8 12h8M8 16h5"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* User Statistics */}
        <div className="mb-5">
          <div className="mb-3">
            <h2 className="text-lg font-bold text-[#123B5D]">
              User Statistics
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Current administration user account status.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Total Users
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                4
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Administration users
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Active Users
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-green-600">
                3
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Currently active
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Inactive Users
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-gray-500">
                1
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Currently inactive
              </p>
            </div>
          </div>
        </div>

        {/* Project Status Report */}
        <div className="mb-5">
          <div className="mb-3">
            <h2 className="text-lg font-bold text-[#123B5D]">
              Project Status Report
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Current project distribution by implementation status.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Planning
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-yellow-600">
                1
              </h3>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Ongoing
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-blue-700">
                12
              </h3>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Completed
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-green-600">
                4
              </h3>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Suspended
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-red-600">
                1
              </h3>
            </div>
          </div>
        </div>

        {/* News Status Report */}
        <div className="mb-5">
          <div className="mb-3">
            <h2 className="text-lg font-bold text-[#123B5D]">
              News Status Report
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Overview of published, draft, and archived news content.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Published
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-green-600">
                36
              </h3>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Draft
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-yellow-600">
                5
              </h3>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-500">
                Archived
              </p>

              <h3 className="mt-1 text-2xl font-extrabold text-gray-500">
                3
              </h3>
            </div>
          </div>
        </div>

        {/* Citizen Service Report */}
        <div className="mb-5 min-w-0">
          <div className="mb-3">
            <h2 className="text-lg font-bold text-[#123B5D]">
              Citizen Service Report
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Service distribution by category and operational status.
            </p>
          </div>

          <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead className="bg-[#123B5D] text-white">
                  <tr>
                    <th className="px-5 py-3.5 text-left text-sm font-semibold">
                      Service Category
                    </th>

                    <th className="px-5 py-3.5 text-left text-sm font-semibold">
                      Total
                    </th>

                    <th className="px-5 py-3.5 text-left text-sm font-semibold">
                      Active
                    </th>

                    <th className="px-5 py-3.5 text-left text-sm font-semibold">
                      Inactive
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  <tr className="transition hover:bg-[#F4F7F9]">
                    <td className="px-5 py-3.5 text-sm font-medium text-gray-700">
                      Civil Registration
                    </td>

                    <td className="px-5 py-3.5 text-sm text-gray-700">
                      5
                    </td>

                    <td className="px-5 py-3.5 text-sm font-semibold text-green-600">
                      5
                    </td>

                    <td className="px-5 py-3.5 text-sm text-gray-500">
                      0
                    </td>
                  </tr>

                  <tr className="transition hover:bg-[#F4F7F9]">
                    <td className="px-5 py-3.5 text-sm font-medium text-gray-700">
                      Business
                    </td>

                    <td className="px-5 py-3.5 text-sm text-gray-700">
                      4
                    </td>

                    <td className="px-5 py-3.5 text-sm font-semibold text-green-600">
                      4
                    </td>

                    <td className="px-5 py-3.5 text-sm text-gray-500">
                      0
                    </td>
                  </tr>

                  <tr className="transition hover:bg-[#F4F7F9]">
                    <td className="px-5 py-3.5 text-sm font-medium text-gray-700">
                      Land Administration
                    </td>

                    <td className="px-5 py-3.5 text-sm text-gray-700">
                      3
                    </td>

                    <td className="px-5 py-3.5 text-sm font-semibold text-green-600">
                      3
                    </td>

                    <td className="px-5 py-3.5 text-sm text-gray-500">
                      0
                    </td>
                  </tr>

                  <tr className="transition hover:bg-[#F4F7F9]">
                    <td className="px-5 py-3.5 text-sm font-medium text-gray-700">
                      Construction
                    </td>

                    <td className="px-5 py-3.5 text-sm text-gray-700">
                      5
                    </td>

                    <td className="px-5 py-3.5 text-sm font-semibold text-green-600">
                      4
                    </td>

                    <td className="px-5 py-3.5 text-sm font-semibold text-red-600">
                      1
                    </td>
                  </tr>

                  <tr className="transition hover:bg-[#F4F7F9]">
                    <td className="px-5 py-3.5 text-sm font-medium text-gray-700">
                      Municipal Services
                    </td>

                    <td className="px-5 py-3.5 text-sm text-gray-700">
                      7
                    </td>

                    <td className="px-5 py-3.5 text-sm font-semibold text-green-600">
                      4
                    </td>

                    <td className="px-5 py-3.5 text-sm font-semibold text-red-600">
                      3
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="min-w-0">
          <div className="mb-3">
            <h2 className="text-lg font-bold text-[#123B5D]">
              Recent Administration Activity
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Recent actions recorded across the administration portal.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="divide-y divide-gray-100">
              <div className="flex gap-3 px-4 py-4 sm:px-5">
                <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D4A72C]" />

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    New city news article published
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    News Management • Recent activity
                  </p>
                </div>
              </div>

              <div className="flex gap-3 px-4 py-4 sm:px-5">
                <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D4A72C]" />

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Citizen service information updated
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Citizen Services • Recent activity
                  </p>
                </div>
              </div>

              <div className="flex gap-3 px-4 py-4 sm:px-5">
                <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D4A72C]" />

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    New development project added
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Projects • Recent activity
                  </p>
                </div>
              </div>

              <div className="flex gap-3 px-4 py-4 sm:px-5">
                <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#D4A72C]" />

                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    Administration user information updated
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    User Management • Recent activity
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

