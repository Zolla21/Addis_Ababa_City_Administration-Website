
"use client";

import { useEffect, useMemo, useState } from "react";

type ContactMessage = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

const statusOptions = ["ALL", "NEW", "READ", "RESOLVED"];

export default function ContactMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedMessage, setSelectedMessage] =
    useState<ContactMessage | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadMessages = async () => {
    try {
      setLoading(true);
      setErrorMessage("");

      const response = await fetch("/api/contact/messages", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to load contact messages."
        );
      }

      setMessages(Array.isArray(data.messages) ? data.messages : []);
    } catch (error) {
      console.error("LOAD CONTACT MESSAGES ERROR:", error);

      setMessages([]);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to load contact messages."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const filteredMessages = useMemo(() => {
    const searchTerm = search.trim().toLowerCase();

    return messages.filter((item) => {
      const matchesStatus =
        statusFilter === "ALL" ||
        item.status.toUpperCase() === statusFilter;

      const matchesSearch =
        !searchTerm ||
        item.name.toLowerCase().includes(searchTerm) ||
        item.email.toLowerCase().includes(searchTerm) ||
        item.subject.toLowerCase().includes(searchTerm) ||
        item.message.toLowerCase().includes(searchTerm);

      return matchesStatus && matchesSearch;
    });
  }, [messages, search, statusFilter]);

  const totalMessages = messages.length;

  const newMessages = messages.filter(
    (item) => item.status.toUpperCase() === "NEW"
  ).length;

  const readMessages = messages.filter(
    (item) => item.status.toUpperCase() === "READ"
  ).length;

  const resolvedMessages = messages.filter(
    (item) => item.status.toUpperCase() === "RESOLVED"
  ).length;

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const updateStatus = async (
    id: number,
    status: "NEW" | "READ" | "RESOLVED"
  ) => {
    try {
      setUpdatingId(id);

      const response = await fetch("/api/contact/messages", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
          status,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to update message status."
        );
      }

      setMessages((current) =>
        current.map((item) =>
          item.id === id
            ? {
                ...item,
                status,
                updatedAt:
                  data.contactMessage?.updatedAt ?? item.updatedAt,
              }
            : item
        )
      );

      setSelectedMessage((current) =>
        current && current.id === id
          ? {
              ...current,
              status,
              updatedAt:
                data.contactMessage?.updatedAt ?? current.updatedAt,
            }
          : current
      );
    } catch (error) {
      console.error("UPDATE MESSAGE STATUS ERROR:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Unable to update message status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteMessage = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this contact message? This action cannot be undone."
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(id);

      const response = await fetch(
        `/api/contact/messages?id=${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to delete contact message."
        );
      }

      setMessages((current) =>
        current.filter((item) => item.id !== id)
      );

      setSelectedMessage((current) =>
        current?.id === id ? null : current
      );
    } catch (error) {
      console.error("DELETE CONTACT MESSAGE ERROR:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Unable to delete contact message."
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-[#F4F7F9]">
      <div className="mx-auto w-full max-w-[1600px]">

        {/* Header */}
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
              Administration CMS
            </p>

            <h1 className="text-2xl font-extrabold tracking-tight text-[#123B5D]">
              Contact Messages
            </h1>

            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-gray-500">
              Manage citizen messages submitted through the Addis
              Ababa City Administration website.
            </p>
          </div>

          <button
            type="button"
            onClick={loadMessages}
            disabled={loading}
            className="w-fit rounded-lg bg-[#123B5D] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0F334F] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Loading..." : "↻ Refresh"}
          </button>
        </div>

        {/* Error */}
        {errorMessage && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p>
                <span className="font-bold">Error:</span>{" "}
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
        <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">

          <div className="rounded-xl border border-gray-200 bg-white p-3.5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                  Total
                </p>

                <p className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                  {totalMessages}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#123B5D] text-sm text-white">
                ✉
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-yellow-200 bg-white p-3.5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                  New
                </p>

                <p className="mt-1 text-2xl font-extrabold text-yellow-600">
                  {newMessages}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-100 text-sm text-yellow-700">
                ●
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-white p-3.5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                  Read
                </p>

                <p className="mt-1 text-2xl font-extrabold text-blue-600">
                  {readMessages}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-sm text-blue-700">
                ✓
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-green-200 bg-white p-3.5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wide text-gray-400">
                  Resolved
                </p>

                <p className="mt-1 text-2xl font-extrabold text-green-600">
                  {resolvedMessages}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-100 text-sm text-green-700">
                ✓
              </div>
            </div>
          </div>

        </div>

        {/* Main Card */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          {/* Card Header */}
          <div className="border-b border-gray-200 px-4 py-3.5">

            <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">

              <div>
                <h2 className="text-base font-bold text-[#123B5D]">
                  Citizen Messages
                </h2>

                <p className="mt-0.5 text-[11px] text-gray-500">
                  {filteredMessages.length} message
                  {filteredMessages.length !== 1 ? "s" : ""} displayed
                </p>
              </div>

              <div className="flex w-full flex-col gap-2 sm:flex-row xl:w-auto">

                {/* Search */}
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search messages..."
                    className="h-9 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 pr-9 text-xs text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                  />

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                    🔍
                  </span>
                </div>

                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-9 rounded-lg border border-gray-300 bg-gray-50 px-3 text-xs font-medium text-gray-700 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status === "ALL"
                        ? "All Statuses"
                        : status}
                    </option>
                  ))}
                </select>

              </div>
            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="flex min-h-[260px] items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#123B5D]" />

                <p className="text-xs font-medium text-gray-500">
                  Loading contact messages...
                </p>
              </div>
            </div>
          ) : filteredMessages.length === 0 ? (
            /* Empty State */
            <div className="flex min-h-[260px] items-center justify-center px-5 py-10">
              <div className="max-w-sm text-center">

                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4F7F9] text-xl text-[#123B5D]">
                  ✉
                </div>

                <h3 className="text-base font-bold text-[#123B5D]">
                  No Contact Messages
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-gray-500">
                  {search || statusFilter !== "ALL"
                    ? "No messages match your current search or filter."
                    : "There are currently no citizen messages."}
                </p>

              </div>
            </div>
          ) : (
            /* Table */
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[980px]">

                <thead className="bg-[#F4F7F9]">
                  <tr className="border-b border-gray-200">

                    <th className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Citizen
                    </th>

                    <th className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Subject
                    </th>

                    <th className="px-3 py-3 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">
                      Message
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

                  {filteredMessages.map((item) => {

                    const normalizedStatus =
                      item.status.toUpperCase();

                    const statusClass =
                      normalizedStatus === "NEW"
                        ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                        : normalizedStatus === "READ"
                        ? "bg-blue-100 text-blue-800 border-blue-200"
                        : "bg-green-100 text-green-800 border-green-200";

                    return (
                      <tr
                        key={item.id}
                        className="transition hover:bg-[#F8FAFB]"
                      >

                        {/* Citizen */}
                        <td className="max-w-[190px] px-3 py-3 align-top">

                          <p className="truncate text-xs font-semibold text-[#123B5D]">
                            {item.name}
                          </p>

                          <a
                            href={`mailto:${item.email}`}
                            className="mt-0.5 block truncate text-[10px] text-gray-500 transition hover:text-[#D4A72C]"
                            title={item.email}
                          >
                            {item.email}
                          </a>

                        </td>

                        {/* Subject */}
                        <td className="max-w-[190px] px-3 py-3 align-top">
                          <p
                            className="truncate text-xs font-semibold text-gray-700"
                            title={item.subject}
                          >
                            {item.subject}
                          </p>
                        </td>

                        {/* Message */}
                        <td className="max-w-[260px] px-3 py-3 align-top">
                          <p className="line-clamp-2 text-[11px] leading-relaxed text-gray-500">
                            {item.message}
                          </p>
                        </td>

                        {/* Status */}
                        <td className="whitespace-nowrap px-3 py-3 align-top">
                          <span
                            className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-bold ${statusClass}`}
                          >
                            {normalizedStatus}
                          </span>
                        </td>

                        {/* Date */}
                        <td className="whitespace-nowrap px-3 py-3 align-top">
                          <p className="text-[10px] font-medium text-gray-600">
                            {formatDate(item.createdAt)}
                          </p>
                        </td>

                        {/* Actions */}
                        <td className="whitespace-nowrap px-3 py-3 text-right align-top">

                          <div className="flex justify-end gap-1.5">

                            <button
                              type="button"
                              onClick={() =>
                                setSelectedMessage(item)
                              }
                              className="rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-[10px] font-semibold text-gray-700 transition hover:border-[#123B5D] hover:text-[#123B5D]"
                            >
                              View
                            </button>

                            {normalizedStatus === "NEW" && (
                              <button
                                type="button"
                                disabled={
                                  updatingId === item.id
                                }
                                onClick={() =>
                                  updateStatus(
                                    item.id,
                                    "READ"
                                  )
                                }
                                className="rounded-md bg-[#123B5D] px-2.5 py-1.5 text-[10px] font-semibold text-white transition hover:bg-[#0F334F] disabled:opacity-50"
                              >
                                {updatingId === item.id
                                  ? "..."
                                  : "Mark Read"}
                              </button>
                            )}

                            {normalizedStatus === "READ" && (
                              <button
                                type="button"
                                disabled={
                                  updatingId === item.id
                                }
                                onClick={() =>
                                  updateStatus(
                                    item.id,
                                    "RESOLVED"
                                  )
                                }
                                className="rounded-md bg-green-600 px-2.5 py-1.5 text-[10px] font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                              >
                                {updatingId === item.id
                                  ? "..."
                                  : "Resolve"}
                              </button>
                            )}

                            {normalizedStatus === "RESOLVED" && (
                              <button
                                type="button"
                                disabled={
                                  updatingId === item.id
                                }
                                onClick={() =>
                                  updateStatus(
                                    item.id,
                                    "READ"
                                  )
                                }
                                className="rounded-md bg-blue-600 px-2.5 py-1.5 text-[10px] font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                              >
                                {updatingId === item.id
                                  ? "..."
                                  : "Reopen"}
                              </button>
                            )}

                            <button
                              type="button"
                              disabled={
                                deletingId === item.id
                              }
                              onClick={() =>
                                deleteMessage(item.id)
                              }
                              className="rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-[10px] font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                            >
                              {deletingId === item.id
                                ? "..."
                                : "Delete"}
                            </button>

                          </div>

                        </td>

                      </tr>
                    );
                  })}

                </tbody>

              </table>
            </div>
          )}

        </div>
      </div>

      {/* Message Details Modal */}
      {selectedMessage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071F33]/70 p-3"
          onClick={() => setSelectedMessage(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#123B5D] px-4 py-3.5 text-white">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4A72C]">
                  Contact Message
                </p>

                <h2 className="mt-0.5 text-lg font-bold">
                  Message Details
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                aria-label="Close message details"
                className="rounded-lg px-2 py-1 text-lg text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                ×
              </button>

            </div>

            {/* Modal Content */}
            <div className="max-h-[62vh] overflow-y-auto p-4">

              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Name
                  </p>

                  <p className="mt-1 text-sm font-semibold text-[#123B5D]">
                    {selectedMessage.name}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Email
                  </p>

                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-[#123B5D] transition hover:text-[#D4A72C]"
                  >
                    {selectedMessage.email}
                  </a>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Subject
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-800">
                    {selectedMessage.subject}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Status
                  </p>

                  <span className="mt-1.5 inline-flex rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-700">
                    {selectedMessage.status.toUpperCase()}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    Submitted
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    {formatDate(selectedMessage.createdAt)}
                  </p>
                </div>

              </div>

              <div className="mt-4 border-t border-gray-100 pt-4">

                <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Message
                </p>

                <div className="rounded-lg border border-gray-200 bg-[#F4F7F9] p-3.5">
                  <p className="whitespace-pre-line text-xs leading-6 text-gray-700">
                    {selectedMessage.message}
                  </p>
                </div>

              </div>

            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 bg-gray-50 px-4 py-3">

              <div className="flex flex-wrap gap-1.5">

                {selectedMessage.status.toUpperCase() === "NEW" && (
                  <button
                    type="button"
                    disabled={
                      updatingId === selectedMessage.id
                    }
                    onClick={() =>
                      updateStatus(
                        selectedMessage.id,
                        "READ"
                      )
                    }
                    className="rounded-md bg-[#123B5D] px-3 py-2 text-[10px] font-semibold text-white hover:bg-[#0F334F] disabled:opacity-50"
                  >
                    Mark as Read
                  </button>
                )}

                {selectedMessage.status.toUpperCase() === "READ" && (
                  <button
                    type="button"
                    disabled={
                      updatingId === selectedMessage.id
                    }
                    onClick={() =>
                      updateStatus(
                        selectedMessage.id,
                        "RESOLVED"
                      )
                    }
                    className="rounded-md bg-green-600 px-3 py-2 text-[10px] font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                  >
                    Mark as Resolved
                  </button>
                )}

                {selectedMessage.status.toUpperCase() === "RESOLVED" && (
                  <button
                    type="button"
                    disabled={
                      updatingId === selectedMessage.id
                    }
                    onClick={() =>
                      updateStatus(
                        selectedMessage.id,
                        "READ"
                      )
                    }
                    className="rounded-md bg-blue-600 px-3 py-2 text-[10px] font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    Reopen
                  </button>
                )}

                <button
                  type="button"
                  disabled={
                    deletingId === selectedMessage.id
                  }
                  onClick={() =>
                    deleteMessage(selectedMessage.id)
                  }
                  className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-[10px] font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                >
                  Delete
                </button>

              </div>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
                className="rounded-md border border-gray-300 bg-white px-3 py-2 text-[10px] font-semibold text-gray-700 hover:bg-gray-100"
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

