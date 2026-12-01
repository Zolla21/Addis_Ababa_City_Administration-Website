"use client";

import { useState } from "react";
import Link from "next/link";
import DashboardPageHeader from "@/components/DashboardPageHeader";

export default function SystemSettingsPage() {
  const [websiteTitle, setWebsiteTitle] = useState(
    "Addis Ababa City Administration"
  );

  const [contactEmail, setContactEmail] = useState(
    "info@addisababa.gov.et"
  );

  const [contactPhone, setContactPhone] = useState(
    "+251 11 111 1111"
  );

  const [address, setAddress] = useState(
    "Addis Ababa, Ethiopia"
  );

  const [websiteStatus, setWebsiteStatus] =
    useState("Active");

  const [maintenanceMode, setMaintenanceMode] =
    useState(false);

  const [emailNotifications, setEmailNotifications] =
    useState(true);

  const [serviceNotifications, setServiceNotifications] =
    useState(true);

  const [message, setMessage] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!websiteTitle.trim()) {
      setMessage("Website title is required.");
      return;
    }

    if (!contactEmail.trim()) {
      setMessage("Contact email is required.");
      return;
    }

    if (!contactPhone.trim()) {
      setMessage("Contact phone is required.");
      return;
    }

    if (!address.trim()) {
      setMessage("Office address is required.");
      return;
    }

    setMessage(
      "System settings saved successfully."
    );
  };

  const handleReset = () => {
    setWebsiteTitle(
      "Addis Ababa City Administration"
    );
    setContactEmail(
      "info@addisababa.gov.et"
    );
    setContactPhone(
      "+251 11 111 1111"
    );
    setAddress(
      "Addis Ababa, Ethiopia"
    );
    setWebsiteStatus("Active");
    setMaintenanceMode(false);
    setEmailNotifications(true);
    setServiceNotifications(true);
    setMessage("Settings have been reset.");
  };

  return (
    <main className="w-full min-w-0 overflow-x-hidden">

      <DashboardPageHeader
        title="System Settings"
        description="Manage administration portal configuration."
      />

      <div className="w-full min-w-0 py-5">

        {/* INTRODUCTION */}

        <div className="mb-5">

          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A72C]">
            Administration Configuration
          </p>

          <h2 className="mt-1 text-xl font-bold text-[#123B5D]">
            Portal Settings
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Configure general information, website behavior,
            and administration notifications.
          </p>

        </div>

        {/* SETTINGS FORM */}

        <form
          onSubmit={handleSave}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
        >

          {/* GENERAL INFORMATION */}

          <section className="p-5 sm:p-6 lg:p-7">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123B5D] text-lg text-white">
                ⚙
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#071F33]">
                  General Information
                </h3>

                <p className="text-xs text-gray-500">
                  Manage the main administration contact information.
                </p>
              </div>

            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

              {/* WEBSITE TITLE */}

              <div className="lg:col-span-2">

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Website Title
                </label>

                <input
                  type="text"
                  value={websiteTitle}
                  onChange={(e) =>
                    setWebsiteTitle(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                />

              </div>

              {/* EMAIL */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Contact Email
                </label>

                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) =>
                    setContactEmail(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                />

              </div>

              {/* PHONE */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Contact Phone
                </label>

                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) =>
                    setContactPhone(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                />

              </div>

              {/* ADDRESS */}

              <div className="lg:col-span-2">

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Office Address
                </label>

                <input
                  type="text"
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                />

              </div>

            </div>

          </section>

          {/* WEBSITE CONFIGURATION */}

          <section className="border-t border-gray-200 p-5 sm:p-6 lg:p-7">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123B5D] text-lg text-white">
                🌐
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#071F33]">
                  Website Configuration
                </h3>

                <p className="text-xs text-gray-500">
                  Control the availability and operational status of the website.
                </p>
              </div>

            </div>

            <div className="space-y-5">

              {/* WEBSITE STATUS */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Website Status
                </label>

                <select
                  value={websiteStatus}
                  onChange={(e) =>
                    setWebsiteStatus(e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#123B5D] focus:ring-2 focus:ring-[#123B5D]/10"
                >
                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>
                </select>

              </div>

              {/* MAINTENANCE */}

              <ToggleSetting
                title="Maintenance Mode"
                description="Temporarily disable public website access."
                enabled={maintenanceMode}
                onToggle={() =>
                  setMaintenanceMode(
                    !maintenanceMode
                  )
                }
              />

            </div>

          </section>

          {/* NOTIFICATION SETTINGS */}

          <section className="border-t border-gray-200 p-5 sm:p-6 lg:p-7">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#123B5D] text-lg text-white">
                🔔
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#071F33]">
                  Notification Settings
                </h3>

                <p className="text-xs text-gray-500">
                  Control administration and citizen service notifications.
                </p>
              </div>

            </div>

            <div className="space-y-5">

              <ToggleSetting
                title="Email Notifications"
                description="Receive administration notifications by email."
                enabled={emailNotifications}
                onToggle={() =>
                  setEmailNotifications(
                    !emailNotifications
                  )
                }
              />

              <ToggleSetting
                title="Citizen Service Notifications"
                description="Receive notifications about citizen services."
                enabled={serviceNotifications}
                onToggle={() =>
                  setServiceNotifications(
                    !serviceNotifications
                  )
                }
              />

            </div>

          </section>

          {/* MESSAGE */}

          {message && (
            <div className="mx-5 mb-5 rounded-lg border border-[#D4A72C]/40 bg-[#FFF9E8] px-4 py-3 text-sm font-medium text-[#7A5A00] sm:mx-6 lg:mx-7">
              {message}
            </div>
          )}

          {/* ACTIONS */}

          <div className="flex flex-col gap-3 border-t border-gray-200 bg-[#F8FAFC] p-5 sm:flex-row sm:p-6 lg:p-7">

            <button
              type="submit"
              className="rounded-lg bg-[#123B5D] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0E304A]"
            >
              Save Settings
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Reset Settings
            </button>

          </div>

        </form>

      </div>

    </main>
  );
}

/* =========================
   TOGGLE SETTING
========================= */

function ToggleSetting({
  title,
  description,
  enabled,
  onToggle,
}: {
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 transition hover:border-[#D4A72C]/50 hover:shadow-sm sm:p-5">

      <div className="min-w-0">

        <h4 className="font-semibold text-gray-800">
          {title}
        </h4>

        <p className="mt-1 text-sm text-gray-500">
          {description}
        </p>

      </div>

      <button
        type="button"
        onClick={onToggle}
        aria-label={`Toggle ${title}`}
        aria-pressed={enabled}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition ${
          enabled
            ? "bg-[#123B5D]"
            : "bg-gray-300"
        }`}
      >

        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition ${
            enabled
              ? "translate-x-6"
              : "translate-x-1"
          }`}
        />

      </button>

    </div>
  );
}
