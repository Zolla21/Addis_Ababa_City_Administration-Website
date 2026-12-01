"use client";

import { useEffect, useState } from "react";
import DashboardPageHeader from "@/components/DashboardPageHeader";

type Project = {
  id: number;
  title: string;
  titleAmharic: string | null;
  titleOromo: string | null;
  description: string;
  location: string;
  status: "PLANNED" | "ONGOING" | "COMPLETED" | "CANCELLED";
  startDate: string | null;
  endDate: string | null;
  createdAt?: string;
  updatedAt?: string;
};

const statuses = [
  {
    value: "PLANNED",
    label: "Planned",
  },
  {
    value: "ONGOING",
    label: "Ongoing",
  },
  {
    value: "COMPLETED",
    label: "Completed",
  },
  {
    value: "CANCELLED",
    label: "Cancelled",
  },
];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [projects, setProjects] = useState<Project[]>([]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [title, setTitle] = useState("");
  const [titleAmharic, setTitleAmharic] = useState("");
  const [titleOromo, setTitleOromo] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] =
    useState<Project["status"]>("PLANNED");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/projects");

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message || "Unable to load projects."
        );
        return;
      }

      setProjects(data.projects || []);
    } catch (error) {
      console.error("LOAD PROJECTS ERROR:", error);
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = projects.filter((project) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      project.title.toLowerCase().includes(searchValue) ||
      project.description
        .toLowerCase()
        .includes(searchValue) ||
      project.location
        .toLowerCase()
        .includes(searchValue) ||
      project.status.toLowerCase().includes(searchValue);

    const matchesStatus =
      statusFilter === "ALL" ||
      project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const openAddForm = () => {
    setEditingId(null);
    setTitle("");
    setTitleAmharic("");
    setTitleOromo("");
    setDescription("");
    setLocation("");
    setStatus("PLANNED");
    setStartDate("");
    setEndDate("");
    setError("");
    setSuccess("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const openEditForm = (project: Project) => {
    setEditingId(project.id);
    setTitle(project.title);
    setTitleAmharic(project.titleAmharic || "");
    setTitleOromo(project.titleOromo || "");
    setDescription(project.description);
    setLocation(project.location);
    setStatus(project.status);

    setStartDate(
      project.startDate
        ? project.startDate.substring(0, 10)
        : ""
    );

    setEndDate(
      project.endDate
        ? project.endDate.substring(0, 10)
        : ""
    );

    setError("");
    setSuccess("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setTitle("");
    setTitleAmharic("");
    setTitleOromo("");
    setDescription("");
    setLocation("");
    setStatus("PLANNED");
    setStartDate("");
    setEndDate("");
    setError("");
  };

  const validateForm = () => {
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();
    const trimmedLocation = location.trim();

    if (trimmedTitle.length < 3) {
      setError(
        "Project title must contain at least 3 characters."
      );
      return false;
    }

    if (trimmedDescription.length < 10) {
      setError(
        "Project description must contain at least 10 characters."
      );
      return false;
    }

    if (trimmedLocation.length < 2) {
      setError(
        "Project location must contain at least 2 characters."
      );
      return false;
    }

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (end.getTime() < start.getTime()) {
        setError(
          "End date cannot be earlier than start date."
        );
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!validateForm()) {
      return;
    }

    try {
      setSaving(true);

      const payload = {
        title: title.trim(),
        titleAmharic: titleAmharic.trim() || null,
        titleOromo: titleOromo.trim() || null,
        description: description.trim(),
        location: location.trim(),
        status,
        startDate: startDate || null,
        endDate: endDate || null,
      };

      const response =
        editingId !== null
          ? await fetch("/api/projects", {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                id: editingId,
                ...payload,
              }),
            })
          : await fetch("/api/projects", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(payload),
            });

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message || "Unable to save project."
        );
        return;
      }

      await loadProjects();

      setSuccess(
        editingId !== null
          ? "Project updated successfully."
          : "Project created successfully."
      );

      closeForm();
    } catch (error) {
      console.error("SAVE PROJECT ERROR:", error);
      setError("Unable to connect to the server.");
    } finally {
      setSaving(false);
    }
  };

  const deleteProject = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      const response = await fetch("/api/projects", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message || "Unable to delete project."
        );
        return;
      }

      await loadProjects();

      setSuccess("Project deleted successfully.");
    } catch (error) {
      console.error("DELETE PROJECT ERROR:", error);
      setError("Unable to connect to the server.");
    }
  };

  const getStatusLabel = (value: Project["status"]) => {
    const found = statuses.find(
      (item) => item.value === value
    );

    return found?.label || value;
  };

  const getStatusClass = (value: Project["status"]) => {
    if (value === "ONGOING") {
      return "bg-blue-100 text-blue-700";
    }

    if (value === "COMPLETED") {
      return "bg-green-100 text-green-700";
    }

    if (value === "CANCELLED") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  const formatDate = (date: string | null) => {
    if (!date) {
      return "Not specified";
    }

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main className="w-full min-w-0 overflow-x-hidden">

      <DashboardPageHeader title="Project Management" description="Manage and monitor city development projects." />

      <section className="w-full min-w-0 py-5">

        {/* PAGE INTRODUCTION */}

        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div className="min-w-0">

            <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
              Development Administration
            </p>

            <h2 className="mt-1 text-xl font-bold text-[#123B5D]">
              Manage City Projects
            </h2>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Create, monitor, update and manage Addis Ababa City Administration projects.
            </p>

          </div>

          {!showForm && (
            <button
              type="button"
              onClick={openAddForm}
              className="shrink-0 rounded-lg bg-[#123B5D] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0d2d46]"
            >
              + Add Project
            </button>
          )}

        </div>

        {/* MESSAGES */}

        {success && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">

            <span>{success}</span>

            <button
              type="button"
              onClick={() => setSuccess("")}
              className="text-green-700 hover:text-green-900"
              aria-label="Close success message"
            >
              ×
            </button>

          </div>
        )}

        {error && !showForm && (
          <div className="mb-4 flex items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">

            <span>{error}</span>

            <button
              type="button"
              onClick={() => setError("")}
              className="text-red-700 hover:text-red-900"
              aria-label="Close error message"
            >
              ×
            </button>

          </div>
        )}

        {/* ADD OR EDIT FORM */}

        {showForm && (
          <div className="mb-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

            <div className="h-1 w-full bg-[#D4A72C]" />

            <div className="p-4 sm:p-5">

              <div className="mb-5 flex items-center justify-between gap-3 border-b border-gray-200 pb-4">

                <div className="min-w-0">

                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                    Project Details
                  </p>

                  <h3 className="mt-1 text-lg font-bold text-[#123B5D]">
                    {editingId !== null
                      ? "Edit Project"
                      : "Add New Project"}
                  </h3>

                  <p className="mt-0.5 text-xs text-gray-500">
                    Enter project information below.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={closeForm}
                  className="shrink-0 rounded-lg border border-gray-300 px-3 py-1.5 text-lg leading-none text-gray-500 transition hover:bg-gray-50 hover:text-gray-800"
                  aria-label="Close form"
                >
                  ×
                </button>

              </div>

              {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>

                <div className="space-y-4">

                  {/* TITLE AND LOCATION */}

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                    <div>

                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                        Project Title
                      </label>

                      <input
                        type="text"
                        value={title}
                        onChange={(e) =>
                          setTitle(e.target.value)
                        }
                        placeholder="Enter project title"
                        required
                        className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                      />

                    </div>

                    <div>

                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                        Location
                      </label>

                      <input
                        type="text"
                        value={location}
                        onChange={(e) =>
                          setLocation(e.target.value)
                        }
                        placeholder="Enter project location"
                        required
                        className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                      />

                    </div>

                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Project Title in Amharic (optional)
                    </label>
                    <input
                      type="text"
                      value={titleAmharic}
                      onChange={(e) => setTitleAmharic(e.target.value)}
                      placeholder="የፕሮጀክቱን ርዕስ በአማርኛ ያስገቡ"
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Project Title in Afaan Oromo (optional)
                    </label>
                    <input
                      type="text"
                      value={titleOromo}
                      onChange={(e) => setTitleOromo(e.target.value)}
                      placeholder="Mata-duree pirojektii Afaan Oromootiin galchi"
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />
                  </div>

                  {/* DESCRIPTION */}

                  <div>

                    <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                      Description
                    </label>

                    <textarea
                      value={description}
                      onChange={(e) =>
                        setDescription(e.target.value)
                      }
                      placeholder="Enter project description"
                      required
                      rows={4}
                      className="w-full resize-none rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />

                  </div>

                  {/* STATUS AND DATES */}

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

                    <div>

                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                        Status
                      </label>

                      <select
                        value={status}
                        onChange={(e) =>
                          setStatus(
                            e.target.value as Project["status"]
                          )
                        }
                        className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                      >

                        {statuses.map((item) => (
                          <option
                            key={item.value}
                            value={item.value}
                          >
                            {item.label}
                          </option>
                        ))}

                      </select>

                    </div>

                    <div>

                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                        Start Date
                      </label>

                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) =>
                          setStartDate(e.target.value)
                        }
                        className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                      />

                    </div>

                    <div>

                      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                        End Date
                      </label>

                      <input
                        type="date"
                        value={endDate}
                        onChange={(e) =>
                          setEndDate(e.target.value)
                        }
                        className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                      />

                    </div>

                  </div>

                </div>

                {/* FORM ACTIONS */}

                <div className="mt-5 flex flex-col gap-2 border-t border-gray-200 pt-4 sm:flex-row sm:justify-end">

                  <button
                    type="button"
                    onClick={closeForm}
                    disabled={saving}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-[#123B5D] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0d2d46] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving
                      ? "Saving..."
                      : editingId !== null
                      ? "Update Project"
                      : "Save Project"}
                  </button>

                </div>

              </form>

            </div>

          </div>
        )}

        {/* SEARCH AND FILTER */}

        <div className="mb-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="h-1 w-full bg-[#D4A72C]" />

          <div className="p-4 sm:p-5">

            <div className="mb-4">

              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                Project Administration
              </p>

              <h3 className="mt-1 text-base font-bold text-[#123B5D]">
                Search and Filter Projects
              </h3>

              <p className="mt-0.5 text-xs text-gray-500">
                Search by project details or filter by status.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

              <div className="min-w-0 md:col-span-2">

                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Search Projects
                </label>

                <input
                  type="text"
                  placeholder="Search title, description, location, or status..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                />

              </div>

              <div className="min-w-0">

                <label className="mb-1.5 block text-xs font-semibold text-gray-700">
                  Status
                </label>

                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value)
                  }
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                >

                  <option value="ALL">
                    All Statuses
                  </option>

                  {statuses.map((item) => (
                    <option
                      key={item.value}
                      value={item.value}
                    >
                      {item.label}
                    </option>
                  ))}

                </select>

              </div>

            </div>

          </div>

        </div>

        {/* PROJECT RECORDS */}

        <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="flex flex-col gap-1 border-b border-gray-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <h3 className="text-base font-bold text-[#123B5D]">
                Project Records
              </h3>

              <p className="mt-0.5 text-xs text-gray-500">
                {filteredProjects.length} project
                {filteredProjects.length !== 1
                  ? "s"
                  : ""}{" "}
                found
              </p>

            </div>

            {!loading && projects.length > 0 && (
              <div className="text-xs font-medium text-gray-500">
                Total records:{" "}
                <span className="font-bold text-[#123B5D]">
                  {projects.length}
                </span>
              </div>
            )}

          </div>

          <div className="max-w-full overflow-x-auto">

            <table className="w-full min-w-[850px]">

              <thead className="bg-[#123B5D] text-white">

                <tr>

                  <th className="px-3 py-3 text-left text-[11px] font-semibold">
                    Project
                  </th>

                  <th className="px-3 py-3 text-left text-[11px] font-semibold">
                    Location
                  </th>

                  <th className="px-3 py-3 text-left text-[11px] font-semibold">
                    Status
                  </th>

                  <th className="px-3 py-3 text-left text-[11px] font-semibold">
                    Timeline
                  </th>

                  <th className="px-3 py-3 text-right text-[11px] font-semibold">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredProjects.map((project) => (

                  <tr
                    key={project.id}
                    className="transition hover:bg-[#F8FAFC]"
                  >

                    <td className="max-w-sm px-3 py-4 align-top">

                      <p className="text-sm font-semibold text-gray-800">
                        {project.title}
                      </p>

                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-500">
                        {project.description}
                      </p>

                    </td>

                    <td className="px-3 py-4 align-top">

                      <span className="text-xs font-medium text-[#123B5D]">
                        {project.location}
                      </span>

                    </td>

                    <td className="px-3 py-4 align-top">

                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${getStatusClass(
                          project.status
                        )}`}
                      >
                        {getStatusLabel(
                          project.status
                        )}
                      </span>

                    </td>

                    <td className="whitespace-nowrap px-3 py-4 align-top text-xs text-gray-600">

                      <div className="space-y-1">

                        <p>
                          <span className="font-semibold text-gray-700">
                            Start:
                          </span>{" "}
                          {formatDate(
                            project.startDate
                          )}
                        </p>

                        <p>
                          <span className="font-semibold text-gray-700">
                            End:
                          </span>{" "}
                          {formatDate(
                            project.endDate
                          )}
                        </p>

                      </div>

                    </td>

                    <td className="px-3 py-4 align-top">

                      <div className="flex justify-end gap-1.5">

                        <button
                          type="button"
                          onClick={() =>
                            openEditForm(project)
                          }
                          className="rounded-lg border border-[#123B5D] px-2.5 py-1.5 text-xs font-semibold text-[#123B5D] transition hover:bg-[#123B5D] hover:text-white"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            deleteProject(project.id)
                          }
                          className="rounded-lg border border-red-500 px-2.5 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-500 hover:text-white"
                        >
                          Delete
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {loading && (
            <div className="p-10 text-center">

              <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-gray-200 border-t-[#123B5D]" />

              <p className="mt-3 text-sm text-gray-500">
                Loading projects...
              </p>

            </div>
          )}

          {!loading &&
            filteredProjects.length === 0 && (
              <div className="p-10 text-center">

                <div className="text-3xl">
                  📁
                </div>

                <h4 className="mt-3 text-sm font-semibold text-[#123B5D]">
                  No projects found
                </h4>

                <p className="mt-1 text-xs text-gray-500">
                  Try changing your search or status filter.
                </p>

              </div>
            )}

        </div>

      </section>

    </main>
  );
}
