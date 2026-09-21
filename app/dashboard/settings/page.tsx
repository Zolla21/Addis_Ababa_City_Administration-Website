
"use client";

import { useState } from "react";
import Link from "next/link";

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

  const [websiteStatus, setWebsiteStatus] = useState("Active");

  const [maintenanceMode, setMaintenanceMode] = useState(false);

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

    setMessage("System settings saved successfully.");
  };

  const handleReset = () => {
    setWebsiteTitle("Addis Ababa City Administration");
    setContactEmail("info@addisababa.gov.et");
    setContactPhone("+251 11 111 1111");
    setAddress("Addis Ababa, Ethiopia");
    setWebsiteStatus("Active");
    setMaintenanceMode(false);
    setEmailNotifications(true);
    setServiceNotifications(true);
    setMessage("Settings have been reset.");
  };

  return (
    <main className="min-h-screen bg-gray-100">

      {/* Header */}

      <header className="bg-blue-950 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <div>
            <h1 className="text-2xl font-bold">
              Addis Ababa City Administration
            </h1>

            <p className="text-blue-200 text-sm mt-1">
              System Settings
            </p>
          </div>

          <Link
            href="/dashboard"
            className="bg-white text-blue-950 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Back to Dashboard
          </Link>

        </div>
      </header>

      {/* Main Content */}

      <section className="max-w-5xl mx-auto px-6 py-10">

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">
            System Settings
          </h2>

          <p className="text-gray-500 mt-2">
            Configure the Addis Ababa City Administration portal.
          </p>
        </div>

        {/* Settings Form */}

        <form
          onSubmit={handleSave}
          className="bg-white rounded-xl shadow p-6 md:p-8"
        >

          {/* General Information */}

          <div>

            <h3 className="text-xl font-bold text-blue-950 mb-6">
              General Information
            </h3>

            <div className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Website Title
                </label>

                <input
                  type="text"
                  value={websiteTitle}
                  onChange={(e) =>
                    setWebsiteTitle(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Contact Email
                </label>

                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) =>
                    setContactEmail(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Contact Phone
                </label>

                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) =>
                    setContactPhone(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Office Address
                </label>

                <input
                  type="text"
                  value={address}
                  onChange={(e) =>
                    setAddress(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

            </div>

          </div>

          {/* Website Configuration */}

          <div className="border-t border-gray-200 mt-8 pt-8">

            <h3 className="text-xl font-bold text-blue-950 mb-6">
              Website Configuration
            </h3>

            <div className="space-y-5">

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Website Status
                </label>

                <select
                  value={websiteStatus}
                  onChange={(e) =>
                    setWebsiteStatus(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
                >
                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>
                </select>
              </div>

              <div className="flex items-center justify-between border border-gray-200 rounded-lg p-4">

                <div>
                  <h4 className="font-semibold text-gray-800">
                    Maintenance Mode
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    Temporarily disable public website access.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setMaintenanceMode(!maintenanceMode)
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                    maintenanceMode
                      ? "bg-blue-950"
                      : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      maintenanceMode
                        ? "translate-x-6"
                        : "translate-x-1"
                    }`}
                  />
                </button>

              </div>

            </div>

          </div>

          {/* Notification Settings */}

          <div className="border-t border-gray-200 mt-8 pt-8">

            <h3 className="text-xl font-bold text-blue-950 mb-6">
              Notification Settings
            </h3>

            <div className="space-y-5">

              <div className="flex items-center justify-between border border-gray-200 rounded-lg p-4">

                <div>
                  <h4 className="font-semibold text-gray-800">
                    Email Notifications
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    Receive administration notifications by email.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setEmailNotifications(!emailNotifications)
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                    emailNotifications
                      ? "bg-blue-950"
                      : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      emailNotifications
                        ? "translate-x-6"
                        : "translate-x-1"
                    }`}
                  />
                </button>

              </div>

              <div className="flex items-center justify-between border border-gray-200 rounded-lg p-4">

                <div>
                  <h4 className="font-semibold text-gray-800">
                    Citizen Service Notifications
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    Receive notifications about citizen services.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setServiceNotifications(
                      !serviceNotifications
                    )
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                    serviceNotifications
                      ? "bg-blue-950"
                      : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      serviceNotifications
                        ? "translate-x-6"
                        : "translate-x-1"
                    }`}
                  />
                </button>

              </div>

            </div>

          </div>

          {/* Message */}

          {message && (
            <div className="mt-8 bg-blue-50 border border-blue-200 text-blue-800 rounded-lg px-4 py-3">
              {message}
            </div>
          )}

          {/* Buttons */}

          <div className="border-t border-gray-200 mt-8 pt-6 flex flex-col sm:flex-row gap-3">

            <button
              type="submit"
              className="bg-blue-950 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900 transition"
            >
              Save Settings
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Reset Settings
            </button>

          </div>

        </form>

      </section>

      {/* Footer */}

      <footer className="bg-blue-950 text-white mt-10">

        <div className="max-w-7xl mx-auto px-6 py-6 text-center">

          <p className="text-sm text-blue-200">
            © 2026 Addis Ababa City Administration
          </p>

        </div>

      </footer>

    </main>
  );
}

