
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type UserRole =
  | "SUPER_ADMIN"
  | "PROJECT_MANAGER"
  | "SERVICE_OFFICER"
  | "CONTENT_MANAGER";

type UserStatus = "Active" | "Inactive";

type User = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
};

const roles = [
  { value: "SUPER_ADMIN", label: "Super Admin" },
  { value: "PROJECT_MANAGER", label: "Project Manager" },
  { value: "SERVICE_OFFICER", label: "Service Officer" },
  { value: "CONTENT_MANAGER", label: "Content Manager" },
];

const statuses = [
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const [role, setRole] =
    useState<UserRole>("SERVICE_OFFICER");

  const [status, setStatus] =
    useState<UserStatus>("Active");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/users", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to load users.");
        return;
      }

      setUsers(data.users || []);
    } catch (error) {
      console.error("LOAD USERS ERROR:", error);
      setError("Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter((user) => {
    const searchValue = search.toLowerCase();

    const matchesSearch =
      user.name.toLowerCase().includes(searchValue) ||
      user.email.toLowerCase().includes(searchValue) ||
      (user.phone || "").toLowerCase().includes(searchValue) ||
      user.role.toLowerCase().includes(searchValue);

    const matchesRole =
      roleFilter === "ALL" || user.role === roleFilter;

    const matchesStatus =
      statusFilter === "ALL" || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const activeUsers = users.filter(
    (user) => user.status === "Active"
  ).length;

  const inactiveUsers = users.filter(
    (user) => user.status === "Inactive"
  ).length;

  const adminUsers = users.filter(
    (user) => user.role === "SUPER_ADMIN"
  ).length;

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setRole("SERVICE_OFFICER");
    setStatus("Active");
    setError("");
  };

  const openAddForm = () => {
    resetForm();
    setSuccess("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const openEditForm = (user: User) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone || "");
    setPassword("");
    setRole(user.role);
    setStatus(user.status);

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
    resetForm();
  };

  const validatePhone = (value: string) => {
    if (!value.trim()) {
      return true;
    }

    const cleaned = value.replace(/\s/g, "");

    return /^(?:09|07)\d{8}$|^\+251(?:9|7)\d{8}$/.test(
      cleaned
    );
  };

  const validateForm = () => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 3) {
      setError("Name must contain at least 3 characters.");
      return false;
    }

    if (!trimmedEmail.includes("@")) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (!validatePhone(phone)) {
      setError(
        "Please enter a valid Ethiopian phone number, such as 0912345678 or +251912345678."
      );
      return false;
    }

    if (editingId === null && password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return false;
    }

    if (
      editingId !== null &&
      password &&
      password.length < 8
    ) {
      setError("Password must contain at least 8 characters.");
      return false;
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

      const cleanedPhone = phone.trim()
        ? phone.replace(/\s/g, "")
        : null;

      const payload: {
        name: string;
        email: string;
        phone: string | null;
        role: UserRole;
        status: UserStatus;
        password?: string;
      } = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: cleanedPhone,
        role,
        status,
      };

      if (password.trim()) {
        payload.password = password;
      }

      const response =
        editingId !== null
          ? await fetch("/api/users", {
              method: "PUT",
              headers: {
                "Content-Type": "application/json",
              },
              credentials: "include",
              body: JSON.stringify({
                id: editingId,
                ...payload,
              }),
            })
          : await fetch("/api/users", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              credentials: "include",
              body: JSON.stringify({
                ...payload,
                password,
              }),
            });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to save user.");
        return;
      }

      await loadUsers();

      const wasEditing = editingId !== null;

      setShowForm(false);
      resetForm();

      setSuccess(
        wasEditing
          ? "User updated successfully."
          : "User created successfully."
      );
    } catch (error) {
      console.error("SAVE USER ERROR:", error);
      setError("Unable to connect to the server.");
    } finally {
      setSaving(false);
    }
  };

  const deleteUser = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      setSuccess("");

      const response = await fetch("/api/users", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Unable to delete user.");
        return;
      }

      await loadUsers();

      setSuccess("User deleted successfully.");
    } catch (error) {
      console.error("DELETE USER ERROR:", error);
      setError("Unable to connect to the server.");
    }
  };

  const getRoleLabel = (role: UserRole) => {
    const found = roles.find(
      (item) => item.value === role
    );

    return found?.label || role;
  };

  const getRoleClass = (role: UserRole) => {
    if (role === "SUPER_ADMIN") {
      return "bg-purple-100 text-purple-700";
    }

    if (role === "PROJECT_MANAGER") {
      return "bg-indigo-100 text-indigo-700";
    }

    if (role === "SERVICE_OFFICER") {
      return "bg-green-100 text-green-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  const getStatusClass = (status: UserStatus) => {
    if (status === "Active") {
      return "bg-green-100 text-green-700";
    }

    return "bg-red-100 text-red-700";
  };

  return (
    <main className="w-full min-w-0 overflow-x-hidden">
      {/* Compact Header */}
      <header className="overflow-hidden rounded-xl bg-gradient-to-br from-[#071F33] via-[#123B5D] to-[#174B73] text-white shadow-md">
        <div className="h-1 w-full bg-[#D4A72C]" />

        <div className="relative flex items-center justify-between gap-3 px-4 py-3.5">
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
              Addis Ababa City Administration
            </p>

            <h1 className="mt-0.5 truncate text-base font-bold sm:text-lg">
              User Management
            </h1>

            <p className="mt-0.5 hidden text-[11px] text-white/55 sm:block">
              Manage administration portal accounts and access.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="shrink-0 rounded-lg bg-[#D4A72C] px-3 py-2 text-xs font-bold text-[#071F33] transition hover:bg-[#e1b83e]"
          >
            Dashboard
          </Link>
        </div>
      </header>

      <section className="w-full min-w-0 py-5">
        {/* Page Heading */}
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
              Administration
            </p>

            <h2 className="mt-0.5 text-2xl font-bold text-[#123B5D]">
              Portal Users
            </h2>

            <p className="mt-1 text-xs text-gray-500 sm:text-sm">
              Manage users, roles, permissions, and account status.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddForm}
            className="shrink-0 rounded-lg bg-[#123B5D] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#D4A72C] hover:text-[#071F33]"
          >
            + Add User
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
          <div className="rounded-xl border border-gray-200 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                  Total Users
                </p>

                <p className="mt-1 text-2xl font-extrabold text-[#123B5D]">
                  {users.length}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#123B5D] text-base text-white">
                👥
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                  Active
                </p>

                <p className="mt-1 text-2xl font-extrabold text-green-600">
                  {activeUsers}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-50 text-base">
                ✓
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                  Inactive
                </p>

                <p className="mt-1 text-2xl font-extrabold text-red-600">
                  {inactiveUsers}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-base">
                !
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                  Super Admins
                </p>

                <p className="mt-1 text-2xl font-extrabold text-purple-600">
                  {adminUsers}
                </p>
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-50 text-base">
                🔐
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        {success && (
          <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 text-xs font-medium text-green-700">
            {success}
          </div>
        )}

        {error && !showForm && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Add/Edit Form */}
        {showForm && (
          <div className="mb-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="h-1 w-full bg-[#D4A72C]" />

            <div className="p-4 sm:p-5">
              <div className="mb-4 flex items-center justify-between border-b border-gray-200 pb-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                    User Account
                  </p>

                  <h3 className="mt-0.5 text-lg font-bold text-[#123B5D]">
                    {editingId !== null
                      ? "Edit User"
                      : "Add New User"}
                  </h3>

                  <p className="mt-0.5 text-xs text-gray-500">
                    Enter account information and access details.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-lg leading-none text-gray-500 transition hover:bg-gray-50 hover:text-gray-800 disabled:opacity-50"
                  aria-label="Close form"
                >
                  ×
                </button>
              </div>

              {error && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="user-name"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      Full Name
                    </label>

                    <input
                      id="user-name"
                      type="text"
                      value={name}
                      onChange={(e) =>
                        setName(e.target.value)
                      }
                      placeholder="Enter full name"
                      required
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="user-email"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      Email Address
                    </label>

                    <input
                      id="user-email"
                      type="email"
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      placeholder="Enter email address"
                      required
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="user-phone"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      Phone Number
                    </label>

                    <input
                      id="user-phone"
                      type="text"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value)
                      }
                      placeholder="09XXXXXXXX or +2519XXXXXXXX"
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />

                    <p className="mt-1 text-[10px] text-gray-400">
                      Optional • Ethiopian format
                    </p>
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="user-password"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      Password
                    </label>

                    <input
                      id="user-password"
                      type="password"
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      placeholder={
                        editingId !== null
                          ? "Leave blank to keep current password"
                          : "Enter password"
                      }
                      required={editingId === null}
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    />

                    <p className="mt-1 text-[10px] text-gray-400">
                      Minimum 8 characters
                    </p>
                  </div>

                  {/* Role */}
                  <div>
                    <label
                      htmlFor="user-role"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      Role
                    </label>

                    <select
                      id="user-role"
                      value={role}
                      onChange={(e) =>
                        setRole(
                          e.target.value as UserRole
                        )
                      }
                      className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                    >
                      {roles.map((item) => (
                        <option
                          key={item.value}
                          value={item.value}
                        >
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Status */}
                  <div>
                    <label
                      htmlFor="user-status"
                      className="mb-1.5 block text-xs font-semibold text-gray-700"
                    >
                      Status
                    </label>

                    <select
                      id="user-status"
                      value={status}
                      onChange={(e) =>
                        setStatus(
                          e.target.value as UserStatus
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
                </div>

                {/* Form Buttons */}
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
                    className="rounded-lg bg-[#123B5D] px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#D4A72C] hover:text-[#071F33] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {saving
                      ? "Saving..."
                      : editingId !== null
                      ? "Update User"
                      : "Save User"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Search & Filters */}
        <div className="mb-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="h-1 w-full bg-[#D4A72C]" />

          <div className="p-4">
            <div className="mb-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                User Directory
              </p>

              <h3 className="mt-0.5 text-base font-bold text-[#123B5D]">
                Search & Filter
              </h3>

              <p className="mt-0.5 text-xs text-gray-500">
                Find users by name, email, phone, role, or status.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {/* Search */}
              <div className="min-w-0">
                <label
                  htmlFor="user-search"
                  className="mb-1.5 block text-xs font-semibold text-gray-700"
                >
                  Search Users
                </label>

                <input
                  id="user-search"
                  type="text"
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                />
              </div>

              {/* Role Filter */}
              <div className="min-w-0">
                <label
                  htmlFor="role-filter"
                  className="mb-1.5 block text-xs font-semibold text-gray-700"
                >
                  Role
                </label>

                <select
                  id="role-filter"
                  value={roleFilter}
                  onChange={(e) =>
                    setRoleFilter(e.target.value)
                  }
                  className="h-10 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                >
                  <option value="ALL">
                    All Roles
                  </option>

                  {roles.map((item) => (
                    <option
                      key={item.value}
                      value={item.value}
                    >
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div className="min-w-0">
                <label
                  htmlFor="status-filter"
                  className="mb-1.5 block text-xs font-semibold text-gray-700"
                >
                  Status
                </label>

                <select
                  id="status-filter"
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

        {/* Users Table */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-gray-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                Accounts
              </p>

              <h3 className="mt-0.5 text-base font-bold text-[#123B5D]">
                User Records
              </h3>
            </div>

            <p className="text-xs text-gray-500">
              {filteredUsers.length} user
              {filteredUsers.length !== 1 ? "s" : ""} found
            </p>
          </div>

          {loading ? (
            <div className="p-8 text-center">
              <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-4 border-gray-200 border-t-[#D4A72C]" />

              <p className="text-xs font-medium text-gray-500">
                Loading users...
              </p>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="p-8 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-lg">
                👥
              </div>

              <p className="mt-3 text-sm font-semibold text-gray-700">
                No users found.
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Try adjusting your search or filters.
              </p>
            </div>
          ) : (
            <div className="max-w-full overflow-x-auto">
              <table className="w-full min-w-[820px]">
                <thead className="bg-[#071F33] text-white">
                  <tr>
                    <th className="px-3 py-3 text-left text-[11px] font-semibold">
                      User
                    </th>

                    <th className="px-3 py-3 text-left text-[11px] font-semibold">
                      Phone
                    </th>

                    <th className="px-3 py-3 text-left text-[11px] font-semibold">
                      Role
                    </th>

                    <th className="px-3 py-3 text-left text-[11px] font-semibold">
                      Status
                    </th>

                    <th className="px-3 py-3 text-right text-[11px] font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="transition hover:bg-[#F8FAFB]"
                    >
                      <td className="px-3 py-3 align-top">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#123B5D] text-xs font-bold text-white">
                            {user.name
                              ?.charAt(0)
                              .toUpperCase() || "U"}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-gray-800">
                              {user.name}
                            </p>

                            <p className="mt-0.5 truncate text-xs text-gray-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="whitespace-nowrap px-3 py-3 align-top text-xs text-gray-600">
                        {user.phone || (
                          <span className="italic text-gray-400">
                            Not provided
                          </span>
                        )}
                      </td>

                      <td className="px-3 py-3 align-top">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${getRoleClass(
                            user.role
                          )}`}
                        >
                          {getRoleLabel(user.role)}
                        </span>
                      </td>

                      <td className="px-3 py-3 align-top">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${getStatusClass(
                            user.status
                          )}`}
                        >
                          <span className="mr-1">
                            {user.status === "Active"
                              ? "●"
                              : "○"}
                          </span>

                          {user.status}
                        </span>
                      </td>

                      <td className="px-3 py-3 align-top">
                        <div className="flex justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              openEditForm(user)
                            }
                            className="rounded-lg border border-[#123B5D] px-2.5 py-1.5 text-xs font-semibold text-[#123B5D] transition hover:bg-[#123B5D] hover:text-white"
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              deleteUser(user.id)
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
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-5 border-t border-gray-200 py-4 text-center">
        <p className="text-[10px] text-gray-400">
          Addis Ababa City Administration • Administration Portal • 2026
        </p>
      </footer>
    </main>
  );
}

