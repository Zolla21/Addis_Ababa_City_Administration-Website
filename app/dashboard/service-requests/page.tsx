"use client";

import { useEffect, useMemo, useState } from "react";
import DashboardPageHeader from "@/components/DashboardPageHeader";

type ContactMessage = {
  id: number;
  name: string;
  organizationName?: string | null;
  organizationType?: string | null;
  email: string;
  phone?: string | null;
  requestType?: string | null;
  service?: string | null;
  subject: string;
  message: string;
  priority?: string | null;
  preferredResponseMethod?: string | null;
  status: string;
  department?: string | null;
  assignedOfficerId?: number | null;
  assignedOfficer?: {
    id: number;
    name: string;
    email?: string | null;
  } | null;
  responseMessage?: string | null;
  respondedAt?: string | null;
  createdAt: string;
  updatedAt: string;
};

type Officer = {
  id: number;
  name: string;
  email?: string | null;
};

const statusOptions = [
  "ALL",
  "NEW",
  "READ",
  "RESOLVED",
];

const priorityOptions = [
  "ALL",
  "LOW",
  "MEDIUM",
  "HIGH",
  "URGENT",
];

const departmentOptions = [
  "City Administration",
  "Citizen Services",
  "Land Administration",
  "Housing",
  "Infrastructure",
  "Finance",
  "Human Resources",
  "Legal Affairs",
  "Information Technology",
  "Communication",
  "Other",
];

const normalizeRequestType = (
  value: string | null | undefined
) => {
  return (value || "")
    .trim()
    .toUpperCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");
};

const normalizeStatus = (
  value: string | null | undefined
) => {
  return (value || "").trim().toUpperCase();
};

const normalizePriority = (
  value: string | null | undefined
) => {
  return (value || "").trim().toUpperCase();
};

const isServiceRequest = (
  value: string | null | undefined
) => {
  return (
    normalizeRequestType(value) ===
    "SERVICE REQUEST"
  );
};

const formatStatus = (
  value: string | null | undefined
) => {
  const normalized = normalizeStatus(value);

  if (normalized === "NEW") {
    return "New";
  }

  if (normalized === "READ") {
    return "Read";
  }

  if (normalized === "RESOLVED") {
    return "Resolved";
  }

  return normalized || "Unknown";
};

const getPriorityClass = (
  value: string | null | undefined
) => {
  const normalized = normalizePriority(value);

  if (normalized === "URGENT") {
    return "bg-red-100 text-red-800 border-red-200";
  }

  if (normalized === "HIGH") {
    return "bg-orange-100 text-orange-800 border-orange-200";
  }

  if (normalized === "MEDIUM") {
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  }

  if (normalized === "LOW") {
    return "bg-green-100 text-green-800 border-green-200";
  }

  return "bg-gray-100 text-gray-700 border-gray-200";
};

const getStatusClass = (
  value: string | null | undefined
) => {
  const normalized = normalizeStatus(value);

  if (normalized === "NEW") {
    return "bg-yellow-100 text-yellow-800 border-yellow-200";
  }

  if (normalized === "READ") {
    return "bg-blue-100 text-blue-800 border-blue-200";
  }

  if (normalized === "RESOLVED") {
    return "bg-green-100 text-green-800 border-green-200";
  }

  return "bg-gray-100 text-gray-700 border-gray-200";
};

