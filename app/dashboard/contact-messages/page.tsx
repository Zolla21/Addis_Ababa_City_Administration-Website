"use client";

import {
  useEffect,
  useMemo,
  useState,
} from "react";
import DashboardPageHeader from "@/components/DashboardPageHeader";

type ContactMessage = {
  id: number;
  name: string;
  organizationName: string | null;
  organizationType: string | null;
  email: string;
  phone: string | null;

  requestType: string;
  service: string | null;
  subject: string;
  message: string;

  priority: string;
  preferredResponseMethod: string | null;

  status: string;

  assignedDepartment: string | null;
  assignedTo: number | null;

  responseMessage: string | null;
  respondedAt: string | null;

  createdAt: string;
  updatedAt: string;
};

type Officer = {
  id: number;
  name: string;
  email: string;
  role: string;
};

const statusOptions = [
  "ALL",
  "NEW",
  "UNDER_REVIEW",
  "ASSIGNED",
  "IN_PROGRESS",
  "RESPONDED",
  "CLOSED",
  "READ",
  "RESOLVED",
];

const requestTypeOptions = [
  "ALL",
  "Information Request",
  "Official Communication",
  "Meeting Request",
  "Complaint",
  "Feedback",
  "Partnership Request",
  "Other",
];

const priorityOptions = [
  "ALL",
  "LOW",
  "MEDIUM",
  "HIGH",
  "URGENT",
];

