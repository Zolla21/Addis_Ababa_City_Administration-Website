
"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

type Service = {
  id: number;
  title: string;
  category: string;
  status: string;
};

export default function ContactRequestForm() {
  const [name, setName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [organizationType, setOrganizationType] =
    useState("Citizen");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [requestType, setRequestType] =
    useState("Information Request");

  const [service, setService] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("MEDIUM");

  const [preferredResponseMethod, setPreferredResponseMethod] =
    useState("Email");

  const [message, setMessage] = useState("");

  const [services, setServices] = useState<Service[]>([]);
  const [servicesLoading, setServicesLoading] =
    useState(true);

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [requestNumber, setRequestNumber] = useState("");
  const [submittedAt, setSubmittedAt] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadServices = async () => {
      try {
        const response = await fetch(
          "/api/public/services",
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load services.");
        }

        const data = await response.json();

        if (
          data.success &&
          Array.isArray(data.services)
        ) {
          setServices(
            data.services.filter(
              (item: Service) =>
                item.status === "ACTIVE"
            )
          );
        }
      } catch (error) {
        console.error(
          "LOAD SERVICES ERROR:",
          error
        );
      } finally {
        setServicesLoading(false);
      }
    };

    loadServices();
  }, []);

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setSuccessMessage("");
    setRequestNumber("");
    setSubmittedAt("");
    setErrorMessage("");

    try {
      const response = await fetch(
        "/api/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            organizationName,
            organizationType,
            email,
            phone,
            requestType,
            service,
            subject,
            priority,
            preferredResponseMethod,
            message,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(
          data.message ||
            "Unable to submit your request. Please try again."
        );

        return;
      }

      const currentDateTime =
        new Date().toLocaleString("en-US", {
          dateStyle: "long",
          timeStyle: "short",
        });

      setSuccessMessage(
        "Your request has been submitted successfully."
      );

      setRequestNumber(
        data.requestNumber || ""
      );

      setSubmittedAt(currentDateTime);

      setName("");
      setOrganizationName("");
      setOrganizationType("Citizen");
      setEmail("");
      setPhone("");
      setRequestType("Information Request");
      setService("");
      setSubject("");
      setPriority("MEDIUM");
      setPreferredResponseMethod("Email");
      setMessage("");
    } catch (error) {
      console.error(
        "CONTACT FORM ERROR:",
        error
      );

      setErrorMessage(
        "Unable to connect to the server. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  const isInstitutional =
    organizationType !== "Citizen";

  const isServiceRequest =
    requestType === "Service Request";

  const isComplaint =
    requestType === "Complaint";

  const isOfficialCommunication =
    requestType === "Official Communication";

  const isMeetingRequest =
    requestType === "Meeting Request";

  return (
    <section
      id="request-form"
      className="relative overflow-hidden bg-[#F4F7F9] py-16 md:py-20"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-[#123B5D]/5 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#D4A72C]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">

        {/* Page Introduction */}
        <div className="mx-auto mb-12 max-w-4xl text-center">

          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-[2px] w-10 bg-[#D4A72C]" />

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4A72C]">
              Citizen Communication Center
            </p>

            <div className="h-[2px] w-10 bg-[#D4A72C]" />
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-[#071F33] sm:text-4xl md:text-5xl">
            Submit a Service Request
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
            Submit your service request, inquiry, complaint,
            feedback, official communication, meeting request,
            partnership request, or other communication to the
            Addis Ababa City Administration.
          </p>

          <div className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-gray-500">
            <span className="rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
              Secure Submission
            </span>

            <span className="rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
              Request Reference Number
            </span>

            <span className="rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
              Official Communication
            </span>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <div
            id="request-result"
            className="mb-8 overflow-hidden rounded-2xl border border-green-200 bg-white shadow-md"
          >
            <div className="h-1.5 bg-green-600" />

            <div className="p-6 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-700">
                  ✓
                </div>

                <div className="flex-1">

                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-green-600">
                    Submission Successful
                  </p>

                  <h3 className="mt-1 text-xl font-bold text-[#071F33]">
                    {successMessage}
                  </h3>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">

                    <div className="rounded-xl bg-green-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
                        Request Number
                      </p>

                      <p className="mt-1 text-lg font-bold text-[#071F33]">
                        {requestNumber}
                      </p>
                    </div>

                    <div className="rounded-xl bg-green-50 p-4">
                      <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
                        Submitted On
                      </p>

                      <p className="mt-1 font-semibold text-[#071F33]">
                        {submittedAt}
                      </p>
                    </div>

                  </div>

                  <p className="mt-5 text-sm text-gray-600">
                    Please keep your request number for
                    future reference and communication with
                    the administration.
                  </p>

                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center rounded-lg bg-[#071F33] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#123B5D]"
                  >
                    Back to Contact
                  </Link>

                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {errorMessage && (
          <div className="mb-8 overflow-hidden rounded-2xl border border-red-200 bg-white shadow-sm">
            <div className="h-1.5 bg-red-600" />

            <div className="flex items-start gap-4 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 font-bold text-red-700">
                !
              </div>

              <div>
                <p className="text-sm font-bold text-red-800">
                  Submission Error
                </p>

                <p className="mt-1 text-sm text-red-700">
                  {errorMessage}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Main Layout */}
        <div className="grid gap-8 lg:grid-cols-[0.72fr_1.8fr]">

          {/* Information Panel */}
          <aside className="overflow-hidden rounded-2xl bg-[#071F33] shadow-xl">

            <div className="h-1.5 bg-[#D4A72C]" />

            <div className="p-7 sm:p-8">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-xl text-[#D4A72C]">
                ✓
              </div>

              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-[#D4A72C]">
                Request Process
              </p>

              <h2 className="mt-2 text-2xl font-bold text-white">
                How it works
              </h2>

              <p className="mt-4 text-sm leading-6 text-white/70">
                Your request will be reviewed and directed
                to the appropriate responsible office.
              </p>

              <div className="mt-8 space-y-7">

                {/* Step 1 */}
                <div className="flex gap-4">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4A72C] text-sm font-bold text-white">
                    01
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      Submit
                    </h3>

                    <p className="mt-1 text-sm leading-5 text-white/60">
                      Complete the form with accurate
                      information and submit your request.
                    </p>
                  </div>

                </div>

                {/* Step 2 */}
                <div className="flex gap-4">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-sm font-bold text-[#D4A72C]">
                    02
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      Review and Assignment
                    </h3>

                    <p className="mt-1 text-sm leading-5 text-white/60">
                      The administration reviews the request
                      and assigns it to the responsible office.
                    </p>
                  </div>

                </div>

                {/* Step 3 */}
                <div className="flex gap-4">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-sm font-bold text-[#D4A72C]">
                    03
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      Response
                    </h3>

                    <p className="mt-1 text-sm leading-5 text-white/60">
                      You receive a response using your
                      preferred communication method.
                    </p>
                  </div>

                </div>

              </div>

              <div className="mt-9 rounded-xl border border-white/10 bg-white/5 p-5">

                <p className="text-sm font-semibold text-white">
                  Need general assistance?
                </p>

                <p className="mt-2 text-xs leading-5 text-white/60">
                  For general contact information, office
                  details, and communication channels, visit
                  the Contact Us page.
                </p>

                <Link
                  href="/contact"
                  className="mt-4 inline-flex text-sm font-semibold text-[#D4A72C] transition hover:text-white"
                >
                  Visit Contact Us →
                </Link>

              </div>

            </div>
          </aside>

          {/* Form Card */}
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">

            {/* Form Header */}
            <div className="border-b border-gray-200 bg-white px-6 py-6 sm:px-8">

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4A72C]">
                    Official Request Form
                  </p>

                  <h2 className="mt-1 text-2xl font-bold text-[#071F33]">
                    Request Information
                  </h2>
                </div>

                <div className="rounded-lg bg-[#F4F7F9] px-4 py-2 text-xs font-medium text-gray-600">
                  <span className="text-[#D4A72C]">*</span>{" "}
                  Required fields
                </div>

              </div>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-0"
            >

              {/* Section 1 */}
              <div className="px-6 py-8 sm:px-8">

                <div className="mb-6 flex items-center gap-4">

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071F33] text-sm font-bold text-white">
                    1
                  </div>

                  <div>
                    <h3 className="font-bold text-[#071F33]">
                      Requester Information
                    </h3>

                    <p className="text-xs text-gray-500">
                      Tell us who is submitting this request.
                    </p>
                  </div>

                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* Full Name */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Full Name <span className="text-[#D4A72C]">*</span>
                    </label>

                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) =>
                        setName(e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Organization Type */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Organization Type <span className="text-[#D4A72C]">*</span>
                    </label>

                    <select
                      value={organizationType}
                      onChange={(e) =>
                        setOrganizationType(
                          e.target.value
                        )
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                    >
                      <option value="Citizen">
                        Citizen
                      </option>

                      <option value="Government Office">
                        Government Office
                      </option>

                      <option value="NGO">
                        NGO
                      </option>

                      <option value="Private Organization">
                        Private Organization
                      </option>

                      <option value="Academic Institution">
                        Academic Institution
                      </option>

                      <option value="Business">
                        Business
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>

                  {/* Organization Name */}
                  {isInstitutional && (
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Organization Name <span className="text-[#D4A72C]">*</span>
                      </label>

                      <input
                        type="text"
                        required
                        value={organizationName}
                        onChange={(e) =>
                          setOrganizationName(
                            e.target.value
                          )
                        }
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                        placeholder="Enter organization name"
                      />
                    </div>
                  )}

                  {/* Email */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Email Address <span className="text-[#D4A72C]">*</span>
                    </label>

                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                      placeholder="name@example.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Phone Number
                    </label>

                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) =>
                        setPhone(e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                      placeholder="+251 ..."
                    />
                  </div>

                </div>
              </div>

              {/* Section 2 */}
              <div className="border-t border-gray-200 bg-[#FCFDFE] px-6 py-8 sm:px-8">

                <div className="mb-6 flex items-center gap-4">

                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#071F33] text-sm font-bold text-white">
                    2
                  </div>

                  <div>
                    <h3 className="font-bold text-[#071F33]">
                      Request Details
                    </h3>

                    <p className="text-xs text-gray-500">
                      Provide information about your request.
                    </p>
                  </div>

                </div>

                <div className="grid gap-5 md:grid-cols-2">

                  {/* Request Type */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Request Type <span className="text-[#D4A72C]">*</span>
                    </label>

                    <select
                      value={requestType}
                      onChange={(e) =>
                        setRequestType(
                          e.target.value
                        )
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                    >
                      <option value="Service Request">
                        Service Request
                      </option>

                      <option value="Information Request">
                        Information Request
                      </option>

                      <option value="Official Communication">
                        Official Communication
                      </option>

                      <option value="Meeting Request">
                        Meeting Request
                      </option>

                      <option value="Complaint">
                        Complaint
                      </option>

                      <option value="Feedback">
                        Feedback
                      </option>

                      <option value="Partnership Request">
                        Partnership Request
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>
                  </div>

                  {/* City Service */}
                  {isServiceRequest && (
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        City Service <span className="text-[#D4A72C]">*</span>
                      </label>

                      <select
                        required
                        value={service}
                        onChange={(e) =>
                          setService(e.target.value)
                        }
                        disabled={servicesLoading}
                        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10 disabled:cursor-not-allowed disabled:bg-gray-100"
                      >
                        <option value="">
                          {servicesLoading
                            ? "Loading services..."
                            : "Select a service"}
                        </option>

                        {services.map(
                          (item) => (
                            <option
                              key={item.id}
                              value={item.title}
                            >
                              {item.title}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  )}

                  {/* Subject */}
                  <div
                    className={
                      isServiceRequest
                        ? ""
                        : "md:col-span-2"
                    }
                  >
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Subject <span className="text-[#D4A72C]">*</span>
                    </label>

                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) =>
                        setSubject(e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                      placeholder="Briefly describe your request"
                    />
                  </div>

                  {/* Priority */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Priority <span className="text-[#D4A72C]">*</span>
                    </label>

                    <select
                      value={priority}
                      onChange={(e) =>
                        setPriority(e.target.value)
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                    >
                      <option value="LOW">
                        Low
                      </option>

                      <option value="MEDIUM">
                        Medium
                      </option>

                      <option value="HIGH">
                        High
                      </option>

                      <option value="URGENT">
                        Urgent
                      </option>
                    </select>
                  </div>

                  {/* Response Method */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Preferred Response Method
                    </label>

                    <select
                      value={
                        preferredResponseMethod
                      }
                      onChange={(e) =>
                        setPreferredResponseMethod(
                          e.target.value
                        )
                      }
                      className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm text-gray-900 outline-none transition hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                    >
                      <option value="Email">
                        Email
                      </option>

                      <option value="Phone">
                        Phone
                      </option>

                      <option value="Official Letter">
                        Official Letter
                      </option>

                      <option value="Meeting">
                        Meeting
                      </option>
                    </select>
                  </div>

                  {/* Request Details */}
                  <div className="md:col-span-2">

                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Request Details{" "}
                      <span className="text-[#D4A72C]">*</span>
                    </label>

                    <textarea
                      required
                      rows={7}
                      value={message}
                      onChange={(e) =>
                        setMessage(e.target.value)
                      }
                      className="w-full resize-y rounded-xl border border-gray-300 bg-white px-4 py-3.5 text-sm leading-6 text-gray-900 outline-none transition placeholder:text-gray-400 hover:border-gray-400 focus:border-[#D4A72C] focus:ring-4 focus:ring-[#D4A72C]/10"
                      placeholder="Provide the details of your request. Include relevant information such as location, service, reference numbers, dates, or other details that may help us respond."
                    />

                    <p className="mt-2 text-xs text-gray-500">
                      Provide enough information to help the
                      responsible office understand and process
                      your request.
                    </p>

                  </div>

                </div>
              </div>

              {/* Guidance */}
              {(isComplaint ||
                isOfficialCommunication ||
                isMeetingRequest) && (
                <div className="border-t border-gray-200 px-6 py-6 sm:px-8">

                  {isComplaint && (
                    <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-800">
                      <p className="font-bold">
                        Complaint Guidance
                      </p>

                      <p className="mt-1">
                        Please provide clear details about
                        the issue, location, relevant office
                        or service, and any information that
                        can help the administration review
                        the matter.
                      </p>
                    </div>
                  )}

                  {isOfficialCommunication && (
                    <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 text-sm leading-6 text-blue-800">
                      <p className="font-bold">
                        Official Communication
                      </p>

                      <p className="mt-1">
                        Please provide the organization,
                        purpose, subject, and relevant
                        communication details.
                      </p>
                    </div>
                  )}

                  {isMeetingRequest && (
                    <div className="rounded-xl border border-purple-200 bg-purple-50 p-5 text-sm leading-6 text-purple-800">
                      <p className="font-bold">
                        Meeting Request
                      </p>

                      <p className="mt-1">
                        Please describe the purpose of the
                        meeting and provide any relevant
                        scheduling information in the
                        request details.
                      </p>
                    </div>
                  )}

                </div>
              )}

              {/* Submit Area */}
              <div className="border-t border-gray-200 bg-[#F8FAFB] px-6 py-6 sm:px-8">

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                  <div className="max-w-xl">

                    <p className="text-sm font-semibold text-[#071F33]">
                      Ready to submit your request?
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Please review the information you have
                      entered before submitting.
                    </p>

                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex min-w-[190px] items-center justify-center rounded-xl bg-[#071F33] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-[#123B5D] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Request
                        <span className="ml-2 text-[#D4A72C]">
                          →
                        </span>
                      </>
                    )}
                  </button>

                </div>

              </div>

            </form>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="mx-auto mt-8 max-w-4xl text-center">

          <p className="text-xs leading-5 text-gray-500">
            By submitting this form, you provide the
            Addis Ababa City Administration with the
            information required to process your request.
            Please ensure that the information provided is
            accurate and complete.
          </p>

        </div>

      </div>
    </section>
  );
}