export default function ServiceRequestsPage() {
  const [messages, setMessages] = useState<
    ContactMessage[]
  >([]);

  const [officers, setOfficers] = useState<
    Officer[]
  >([]);

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState("ALL");

  const [priorityFilter, setPriorityFilter] =
    useState("ALL");

  const [loading, setLoading] = useState(true);

  const [errorMessage, setErrorMessage] =
    useState("");

  const [selectedMessage, setSelectedMessage] =
    useState<ContactMessage | null>(null);

  const [updatingId, setUpdatingId] =
    useState<number | null>(null);

  const [deletingId, setDeletingId] =
    useState<number | null>(null);

  const [savingDetails, setSavingDetails] =
    useState(false);

  const [department, setDepartment] =
    useState("");

  const [assignedOfficerId, setAssignedOfficerId] =
    useState("");

  const [responseMessage, setResponseMessage] =
    useState("");

  const [responsePriority, setResponsePriority] =
    useState("MEDIUM");

  const loadMessages = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const response = await fetch(
        "/api/contact/messages",
        {
          method: "GET",
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Failed to load service requests."
        );
      }

      const allMessages: ContactMessage[] =
        Array.isArray(data.messages)
          ? data.messages
          : [];

      const serviceRequests =
        allMessages.filter((item) =>
          isServiceRequest(
            item.requestType
          )
        );

      setMessages(serviceRequests);

      setOfficers(
        Array.isArray(data.officers)
          ? data.officers
          : []
      );
    } catch (error) {
      console.error(
        "LOAD SERVICE REQUESTS ERROR:",
        error
      );

      setMessages([]);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to load service requests."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    const searchTerm =
      search.trim().toLowerCase();

    return messages.filter((item) => {
      const normalizedStatus =
        normalizeStatus(item.status);

      const normalizedPriority =
        normalizePriority(item.priority);

      const matchesStatus =
        statusFilter === "ALL" ||
        normalizedStatus === statusFilter;

      const matchesPriority =
        priorityFilter === "ALL" ||
        normalizedPriority === priorityFilter;

      const searchableText = [
        item.name,
        item.organizationName,
        item.organizationType,
        item.email,
        item.phone,
        item.service,
        item.subject,
        item.message,
        item.department,
        item.assignedOfficer?.name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !searchTerm ||
        searchableText.includes(searchTerm);

      return (
        matchesStatus &&
        matchesPriority &&
        matchesSearch
      );
    });
  }, [
    messages,
    search,
    statusFilter,
    priorityFilter,
  ]);

  const totalRequests = messages.length;

  const newRequests = messages.filter(
    (item) =>
      normalizeStatus(item.status) === "NEW"
  ).length;

  const readRequests = messages.filter(
    (item) =>
      normalizeStatus(item.status) === "READ"
  ).length;

  const resolvedRequests = messages.filter(
    (item) =>
      normalizeStatus(item.status) ===
      "RESOLVED"
  ).length;

  const urgentRequests = messages.filter(
    (item) =>
      normalizePriority(item.priority) ===
      "URGENT"
  ).length;

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString(
      "en-US",
      {
        dateStyle: "medium",
        timeStyle: "short",
      }
    );
  };

  const openMessage = (
    item: ContactMessage
  ) => {
    setSelectedMessage(item);

    setDepartment(
      item.department || ""
    );

    setAssignedOfficerId(
      item.assignedOfficerId
        ? String(item.assignedOfficerId)
        : ""
    );

    setResponseMessage(
      item.responseMessage || ""
    );

    setResponsePriority(
      normalizePriority(
        item.priority
      ) || "MEDIUM"
    );
  };

  const updateMessage = async (
    id: number,
    updates: Record<string, unknown>
  ) => {
    try {
      setUpdatingId(id);

      const response = await fetch(
        "/api/contact/messages",
        {
          method: "PATCH",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            id,
            ...updates,
          }),
        }
      );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
            "Failed to update service request."
        );
      }

      const updatedMessage =
        data.contactMessage;

      setMessages((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                ...(updatedMessage || {}),
                ...updates,
              }
            : item
        )
      );

      setSelectedMessage((current) =>
        current &&
        current.id === id
          ? {
              ...current,
              ...(updatedMessage || {}),
              ...updates,
            }
          : current
      );

      return true;
    } catch (error) {
      console.error(
        "UPDATE SERVICE REQUEST ERROR:",
        error
      );

      alert(
        error instanceof Error
          ? error.message
          : "Unable to update service request."
      );

      return false;
    } finally {
      setUpdatingId(null);
    }
  };

  const updateStatus = async (
    id: number,
    status:
      | "NEW"
      | "READ"
      | "RESOLVED"
  ) => {
    await updateMessage(id, {
      status,
    });
  };

  const saveRequestDetails = async () => {
    if (!selectedMessage) {
      return;
    }

    try {
      setSavingDetails(true);

      const officerValue =
        assignedOfficerId
          ? Number(assignedOfficerId)
          : null;

      const response = await fetch(
        "/api/contact/messages",
        {
          method: "PATCH",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            id: selectedMessage.id,
            department:
              department || null,
            assignedOfficerId:
              officerValue,
            priority:
              responsePriority,
            responseMessage:
              responseMessage || null,
            respondedAt:
              responseMessage.trim()
                ? new Date().toISOString()
                : null,
          }),
        }
      );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
            "Failed to save request details."
        );
      }

      const updatedMessage =
        data.contactMessage;

      setMessages((current) =>
        current.map((item) =>
          item.id ===
          selectedMessage.id
            ? {
                ...item,
                ...(updatedMessage || {}),
                department:
                  updatedMessage?.department ??
                  department,
                assignedOfficerId:
                  updatedMessage?.assignedOfficerId ??
                  officerValue,
                priority:
                  updatedMessage?.priority ??
                  responsePriority,
                responseMessage:
                  updatedMessage?.responseMessage ??
                  responseMessage,
                respondedAt:
                  updatedMessage?.respondedAt ??
                  (responseMessage.trim()
                    ? new Date().toISOString()
                    : null),
              }
            : item
        )
      );

      setSelectedMessage((current) =>
        current &&
        current.id ===
          selectedMessage.id
          ? {
              ...current,
              ...(updatedMessage || {}),
              department:
                updatedMessage?.department ??
                department,
              assignedOfficerId:
                updatedMessage?.assignedOfficerId ??
                officerValue,
              priority:
                updatedMessage?.priority ??
                responsePriority,
              responseMessage:
                updatedMessage?.responseMessage ??
                responseMessage,
              respondedAt:
                updatedMessage?.respondedAt ??
                current.respondedAt,
            }
          : current
      );

      alert(
        "Service request updated successfully."
      );
    } catch (error) {
      console.error(
        "SAVE SERVICE REQUEST ERROR:",
        error
      );

      alert(
        error instanceof Error
          ? error.message
          : "Unable to save service request."
      );
    } finally {
      setSavingDetails(false);
    }
  };

  const deleteMessage = async (
    id: number
  ) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this service request? This action cannot be undone."
      );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(id);

      const response =
        await fetch(
          `/api/contact/messages?id=${id}`,
          {
            method: "DELETE",
          }
        );

      const data =
        await response.json();

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
            "Failed to delete service request."
        );
      }

      setMessages((current) =>
        current.filter(
          (item) => item.id !== id
        )
      );

      setSelectedMessage((current) =>
        current?.id === id
          ? null
          : current
      );
    } catch (error) {
      console.error(
        "DELETE SERVICE REQUEST ERROR:",
        error
      );

      alert(
        error instanceof Error
          ? error.message
          : "Unable to delete service request."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("ALL");
    setPriorityFilter("ALL");
  };

  return (
    <main className="w-full min-w-0 space-y-5">
      <DashboardPageHeader
        eyebrow="Citizen Services"
        title="Service Requests"
        description="Manage citizen requests submitted through the city service request portal."
        actions={<button
            type="button"
            onClick={loadMessages}
            disabled={loading}
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Loading..."
              : "↻ Refresh"}
          </button>}
      />

        {/* Error */}
        {errorMessage && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

              <p>
                <span className="font-bold">
                  Error:
                </span>{" "}
                {errorMessage}
              </p>

              <button
                type="button"
                onClick={loadMessages}
                className="w-fit rounded-md bg-red-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-red-700"
              >
                Try Again
              </button>

            </div>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-5">

          {/* Total */}
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                  Total Requests
                </p>

                <p className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                  {totalRequests}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123B5D] text-white">
                📋
              </div>

            </div>
          </div>

          {/* New */}
          <div className="rounded-xl border border-yellow-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                  New
                </p>

                <p className="mt-1 text-2xl font-extrabold text-yellow-600">
                  {newRequests}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100 text-yellow-700">
                ●
              </div>

            </div>
          </div>

          {/* Read */}
          <div className="rounded-xl border border-blue-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                  Read
                </p>

                <p className="mt-1 text-2xl font-extrabold text-blue-600">
                  {readRequests}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
                ✓
              </div>

            </div>
          </div>

          {/* Resolved */}
          <div className="rounded-xl border border-green-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                  Resolved
                </p>

                <p className="mt-1 text-2xl font-extrabold text-green-600">
                  {resolvedRequests}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-700">
                ✓
              </div>

            </div>
          </div>

          {/* Urgent */}
          <div className="rounded-xl border border-red-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                  Urgent
                </p>

                <p className="mt-1 text-2xl font-extrabold text-red-600">
                  {urgentRequests}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-red-700">
                !
              </div>

            </div>
          </div>

        </div>

        {/* Service Request Information */}
        <div className="mb-5 rounded-xl border border-blue-200 bg-white p-4 shadow-sm">

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-blue-600">
                Request Category
              </p>

              <h2 className="mt-1 text-base font-bold text-[#123B5D]">
                Citizen Service Requests
              </h2>

              <p className="mt-1 text-[11px] leading-relaxed text-gray-500">
                This page displays only submissions
                with the request type
                <span className="font-semibold text-[#123B5D]">
                  {" "}
                  Service Request
                </span>
                .
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 px-5 py-3 text-center">

              <p className="text-[10px] font-bold uppercase tracking-wide text-blue-500">
                Service Requests
              </p>

              <p className="mt-1 text-2xl font-extrabold text-blue-800">
                {totalRequests}
              </p>

            </div>

          </div>

        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          {/* Table Header */}
          <div className="border-b border-gray-200 px-4 py-4">

            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">

              <div>
                <h2 className="text-base font-bold text-[#123B5D]">
                  Service Request Management
                </h2>

                <p className="mt-0.5 text-[11px] text-gray-500">
                  {filteredMessages.length} service
                  request
                  {filteredMessages.length !== 1
                    ? "s"
                    : ""}{" "}
                  displayed
                </p>
              </div>

              <div className="flex w-full flex-col gap-2 lg:flex-row xl:w-auto">

                {/* Search */}
                <div className="relative w-full lg:w-64">

                  <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                      setSearch(
                        e.target.value
                      )
                    }
                    placeholder="Search service requests..."
                    className="h-9 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 pr-9 text-xs text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                  />

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                    🔍
                  </span>

                </div>

                {/* Status */}
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(
                      e.target.value
                    )
                  }
                  className="h-9 rounded-lg border border-gray-300 bg-gray-50 px-3 text-xs font-medium text-gray-700 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                >
                  {statusOptions.map(
                    (status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {status === "ALL"
                          ? "All Statuses"
                          : formatStatus(
                              status
                            )}
                      </option>
                    )
                  )}
                </select>

                {/* Priority */}
                <select
                  value={
                    priorityFilter
                  }
                  onChange={(e) =>
                    setPriorityFilter(
                      e.target.value
                    )
                  }
                  className="h-9 rounded-lg border border-gray-300 bg-gray-50 px-3 text-xs font-medium text-gray-700 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                >
                  {priorityOptions.map(
                    (priority) => (
                      <option
                        key={priority}
                        value={priority}
                      >
                        {priority === "ALL"
                          ? "All Priorities"
                          : priority}
                      </option>
                    )
                  )}
                </select>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="h-9 rounded-lg border border-gray-300 bg-white px-3 text-xs font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  Clear
                </button>

              </div>

            </div>

          </div>

          {/* Loading */}
          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">

              <div className="text-center">

                <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#123B5D]" />

                <p className="text-xs font-medium text-gray-500">
                  Loading service requests...
                </p>

              </div>

            </div>
          ) : filteredMessages.length ===
            0 ? (
            <div className="flex min-h-[300px] items-center justify-center px-5 py-10">

              <div className="max-w-sm text-center">

                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F7F9] text-xl text-[#123B5D]">
                  📋
                </div>

                <h3 className="text-base font-bold text-[#123B5D]">
                  No Service Requests Found
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                  There are no service requests
                  matching your current filters.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded-lg bg-[#123B5D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F334F]"
                >
                  Clear Filters
                </button>

              </div>

            </div>
          ) : (
            <div className="w-full overflow-x-auto">

              <table className="w-full min-w-[1200px]">

                <thead className="bg-[#F4F7F9]">

                  <tr className="border-b border-gray-200">

                    <th className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Citizen
                    </th>

                    <th className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Service
                    </th>

                    <th className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Subject
                    </th>

                    <th className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Priority
                    </th>

                    <th className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Status
                    </th>

                    <th className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Submitted
                    </th>

                    <th className="px-3 py-3 text-right text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Actions
                    </th>

                  </tr>

                </thead>

                <tbody className="divide-y divide-gray-100">

                  {filteredMessages.map(
                    (item) => {
                      const normalizedStatus =
                        normalizeStatus(
                          item.status
                        );

                      return (
                        <tr
                          key={item.id}
                          className="transition hover:bg-[#F8FAFB]"
                        >

                          {/* Citizen */}
                          <td className="max-w-[220px] px-3 py-3 align-top">

                            <p className="truncate text-xs font-semibold text-[#123B5D]">
                              {item.name}
                            </p>

                            {item.organizationName && (
                              <p className="mt-0.5 truncate text-[10px] font-medium text-gray-500">
                                {
                                  item.organizationName
                                }
                              </p>
                            )}

                            <a
                              href={`mailto:${item.email}`}
                              className="mt-0.5 block truncate text-[10px] text-gray-400 transition hover:text-[#D4A72C]"
                              title={
                                item.email
                              }
                            >
                              {item.email}
                            </a>

                          </td>

                          {/* Service */}
                          <td className="max-w-[220px] px-3 py-3 align-top">

                            <p
                              className="truncate text-xs font-semibold text-gray-700"
                              title={
                                item.service ||
                                ""
                              }
                            >
                              {item.service ||
                                "Service not specified"}
                            </p>

                          </td>

                          {/* Subject */}
                          <td className="max-w-[250px] px-3 py-3 align-top">

                            <p
                              className="truncate text-xs font-semibold text-gray-700"
                              title={
                                item.subject
                              }
                            >
                              {item.subject}
                            </p>

                          </td>

                          {/* Priority */}
                          <td className="whitespace-nowrap px-3 py-3 align-top">

                            <span
                              className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${getPriorityClass(
                                item.priority
                              )}`}
                            >
                              {normalizePriority(
                                item.priority
                              ) ||
                                "MEDIUM"}
                            </span>

                          </td>

                          {/* Status */}
                          <td className="whitespace-nowrap px-3 py-3 align-top">

                            <span
                              className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${getStatusClass(
                                item.status
                              )}`}
                            >
                              {formatStatus(
                                item.status
                              )}
                            </span>

                          </td>

                          {/* Date */}
                          <td className="whitespace-nowrap px-3 py-3 align-top">

                            <p className="text-[10px] font-medium text-gray-600">
                              {formatDate(
                                item.createdAt
                              )}
                            </p>

                          </td>

                          {/* Actions */}
                          <td className="whitespace-nowrap px-3 py-3 text-right align-top">

                            <div className="flex justify-end gap-1.5">

                              <button
                                type="button"
                                onClick={() =>
                                  openMessage(
                                    item
                                  )
                                }
                                className="rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-gray-700 transition hover:border-[#123B5D] hover:text-[#123B5D]"
                              >
                                View
                              </button>

                              {normalizedStatus ===
                                "NEW" && (
                                <button
                                  type="button"
                                  disabled={
                                    updatingId ===
                                    item.id
                                  }
                                  onClick={() =>
                                    updateStatus(
                                      item.id,
                                      "READ"
                                    )
                                  }
                                  className="rounded-md bg-[#123B5D] px-2.5 py-1.5 text-[10px] font-semibold text-white transition hover:bg-[#0F334F] disabled:opacity-50"
                                >
                                  {updatingId ===
                                  item.id
                                    ? "..."
                                    : "Mark Read"}
                                </button>
                              )}

                              {normalizedStatus ===
                                "READ" && (
                                <button
                                  type="button"
                                  disabled={
                                    updatingId ===
                                    item.id
                                  }
                                  onClick={() =>
                                    updateStatus(
                                      item.id,
                                      "RESOLVED"
                                    )
                                  }
                                  className="rounded-md bg-green-600 px-2.5 py-1.5 text-[10px] font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                                >
                                  {updatingId ===
                                  item.id
                                    ? "..."
                                    : "Resolve"}
                                </button>
                              )}

                              {normalizedStatus ===
                                "RESOLVED" && (
                                <button
                                  type="button"
                                  disabled={
                                    updatingId ===
                                    item.id
                                  }
                                  onClick={() =>
                                    updateStatus(
                                      item.id,
                                      "READ"
                                    )
                                  }
                                  className="rounded-md bg-blue-600 px-2.5 py-1.5 text-[10px] font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                                >
                                  {updatingId ===
                                  item.id
                                    ? "..."
                                    : "Reopen"}
                                </button>
                              )}

                              <button
                                type="button"
                                disabled={
                                  deletingId ===
                                  item.id
                                }
                                onClick={() =>
                                  deleteMessage(
                                    item.id
                                  )
                                }
                                className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-[10px] font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                              >
                                {deletingId ===
                                item.id
                                  ? "..."
                                  : "Delete"}
                              </button>

                            </div>

                          </td>

                        </tr>
                      );
                    }
                  )}

                </tbody>

              </table>

            </div>
          )}

        </div>

      {/* Details Modal */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071F33]/70 p-3"
          onClick={() =>
            setSelectedMessage(null)
          }
        >

          <div
            className="max-h-[94vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* Modal Header */}
            <div className="flex items-center justify-between bg-[#123B5D] px-5 py-4 text-white">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A72C]">
                  Citizen Services
                </p>

                <h2 className="mt-0.5 text-lg font-bold">
                  Service Request Details
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedMessage(
                    null
                  )
                }
                aria-label="Close request details"
                className="rounded-lg px-2 py-1 text-xl text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                ×
              </button>

            </div>

            {/* Modal Content */}
            <div className="max-h-[70vh] overflow-y-auto p-5">

              {/* Summary */}
              <div className="mb-5 rounded-xl border border-blue-200 bg-blue-50 p-4">

                <div className="flex flex-wrap items-center gap-2">

                  <span className="inline-flex rounded-full border border-blue-200 bg-white px-2.5 py-1 text-[10px] font-bold text-blue-700">
                    Service Request
                  </span>

                  <span
                    className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-bold ${getPriorityClass(
                      selectedMessage.priority
                    )}`}
                  >
                    {normalizePriority(
                      selectedMessage.priority
                    ) || "MEDIUM"}
                  </span>

                  <span
                    className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-bold ${getStatusClass(
                      selectedMessage.status
                    )}`}
                  >
                    {formatStatus(
                      selectedMessage.status
                    )}
                  </span>

                </div>

                <h3 className="mt-3 text-base font-bold text-[#123B5D]">
                  {selectedMessage.subject}
                </h3>

                <p className="mt-1 text-[11px] text-gray-500">
                  Submitted{" "}
                  {formatDate(
                    selectedMessage.createdAt
                  )}
                </p>

              </div>

              {/* Citizen Information */}
              <div className="mb-5">

                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#123B5D]">
                  Citizen Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Name
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-800">
                      {selectedMessage.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Email
                    </p>

                    <a
                      href={`mailto:${selectedMessage.email}`}
                      className="mt-1 block break-all text-sm font-semibold text-[#123B5D] hover:text-[#D4A72C]"
                    >
                      {
                        selectedMessage.email
                      }
                    </a>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Phone
                    </p>

                    <p className="mt-1 text-sm text-gray-700">
                      {
                        selectedMessage.phone ||
                        "Not provided"
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Organization
                    </p>

                    <p className="mt-1 text-sm text-gray-700">
                      {
                        selectedMessage.organizationName ||
                        "Not provided"
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Organization Type
                    </p>

                    <p className="mt-1 text-sm text-gray-700">
                      {
                        selectedMessage.organizationType ||
                        "Not provided"
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Preferred Response
                    </p>

                    <p className="mt-1 text-sm text-gray-700">
                      {
                        selectedMessage.preferredResponseMethod ||
                        "Not specified"
                      }
                    </p>
                  </div>

                </div>

              </div>

              {/* Request Information */}
              <div className="mb-5">

                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#123B5D]">
                  Service Request Information
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Requested Service
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-800">
                      {
                        selectedMessage.service ||
                        "Not specified"
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Request Type
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-800">
                      Service Request
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Subject
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-800">
                      {
                        selectedMessage.subject
                      }
                    </p>
                  </div>

                </div>

                <div className="mt-4">

                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Citizen Message
                  </p>

                  <div className="rounded-xl border border-gray-200 bg-[#F4F7F9] p-4">

                    <p className="whitespace-pre-line text-sm leading-6 text-gray-700">
                      {
                        selectedMessage.message
                      }
                    </p>

                  </div>

                </div>

              </div>

              {/* Management */}
              <div className="border-t border-gray-200 pt-5">

                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#123B5D]">
                  Request Management
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">

                  {/* Department */}
                  <div>

                    <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Department
                    </label>

                    <select
                      value={department}
                      onChange={(e) =>
                        setDepartment(
                          e.target.value
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-xs text-gray-800 outline-none focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                    >
                      <option value="">
                        Select Department
                      </option>

                      {departmentOptions.map(
                        (item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}
                          </option>
                        )
                      )}
                    </select>

                  </div>

                  {/* Officer */}
                  <div>

                    <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Assigned Officer
                    </label>

                    <select
                      value={
                        assignedOfficerId
                      }
                      onChange={(e) =>
                        setAssignedOfficerId(
                          e.target.value
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-xs text-gray-800 outline-none focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                    >
                      <option value="">
                        Unassigned
                      </option>

                      {officers.map(
                        (officer) => (
                          <option
                            key={officer.id}
                            value={officer.id}
                          >
                            {officer.name}
                          </option>
                        )
                      )}
                    </select>

                  </div>

                  {/* Priority */}
                  <div>

                    <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Priority
                    </label>

                    <select
                      value={
                        responsePriority
                      }
                      onChange={(e) =>
                        setResponsePriority(
                          e.target.value
                        )
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-xs font-medium text-gray-800 outline-none focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                    >
                      {priorityOptions
                        .filter(
                          (item) =>
                            item !== "ALL"
                        )
                        .map((item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}
                          </option>
                        ))}
                    </select>

                  </div>

                  {/* Status */}
                  <div>

                    <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      Current Status
                    </label>

                    <select
                      value={normalizeStatus(
                        selectedMessage.status
                      )}
                      onChange={(e) =>
                        updateStatus(
                          selectedMessage.id,
                          e.target
                            .value as
                            | "NEW"
                            | "READ"
                            | "RESOLVED"
                        )
                      }
                      disabled={
                        updatingId ===
                        selectedMessage.id
                      }
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-xs font-medium text-gray-800 outline-none focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20 disabled:opacity-60"
                    >
                      {statusOptions
                        .filter(
                          (item) =>
                            item !== "ALL"
                        )
                        .map((item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {formatStatus(
                              item
                            )}
                          </option>
                        ))}
                    </select>

                  </div>

                </div>

                {/* Response */}
                <div className="mt-4">

                  <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Response Message
                  </label>

                  <textarea
                    value={
                      responseMessage
                    }
                    onChange={(e) =>
                      setResponseMessage(
                        e.target.value
                      )
                    }
                    rows={5}
                    placeholder="Write a response to the citizen..."
                    className="w-full resize-none rounded-lg border border-gray-300 bg-white px-3 py-3 text-xs text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#D4A72C] focus:ring-2 focus:ring-[#D4A72C]/20"
                  />

                </div>

                {/* Actions */}
                <div className="mt-4 flex flex-wrap gap-2">

                  <button
                    type="button"
                    onClick={
                      saveRequestDetails
                    }
                    disabled={
                      savingDetails
                    }
                    className="rounded-lg bg-[#123B5D] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0F334F] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {savingDetails
                      ? "Saving..."
                      : "Save Changes"}
                  </button>

                  {normalizeStatus(
                    selectedMessage.status
                  ) === "NEW" && (
                    <button
                      type="button"
                      disabled={
                        updatingId ===
                        selectedMessage.id
                      }
                      onClick={() =>
                        updateStatus(
                          selectedMessage.id,
                          "READ"
                        )
                      }
                      className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-60"
                    >
                      Mark Read
                    </button>
                  )}

                  {normalizeStatus(
                    selectedMessage.status
                  ) === "READ" && (
                    <button
                      type="button"
                      disabled={
                        updatingId ===
                        selectedMessage.id
                      }
                      onClick={() =>
                        updateStatus(
                          selectedMessage.id,
                          "RESOLVED"
                        )
                      }
                      className="rounded-lg border border-green-200 bg-green-50 px-4 py-2.5 text-xs font-semibold text-green-700 transition hover:bg-green-100 disabled:opacity-60"
                    >
                      Resolve Request
                    </button>
                  )}

                  {normalizeStatus(
                    selectedMessage.status
                  ) ===
                    "RESOLVED" && (
                    <button
                      type="button"
                      disabled={
                        updatingId ===
                        selectedMessage.id
                      }
                      onClick={() =>
                        updateStatus(
                          selectedMessage.id,
                          "READ"
                        )
                      }
                      className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-60"
                    >
                      Reopen
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={
                      deletingId ===
                      selectedMessage.id
                    }
                    onClick={() =>
                      deleteMessage(
                        selectedMessage.id
                      )
                    }
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-60"
                  >
                    {deletingId ===
                    selectedMessage.id
                      ? "Deleting..."
                      : "Delete Request"}
                  </button>

                </div>

              </div>

            </div>

            {/* Footer */}
            <div className="flex items-center justify-end border-t border-gray-200 bg-gray-50 px-5 py-3">

              <button
                type="button"
                onClick={() =>
                  setSelectedMessage(
                    null
                  )
                }
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-100"
              >
                Close
              </button>

            </div>

          </div>

        </div>
      )}

    </main>
  );
}
