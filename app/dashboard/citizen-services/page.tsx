"use client";

import { useState } from "react";
import DashboardPageHeader from "@/components/DashboardPageHeader";

const serviceRequests = [
  {
    id: "SR001",
    citizen: "Abebe Kebede",
    service: "Land Registration",
    status: "Pending",
    date: "September 29, 2026",
  },
  {
    id: "SR002",
    citizen: "Mekdes Alemu",
    service: "Business License",
    status: "Approved",
    date: "September 28, 2026",
  },
  {
    id: "SR003",
    citizen: "Dawit Tesfaye",
    service: "Construction Permit",
    status: "Under Review",
    date: "September 27, 2026",
  },
];

export default function CitizenServicesPage() {
  const [search, setSearch] = useState("");

  const filteredRequests = serviceRequests.filter(
    (request) =>
      request.citizen
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      request.service
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      request.id
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <main className="w-full min-w-0 overflow-x-hidden">

      {/* PAGE HEADER */}

      <DashboardPageHeader title="Citizen Services" description="Manage services available to citizens." />

      <div className="w-full min-w-0 py-5">

        {/* PAGE INTRODUCTION */}

        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
            Citizen Service Administration
          </p>

          <h2 className="mt-1 text-xl font-bold text-[#123B5D]">
            Service Request Overview
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Monitor and manage citizen service requests through the administration portal.
          </p>
        </div>

        {/* STATISTICS */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Requests"
            value="128"
            valueClass="text-[#071F33]"
          />

          <StatCard
            title="Pending"
            value="32"
            valueClass="text-yellow-600"
          />

          <StatCard
            title="Under Review"
            value="24"
            valueClass="text-blue-600"
          />

          <StatCard
            title="Approved"
            value="72"
            valueClass="text-green-600"
          />

        </div>

        {/* REQUEST MANAGEMENT */}

        <div className="mt-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          {/* CARD HEADER */}

          <div className="flex flex-col gap-4 border-b border-gray-200 p-4 sm:p-5 md:flex-row md:items-center md:justify-between">

            <div>
              <h2 className="text-lg font-bold text-[#071F33]">
                Service Requests
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Review recent citizen requests.
              </p>
            </div>

            <div className="w-full md:w-80">
              <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                Search Requests
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search by ID, citizen or service..."
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
              />
            </div>

          </div>

          {/* TABLE */}

          <div className="overflow-x-auto">

            {filteredRequests.length === 0 ? (

              <div className="px-6 py-16 text-center">

                <div className="text-4xl">
                  📭
                </div>

                <h3 className="mt-3 text-base font-semibold text-[#071F33]">
                  No requests found
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Try changing your search term.
                </p>

              </div>

            ) : (

              <table className="w-full min-w-[760px] text-left text-sm">

                <thead className="bg-[#F8FAFC]">

                  <tr className="border-b border-gray-200">

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Request ID
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Citizen
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Service
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Status
                    </th>

                    <th className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Date
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredRequests.map(
                    (request) => (
                      <tr
                        key={request.id}
                        className="transition hover:bg-[#F8FAFC]"
                      >

                        <td className="px-5 py-4">
                          <span className="font-semibold text-[#123B5D]">
                            {request.id}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-semibold text-gray-800">
                            {request.citizen}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <span className="text-gray-700">
                            {request.service}
                          </span>
                        </td>

                        <td className="px-5 py-4">

                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                              request.status ===
                              "Approved"
                                ? "bg-green-100 text-green-700"
                                : request.status ===
                                  "Pending"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {request.status}
                          </span>

                        </td>

                        <td className="px-5 py-4 text-gray-500">
                          {request.date}
                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

            )}

          </div>

          {/* FOOTER */}

          {filteredRequests.length > 0 && (
            <div className="border-t border-gray-200 bg-[#F8FAFC] px-5 py-3 text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-700">
                {filteredRequests.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-gray-700">
                {serviceRequests.length}
              </span>{" "}
              service requests
            </div>
          )}

        </div>

      </div>

    </main>
  );
}

/* =========================
   STAT CARD
========================= */

function StatCard({
  title,
  value,
  valueClass,
}: {
  title: string;
  value: string;
  valueClass: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">

      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <p
        className={`mt-2 text-3xl font-bold ${valueClass}`}
      >
        {value}
      </p>

    </div>
  );
}
