
"use client";

import { FormEvent, useEffect, useState } from "react";
import DashboardPageHeader from "@/components/DashboardPageHeader";

interface CitizenService {
  id: number;
  title: string;
  titleAmharic: string | null;
  titleOromo: string | null;
  description: string;
  category: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function CitizenServicesPage() {
  const [services, setServices] = useState<CitizenService[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [titleAmharic, setTitleAmharic] = useState("");
  const [titleOromo, setTitleOromo] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("ACTIVE");

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /*
   * Load services
   */
  const loadServices = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/services");
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to load citizen services.");
        return;
      }

      setServices(data.services || []);
    } catch (error) {
      console.error("LOAD SERVICES ERROR:", error);
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  /*
   * Reset form
   */
  const resetForm = () => {
    setTitle("");
    setTitleAmharic("");
    setTitleOromo("");
    setDescription("");
    setCategory("");
    setStatus("ACTIVE");
    setEditingId(null);
  };

  /*
   * Open Add Form
   */
  const handleAdd = () => {
    resetForm();
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  /*
   * Open Edit Form
   */
  const handleEdit = (service: CitizenService) => {
    setEditingId(service.id);
    setTitle(service.title);
    setTitleAmharic(service.titleAmharic || "");
    setTitleOromo(service.titleOromo || "");
    setDescription(service.description);
    setCategory(service.category);
    setStatus(service.status);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  /*
   * Save Service
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!title.trim() || !description.trim() || !category.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    try {
      setSaving(true);

      const method = editingId ? "PUT" : "POST";

      const body = editingId
        ? {
            id: editingId,
            title: title.trim(),
            titleAmharic: titleAmharic.trim() || null,
            titleOromo: titleOromo.trim() || null,
            description: description.trim(),
            category: category.trim(),
            status,
          }
        : {
            title: title.trim(),
            titleAmharic: titleAmharic.trim() || null,
            titleOromo: titleOromo.trim() || null,
            description: description.trim(),
            category: category.trim(),
            status,
          };

      const response = await fetch("/api/services", {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to save citizen service.");
        return;
      }

      setSuccess(
        editingId
          ? "Citizen service updated successfully."
          : "Citizen service created successfully."
      );

      resetForm();

      await loadServices();

      setTimeout(() => {
        setShowForm(false);
        setSuccess("");
      }, 800);
    } catch (error) {
      console.error("SAVE SERVICE ERROR:", error);
      setError("Unable to connect to the server.");
    } finally {
      setSaving(false);
    }
  };

  /*
   * Delete Service
   */
  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this citizen service?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      const response = await fetch(`/api/services?id=${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to delete citizen service.");
        return;
      }

      setSuccess("Citizen service deleted successfully.");

      await loadServices();

      setTimeout(() => {
        setSuccess("");
      }, 2000);
    } catch (error) {
      console.error("DELETE SERVICE ERROR:", error);
      setError("Unable to connect to the server.");
    }
  };

  /*
   * Filter services
   */
  const filteredServices = services.filter((service) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      !searchText ||
      service.title.toLowerCase().includes(searchText) ||
      service.description.toLowerCase().includes(searchText) ||
      service.category.toLowerCase().includes(searchText);

    const matchesCategory =
      categoryFilter === "ALL" ||
      service.category === categoryFilter;

    const matchesStatus =
      statusFilter === "ALL" ||
      service.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  /*
   * Categories
   */
  const categories = Array.from(
    new Set(
      services
        .map((service) => service.category)
        .filter(Boolean)
    )
  );

  /*
   * Statistics
   */
  const totalServices = services.length;

  const activeServices = services.filter(
    (service) => service.status === "ACTIVE"
  ).length;

  const inactiveServices = services.filter(
    (service) => service.status === "INACTIVE"
  ).length;

  return (
    <main className="w-full min-w-0 space-y-5">
      <DashboardPageHeader
        title="Citizen Services"
        description="Manage services provided to citizens through the city administration portal."
        actions={<button
            type="button"
            onClick={handleAdd}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-white/20"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 5v14M5 12h14"
              />
            </svg>

            Add Citizen Service
          </button>}
      />

      {/* Main Content */}
      <div className="w-full min-w-0">
        {/* Messages */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            <svg
              className="mt-0.5 h-5 w-5 shrink-0"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10A8 8 0 1 1 2 10a8 8 0 0 1 16 0ZM9 5a1 1 0 1 1 2 0v4a1 1 0 1 1-2 0V5Zm1 8a1.25 1.25 0 1 0 0-2.5A1.25 1.25 0 0 0 10 13Z"
                clipRule="evenodd"
              />
            </svg>

            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-start gap-3 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
            <svg
              className="mt-0.5 h-5 w-5 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m5 12 4 4L19 6"
              />
            </svg>

            <span>{success}</span>
          </div>
        )}

        {/* Statistics */}
        <div className="mb-5 grid gap-4 sm:grid-cols-3">
          {/* Total */}
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total Services
                </p>

                <p className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                  {totalServices}
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#123B5D]/10 text-[#123B5D]">
                <svg
                  className="h-6 w-6"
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

          {/* Active */}
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Active Services
                </p>

                <p className="mt-1 text-2xl font-extrabold text-green-600">
                  {activeServices}
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m5 12 4 4L19 6"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Inactive */}
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Inactive Services
                </p>

                <p className="mt-1 text-2xl font-extrabold text-gray-500">
                  {inactiveServices}
                </p>
              </div>

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
                <svg
                  className="h-6 w-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 6l12 12M18 6 6 18"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="mb-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-4 py-4 sm:px-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-[#123B5D]">
                    {editingId
                      ? "Edit Citizen Service"
                      : "Add Citizen Service"}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Enter the service information below.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                    setError("");
                  }}
                  className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                  aria-label="Close form"
                >
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 6l12 12M18 6 6 18"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-4 sm:p-5">
              <div className="grid gap-4 md:grid-cols-2">
                {/* Title */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="title"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Service Title
                  </label>

                  <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter service title"
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="title-amharic" className="mb-2 block text-sm font-semibold text-gray-700">
                    Service Title in Amharic (optional)
                  </label>
                  <input
                    id="title-amharic"
                    type="text"
                    value={titleAmharic}
                    onChange={(e) => setTitleAmharic(e.target.value)}
                    placeholder="የአገልግሎቱን ርዕስ በአማርኛ ያስገቡ"
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                  />
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="title-oromo" className="mb-2 block text-sm font-semibold text-gray-700">
                    Service Title in Afaan Oromo (optional)
                  </label>
                  <input
                    id="title-oromo"
                    type="text"
                    value={titleOromo}
                    onChange={(e) => setTitleOromo(e.target.value)}
                    placeholder="Mata-duree tajaajilaa Afaan Oromootiin galchi"
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                  />
                </div>

                {/* Category */}
                <div>
                  <label
                    htmlFor="category"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Category
                  </label>

                  <input
                    id="category"
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. Land, Health, Licensing"
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                  />
                </div>

                {/* Status */}
                <div>
                  <label
                    htmlFor="status"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Status
                  </label>

                  <select
                    id="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="description"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Description
                  </label>

                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the citizen service..."
                    rows={4}
                    className="w-full resize-none rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
                  />
                </div>
              </div>

              {/* Form Buttons */}
              <div className="mt-5 flex flex-col-reverse gap-3 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                    setError("");
                  }}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-[#123B5D] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d2f4b] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Service"
                    : "Save Service"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search and Filters */}
        <div className="mb-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#123B5D]">
              Find Services
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Search and filter the citizen service directory.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {/* Search */}
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" d="m20 20-4-4" />
                </svg>
              </div>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search services..."
                className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2.5 pl-12 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
              />
            </div>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
            >
              <option value="ALL">All Categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/10"
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </div>

        {/* Services Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-4 py-4 sm:px-5">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#123B5D]">
                  Service Directory
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {filteredServices.length} service
                  {filteredServices.length !== 1 ? "s" : ""} displayed
                </p>
              </div>

              <div className="text-sm font-medium text-gray-500">
                {totalServices} total
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex min-h-[220px] items-center justify-center">
              <div className="flex items-center gap-3 text-sm text-gray-500">
                <svg
                  className="h-5 w-5 animate-spin text-[#123B5D]"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="opacity-30"
                  />

                  <path
                    d="M21 12a9 9 0 0 1-9 9"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>

                Loading services...
              </div>
            </div>
          ) : filteredServices.length === 0 ? (
            <div className="flex min-h-[220px] flex-col items-center justify-center px-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F4F7F9] text-[#123B5D]">
                <svg
                  className="h-7 w-7"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h6m-6 4h6m3 5H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2Z"
                  />

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13 3v5h5"
                  />
                </svg>
              </div>

              <h3 className="mt-4 text-base font-bold text-gray-700">
                No Citizen Services Found
              </h3>

              <p className="mt-1 max-w-md text-sm text-gray-500">
                Add a new citizen service or adjust your search and filters.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px]">
                <thead className="bg-[#F4F7F9]">
                  <tr>
                    <th className="px-5 py-3.5 text-left text-sm font-semibold text-gray-600">
                      Service
                    </th>

                    <th className="px-5 py-3.5 text-left text-sm font-semibold text-gray-600">
                      Category
                    </th>

                    <th className="px-5 py-3.5 text-left text-sm font-semibold text-gray-600">
                      Description
                    </th>

                    <th className="px-5 py-3.5 text-left text-sm font-semibold text-gray-600">
                      Status
                    </th>

                    <th className="px-5 py-3.5 text-right text-sm font-semibold text-gray-600">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredServices.map((service) => (
                    <tr
                      key={service.id}
                      className="transition hover:bg-[#F4F7F9]/60"
                    >
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-[#123B5D]">
                          {service.title}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-[#123B5D]/10 px-3 py-1 text-xs font-semibold text-[#123B5D]">
                          {service.category}
                        </span>
                      </td>

                      <td className="max-w-md px-5 py-4">
                        <p className="line-clamp-2 text-sm leading-relaxed text-gray-500">
                          {service.description}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        {service.status === "ACTIVE" ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                            Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                            Inactive
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => handleEdit(service)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-[#123B5D]/20 hover:bg-[#123B5D]/5 hover:text-[#123B5D]"
                            title="Edit service"
                            aria-label="Edit service"
                          >
                            <svg
                              className="h-4 w-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 20h9"
                              />

                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5Z"
                              />
                            </svg>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDelete(service.id)}
                            className="rounded-lg border border-gray-200 p-2 text-gray-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                            title="Delete service"
                            aria-label="Delete service"
                          >
                            <svg
                              className="h-4 w-4"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M4 7h16"
                              />

                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M10 11v6M14 11v6"
                              />

                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 7l1 13h10l1-13M9 7V4h6v3"
                              />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