export default function ContactMessagesPage() {
  const [messages, setMessages] =
    useState<ContactMessage[]>([]);

  const [officers, setOfficers] =
    useState<Officer[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [refreshing, setRefreshing] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("ALL");

  const [
    requestTypeFilter,
    setRequestTypeFilter,
  ] = useState("ALL");

  const [
    priorityFilter,
    setPriorityFilter,
  ] = useState("ALL");

  const [
    selectedMessage,
    setSelectedMessage,
  ] = useState<ContactMessage | null>(null);

  const [
    editStatus,
    setEditStatus,
  ] = useState("");

  const [
    editPriority,
    setEditPriority,
  ] = useState("");

  const [
    editDepartment,
    setEditDepartment,
  ] = useState("");

  const [
    editAssignedTo,
    setEditAssignedTo,
  ] = useState("");

  const [
    editResponseMessage,
    setEditResponseMessage,
  ] = useState("");

  const [
    savingChanges,
    setSavingChanges,
  ] = useState(false);

  const [
    actionError,
    setActionError,
  ] = useState("");

  const loadMessages = async (
    showRefresh = false
  ) => {
    try {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      const response = await fetch(
        "/api/contact/messages",
        {
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to load contact messages."
        );
      }

      const allMessages = Array.isArray(
        data.messages
      )
        ? data.messages
        : [];

      const generalMessages =
        allMessages.filter(
          (item: ContactMessage) =>
            item.requestType !==
            "Service Request"
        );

      setMessages(generalMessages);

      setOfficers(
        Array.isArray(data.officers)
          ? data.officers
          : []
      );
    } catch (error) {
      console.error(
        "LOAD CONTACT MESSAGES ERROR:",
        error
      );

      setActionError(
        error instanceof Error
          ? error.message
          : "Unable to load contact messages."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const getMessageNumber = (
    message: ContactMessage
  ) => {
    const year = new Date(
      message.createdAt
    ).getFullYear();

    return `MSG-${year}-${String(
      message.id
    ).padStart(6, "0")}`;
  };

  const formatDate = (
    value: string | null
  ) => {
    if (!value) {
      return "Not available";
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Not available";
    }

    return date.toLocaleString(
      "en-US",
      {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };

  const getStatusClass = (
    status: string
  ) => {
    switch (
      status.toUpperCase()
    ) {
      case "NEW":
        return "bg-blue-100 text-blue-700";

      case "UNDER_REVIEW":
        return "bg-purple-100 text-purple-700";

      case "ASSIGNED":
        return "bg-indigo-100 text-indigo-700";

      case "IN_PROGRESS":
        return "bg-amber-100 text-amber-700";

      case "RESPONDED":
        return "bg-emerald-100 text-emerald-700";

      case "CLOSED":
        return "bg-slate-200 text-slate-700";

      case "READ":
        return "bg-gray-100 text-gray-700";

      case "RESOLVED":
        return "bg-green-100 text-green-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getPriorityClass = (
    priority: string
  ) => {
    switch (
      priority.toUpperCase()
    ) {
      case "LOW":
        return "bg-slate-100 text-slate-700";

      case "MEDIUM":
        return "bg-blue-100 text-blue-700";

      case "HIGH":
        return "bg-orange-100 text-orange-700";

      case "URGENT":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const filteredMessages =
    useMemo(() => {
      const searchValue =
        search
          .trim()
          .toLowerCase();

      return messages.filter(
        (item) => {
          const matchesSearch =
            !searchValue ||
            item.name
              .toLowerCase()
              .includes(searchValue) ||
            item.email
              .toLowerCase()
              .includes(searchValue) ||
            item.subject
              .toLowerCase()
              .includes(searchValue) ||
            item.message
              .toLowerCase()
              .includes(searchValue) ||
            item.requestType
              .toLowerCase()
              .includes(searchValue) ||
            (item.service || "")
              .toLowerCase()
              .includes(searchValue) ||
            (item.organizationName || "")
              .toLowerCase()
              .includes(searchValue) ||
            getMessageNumber(item)
              .toLowerCase()
              .includes(searchValue);

          const matchesStatus =
            statusFilter === "ALL" ||
            item.status ===
              statusFilter;

          const matchesRequestType =
            requestTypeFilter ===
              "ALL" ||
            item.requestType ===
              requestTypeFilter;

          const matchesPriority =
            priorityFilter === "ALL" ||
            item.priority ===
              priorityFilter;

          return (
            matchesSearch &&
            matchesStatus &&
            matchesRequestType &&
            matchesPriority
          );
        }
      );
    }, [
      messages,
      search,
      statusFilter,
      requestTypeFilter,
      priorityFilter,
    ]);

  const totalCount =
    messages.length;

  const newCount =
    messages.filter(
      (item) =>
        item.status === "NEW"
    ).length;

  const inProgressCount =
    messages.filter((item) =>
      [
        "UNDER_REVIEW",
        "ASSIGNED",
        "IN_PROGRESS",
      ].includes(item.status)
    ).length;

  const respondedCount =
    messages.filter(
      (item) =>
        item.status ===
        "RESPONDED"
    ).length;

  const closedCount =
    messages.filter(
      (item) =>
        item.status === "CLOSED"
    ).length;

  const openMessage = (
    message: ContactMessage
  ) => {
    setSelectedMessage(message);

    setEditStatus(
      message.status
    );

    setEditPriority(
      message.priority
    );

    setEditDepartment(
      message.assignedDepartment ||
        ""
    );

    setEditAssignedTo(
      message.assignedTo
        ? String(
            message.assignedTo
          )
        : ""
    );

    setEditResponseMessage(
      message.responseMessage ||
        ""
    );

    setActionError("");
  };

  const saveChanges = async () => {
    if (!selectedMessage) {
      return;
    }

    try {
      setSavingChanges(true);
      setActionError("");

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
            status: editStatus,
            priority: editPriority,
            assignedDepartment:
              editDepartment.trim() ||
              null,
            assignedTo:
              editAssignedTo
                ? Number(
                    editAssignedTo
                  )
                : null,
            responseMessage:
              editResponseMessage.trim() ||
              null,
          }),
        }
      );

      const data =
        await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Unable to update contact message."
        );
      }

      const updated =
        data.contactMessage as ContactMessage;

      if (
        updated.requestType ===
        "Service Request"
      ) {
        setMessages((current) =>
          current.filter(
            (item) =>
              item.id !==
              updated.id
          )
        );

        setSelectedMessage(null);
        return;
      }

      setMessages((current) =>
        current.map((item) =>
          item.id === updated.id
            ? updated
            : item
        )
      );

      setSelectedMessage(
        updated
      );

      setEditStatus(
        updated.status
      );

      setEditPriority(
        updated.priority
      );

      setEditDepartment(
        updated.assignedDepartment ||
          ""
      );

      setEditAssignedTo(
        updated.assignedTo
          ? String(
              updated.assignedTo
            )
          : ""
      );

      setEditResponseMessage(
        updated.responseMessage ||
          ""
      );
    } catch (error) {
      console.error(
        "SAVE CONTACT MESSAGE ERROR:",
        error
      );

      setActionError(
        error instanceof Error
          ? error.message
          : "Unable to update contact message."
      );
    } finally {
      setSavingChanges(false);
    }
  };

  const deleteMessage = async (
    message: ContactMessage
  ) => {
    const confirmed =
      window.confirm(
        `Delete message ${getMessageNumber(
          message
        )}? This action cannot be undone.`
      );

    if (!confirmed) {
      return;
    }

    try {
      const response =
        await fetch(
          `/api/contact/messages?id=${message.id}`,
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
            "Unable to delete contact message."
        );
      }

      setMessages((current) =>
        current.filter(
          (item) =>
            item.id !== message.id
        )
      );

      setSelectedMessage(null);
    } catch (error) {
      console.error(
        "DELETE CONTACT MESSAGE ERROR:",
        error
      );

      setActionError(
        error instanceof Error
          ? error.message
          : "Unable to delete contact message."
      );
    }
  };

  return (
    <main className="w-full min-w-0 overflow-x-hidden">
      <DashboardPageHeader title="Contact Messages" description="Manage general inquiries, feedback and communications." />

      <div className="w-full min-w-0 py-5">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
              General Communication
            </p>

            <h2 className="mt-1 text-xl font-bold text-[#123B5D]">
              Contact Message Management
            </h2>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Review and respond to general messages submitted through the public website.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              loadMessages(true)
            }
            disabled={refreshing}
            className="shrink-0 rounded-lg bg-[#123B5D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0E304A] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {refreshing
              ? "Refreshing..."
              : "Refresh Messages"}
          </button>
        </div>

        {actionError && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {actionError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard
            title="Total Messages"
            value={totalCount}
          />

          <StatCard
            title="New"
            value={newCount}
          />

          <StatCard
            title="In Progress"
            value={inProgressCount}
          />

          <StatCard
            title="Responded"
            value={respondedCount}
          />

          <StatCard
            title="Closed"
            value={closedCount}
          />
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-200 p-4 sm:p-5">
            <div>
              <h2 className="text-lg font-bold text-[#071F33]">
                General Contact Messages
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Service requests are managed separately under Service Requests.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  Search
                </label>

                <input
                  type="text"
                  value={search}
                  onChange={(event) =>
                    setSearch(
                      event.target.value
                    )
                  }
                  placeholder="Search messages..."
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  Status
                </label>

                <select
                  value={statusFilter}
                  onChange={(event) =>
                    setStatusFilter(
                      event.target.value
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#123B5D]"
                >
                  {statusOptions.map(
                    (status) => (
                      <option
                        key={status}
                        value={status}
                      >
                        {status === "ALL"
                          ? "All Statuses"
                          : status.replace(
                              /_/g,
                              " "
                            )}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  Message Type
                </label>

                <select
                  value={
                    requestTypeFilter
                  }
                  onChange={(event) =>
                    setRequestTypeFilter(
                      event.target.value
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#123B5D]"
                >
                  {requestTypeOptions.map(
                    (type) => (
                      <option
                        key={type}
                        value={type}
                      >
                        {type === "ALL"
                          ? "All Message Types"
                          : type}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  Priority
                </label>

                <select
                  value={
                    priorityFilter
                  }
                  onChange={(event) =>
                    setPriorityFilter(
                      event.target.value
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#123B5D]"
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
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="px-6 py-16 text-center text-sm text-gray-500">
                Loading contact messages...
              </div>
            ) : filteredMessages.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <div className="text-4xl">
                  ✉️
                </div>

                <h3 className="mt-3 text-base font-semibold text-[#071F33]">
                  No contact messages found
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Try changing your search or filter options.
                </p>
              </div>
            ) : (
              <table className="w-full min-w-[1400px]">
                <thead>
                  <tr className="border-b border-gray-200 bg-[#F8FAFC] text-left">
                    <th className="px-5 py-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Message Number
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Sender
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Organization
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Message Type
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Subject
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Priority
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Status
                    </th>

                    <th className="px-5 py-3 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Submitted
                    </th>

                    <th className="px-5 py-3 text-right text-xs font-bold uppercase tracking-wide text-gray-500">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredMessages.map(
                    (message) => (
                      <tr
                        key={message.id}
                        className="transition hover:bg-[#F8FAFC]"
                      >
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() =>
                              openMessage(
                                message
                              )
                            }
                            className="font-semibold text-[#123B5D] hover:text-[#D4A72C]"
                          >
                            {getMessageNumber(
                              message
                            )}
                          </button>

                          <p className="mt-1 max-w-[220px] truncate text-xs text-gray-500">
                            {message.subject}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="font-semibold text-gray-800">
                            {message.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {message.email}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <p className="text-sm font-medium text-gray-700">
                            {message.organizationName ||
                              "Individual Citizen"}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {message.organizationType ||
                              "Citizen"}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <span className="text-sm text-gray-700">
                            {message.requestType}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <p className="max-w-[240px] truncate text-sm text-gray-700">
                            {message.subject}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${getPriorityClass(
                              message.priority
                            )}`}
                          >
                            {message.priority}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${getStatusClass(
                              message.status
                            )}`}
                          >
                            {message.status.replace(
                              /_/g,
                              " "
                            )}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-sm text-gray-600">
                          {formatDate(
                            message.createdAt
                          )}
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() =>
                              openMessage(
                                message
                              )
                            }
                            className="rounded-lg bg-[#123B5D] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#0E304A]"
                          >
                            View Message
                          </button>
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            )}
          </div>

          {!loading &&
            filteredMessages.length > 0 && (
              <div className="border-t border-gray-200 bg-[#F8FAFC] px-5 py-3 text-sm text-gray-500">
                Showing{" "}
                <span className="font-semibold text-gray-700">
                  {filteredMessages.length}
                </span>{" "}
                of{" "}
                <span className="font-semibold text-gray-700">
                  {messages.length}
                </span>{" "}
                contact messages
              </div>
            )}
        </div>
      </div>

      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071F33]/60 p-3 sm:p-5">
          <div className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-gray-200 bg-[#071F33] px-5 py-4 text-white sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
                  Contact Message
                </p>

                <h2 className="mt-1 text-xl font-bold">
                  {getMessageNumber(
                    selectedMessage
                  )}
                </h2>

                <p className="mt-1 text-sm text-gray-300">
                  {selectedMessage.subject}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedMessage(
                    null
                  )
                }
                className="rounded-lg p-2 text-gray-300 transition hover:bg-white/10 hover:text-white"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <DetailSection title="Sender Information">
                  <InfoRow
                    label="Full Name"
                    value={
                      selectedMessage.name
                    }
                  />

                  <InfoRow
                    label="Email"
                    value={
                      selectedMessage.email
                    }
                  />

                  <InfoRow
                    label="Phone"
                    value={
                      selectedMessage.phone ||
                      "Not provided"
                    }
                  />
                </DetailSection>

                <DetailSection title="Organization Information">
                  <InfoRow
                    label="Organization"
                    value={
                      selectedMessage.organizationName ||
                      "Individual Citizen"
                    }
                  />

                  <InfoRow
                    label="Organization Type"
                    value={
                      selectedMessage.organizationType ||
                      "Citizen"
                    }
                  />
                </DetailSection>

                <DetailSection
                  title="Message Details"
                  className="lg:col-span-2"
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <InfoRow
                      label="Message Type"
                      value={
                        selectedMessage.requestType
                      }
                    />

                    <InfoRow
                      label="Service"
                      value={
                        selectedMessage.service ||
                        "Not specified"
                      }
                    />

                    <InfoRow
                      label="Preferred Response"
                      value={
                        selectedMessage.preferredResponseMethod ||
                        "Not specified"
                      }
                    />
                  </div>

                  <div className="mt-5">
                    <p className="mb-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                      Message
                    </p>

                    <div className="whitespace-pre-wrap rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm leading-6 text-gray-700">
                      {
                        selectedMessage.message
                      }
                    </div>
                  </div>
                </DetailSection>

                <DetailSection
                  title="Message Management"
                  className="lg:col-span-2"
                >
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Priority
                      </label>

                      <select
                        value={
                          editPriority
                        }
                        onChange={(event) =>
                          setEditPriority(
                            event.target.value
                          )
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                      >
                        {priorityOptions
                          .filter(
                            (item) =>
                              item !==
                              "ALL"
                          )
                          .map(
                            (priority) => (
                              <option
                                key={
                                  priority
                                }
                                value={
                                  priority
                                }
                              >
                                {priority}
                              </option>
                            )
                          )}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Current Status
                      </label>

                      <select
                        value={
                          editStatus
                        }
                        onChange={(event) =>
                          setEditStatus(
                            event.target.value
                          )
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                      >
                        {statusOptions
                          .filter(
                            (item) =>
                              item !==
                              "ALL"
                          )
                          .map(
                            (status) => (
                              <option
                                key={
                                  status
                                }
                                value={
                                  status
                                }
                              >
                                {status.replace(
                                  /_/g,
                                  " "
                                )}
                              </option>
                            )
                          )}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Assigned Department
                      </label>

                      <input
                        type="text"
                        value={
                          editDepartment
                        }
                        onChange={(event) =>
                          setEditDepartment(
                            event.target.value
                          )
                        }
                        placeholder="Enter department"
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Assigned Officer
                      </label>

                      <select
                        value={
                          editAssignedTo
                        }
                        onChange={(event) =>
                          setEditAssignedTo(
                            event.target.value
                          )
                        }
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                      >
                        <option value="">
                          Not Assigned
                        </option>

                        {officers.map(
                          (officer) => (
                            <option
                              key={
                                officer.id
                              }
                              value={
                                officer.id
                              }
                            >
                              {
                                officer.name
                              }{" "}
                              •{" "}
                              {
                                officer.role
                              }
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>
                </DetailSection>

                <DetailSection
                  title="Response"
                  className="lg:col-span-2"
                >
                  <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                    Response Message
                  </label>

                  <textarea
                    value={
                      editResponseMessage
                    }
                    onChange={(event) =>
                      setEditResponseMessage(
                        event.target.value
                      )
                    }
                    rows={6}
                    maxLength={5000}
                    placeholder="Write the official response to the sender..."
                    className="w-full resize-y rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm leading-6 text-gray-800 outline-none placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                  />

                  <div className="mt-1 text-right text-xs text-gray-400">
                    {
                      editResponseMessage.length
                    }{" "}
                    / 5000
                  </div>

                  {selectedMessage.respondedAt && (
                    <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                        Response Date
                      </p>

                      <p className="mt-1 text-sm text-emerald-800">
                        {formatDate(
                          selectedMessage.respondedAt
                        )}
                      </p>
                    </div>
                  )}
                </DetailSection>
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-gray-200 bg-[#F8FAFC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <button
                type="button"
                onClick={() =>
                  deleteMessage(
                    selectedMessage
                  )
                }
                className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
              >
                Delete Message
              </button>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedMessage(
                      null
                    )
                  }
                  className="rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Close
                </button>

                <button
                  type="button"
                  onClick={saveChanges}
                  disabled={
                    savingChanges
                  }
                  className="rounded-lg bg-[#123B5D] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0E304A] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {savingChanges
                    ? "Saving..."
                    : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <p className="text-sm font-medium text-gray-500">
        {title}
      </p>

      <p className="mt-2 text-3xl font-bold text-[#071F33]">
        {value}
      </p>
    </div>
  );
}

function DetailSection({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`rounded-xl border border-gray-200 bg-white p-5 ${className}`}
    >
      <h3 className="border-b border-gray-100 pb-3 text-sm font-bold uppercase tracking-wide text-[#123B5D]">
        {title}
      </h3>

      <div className="pt-4">
        {children}
      </div>
    </section>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="mb-3 last:mb-0">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
        {label}
      </p>

      <p className="mt-1 break-words text-sm font-medium text-gray-700">
        {value}
      </p>
    </div>
  );
}
