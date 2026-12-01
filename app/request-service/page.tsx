"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type Service = {
  id: number;
  title: string;
  category: string;
  status: string;
};

export default function RequestServicePage() {
  const [name, setName] = useState("");
  const [organizationName, setOrganizationName] =
    useState("");
  const [organizationType, setOrganizationType] =
    useState("Citizen");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [requestType, setRequestType] =
    useState("Service Request");

  const [service, setService] = useState("");
  const [subject, setSubject] = useState("");
  const [priority, setPriority] = useState("MEDIUM");

  const [
    preferredResponseMethod,
    setPreferredResponseMethod,
  ] = useState("Email");

  const [message, setMessage] = useState("");

  const [services, setServices] = useState<Service[]>(
    []
  );

  const [servicesLoading, setServicesLoading] =
    useState(true);

  const [loading, setLoading] = useState(false);

  const [successMessage, setSuccessMessage] =
    useState("");

  const [requestNumber, setRequestNumber] =
    useState("");

  const [submittedAt, setSubmittedAt] =
    useState("");

  const [errorMessage, setErrorMessage] =
    useState("");

  /*
   * Load active citizen services
   */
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
          throw new Error(
            "Unable to load services."
          );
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

  /*
   * Submit service request
   */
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
            "Content-Type":
              "application/json",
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

      if (
        !response.ok ||
        !data.success
      ) {
        setErrorMessage(
          data.message ||
            "Unable to submit your request. Please try again."
        );

        return;
      }

      const currentDateTime =
        new Date().toLocaleString(
          "en-US",
          {
            dateStyle: "long",
            timeStyle: "short",
          }
        );

      setSuccessMessage(
        "Your service request has been submitted successfully."
      );

      setRequestNumber(
        data.requestNumber || ""
      );

      setSubmittedAt(
        currentDateTime
      );

      setName("");
      setOrganizationName("");
      setOrganizationType("Citizen");
      setEmail("");
      setPhone("");
      setRequestType("Service Request");
      setService("");
      setSubject("");
      setPriority("MEDIUM");
      setPreferredResponseMethod(
        "Email"
      );
      setMessage("");
    } catch (error) {
      console.error(
        "SERVICE REQUEST ERROR:",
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
    requestType ===
    "Official Communication";

  const isMeetingRequest =
    requestType === "Meeting Request";

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Hero */}

      <section className="relative h-[500px] w-full overflow-hidden">
        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa City"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/70 to-[#123B5D]/25"></div>

        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-6">
            <div className="max-w-3xl text-white">

              <div className="mb-5 flex items-center gap-3">

                <div className="h-[2px] w-12 bg-[#D4A72C]"></div>

                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Addis Ababa City Administration
                </p>

              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Submit a Service Request
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Submit a service request, information
                request, complaint, feedback, official
                communication, meeting request, or
                partnership request to the Addis Ababa
                City Administration.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <a
                  href="#request-form"
                  className="rounded-md bg-[#D4A72C] px-6 py-3 font-semibold text-white shadow-lg transition duration-200 hover:bg-[#B98F20]"
                >
                  Start Request
                </a>

                <Link
                  href="/contact"
                  className="rounded-md border border-white/70 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition duration-200 hover:bg-white hover:text-[#123B5D]"
                >
                  Contact Us
                </Link>

              </div>

            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#123B5D]/35 to-transparent"></div>
      </section>

      {/* Introduction */}

      <section className="border-b border-gray-100 bg-[#F4F7F9] py-14">
        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-4xl text-center">

            <div className="mb-4 flex items-center justify-center gap-3">

              <div className="h-[2px] w-10 bg-[#D4A72C]"></div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                Citizen Service Portal
              </p>

              <div className="h-[2px] w-10 bg-[#D4A72C]"></div>

            </div>

            <h2 className="mb-5 text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              How Can We Help You?
            </h2>

            <p className="text-base leading-relaxed text-gray-600 md:text-lg">
              Use this portal to submit your request
              directly to the Addis Ababa City
              Administration. Your request will be
              recorded and made available to authorized
              administration officers for review and
              processing.
            </p>

          </div>

        </div>
      </section>

      {/* Request Process */}

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-6">

          <div className="mb-10 text-center">

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Simple Process
            </p>

            <h2 className="text-3xl font-extrabold text-[#123B5D]">
              Submit and Track Your Request
            </h2>

          </div>

          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-gray-200 bg-white p-7 text-center shadow-sm">

              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#123B5D] text-xl font-bold text-white">
                1
              </div>

              <h3 className="text-lg font-bold text-[#123B5D]">
                Submit
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Complete the request form with accurate
                information and submit your request.
              </p>

            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-7 text-center shadow-sm">

              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#D4A72C] text-xl font-bold text-white">
                2
              </div>

              <h3 className="text-lg font-bold text-[#123B5D]">
                Receive Request Number
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                After submission, you will receive a
                unique request number for future reference.
              </p>

            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-7 text-center shadow-sm">

              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#123B5D] text-xl font-bold text-white">
                3
              </div>

              <h3 className="text-lg font-bold text-[#123B5D]">
                Request Processing
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Authorized officers will review, assign,
                process, and respond to your request.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* Request Form */}

      <section
        id="request-form"
        className="bg-[#F4F7F9] py-16"
      >
        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 text-center">

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Citizen and Institutional Support
            </p>

            <h2 className="text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              Request Form
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-gray-600">
              Please provide accurate information so
              your request can be properly reviewed and
              handled by the appropriate administration
              office.
            </p>

          </div>

          <div className="grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl lg:grid-cols-5">

            {/* Information Panel */}

            <div className="relative overflow-hidden bg-[#123B5D] p-8 text-white lg:col-span-2 lg:p-10">

              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full border-[25px] border-white/5"></div>

              <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full border-[30px] border-[#D4A72C]/10"></div>

              <div className="relative z-10">

                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4A72C] text-2xl shadow-lg">
                  ✓
                </div>

                <h3 className="mb-4 text-3xl font-bold">
                  Citizen Service Portal
                </h3>

                <p className="mb-8 text-sm leading-relaxed text-white/75">
                  Submit your request through the official
                  communication channel of the Addis Ababa
                  City Administration.
                </p>

                <div className="space-y-6">

                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D4A72C]">
                      ✓
                    </div>

                    <div>
                      <h4 className="mb-1 font-semibold">
                        City Services
                      </h4>

                      <p className="text-sm leading-relaxed text-white/60">
                        Select an available city service
                        when submitting a service request.
                      </p>
                    </div>

                  </div>

                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D4A72C]">
                      ✓
                    </div>

                    <div>
                      <h4 className="mb-1 font-semibold">
                        Official Requests
                      </h4>

                      <p className="text-sm leading-relaxed text-white/60">
                        Submit official communication,
                        meeting requests, and partnership
                        requests.
                      </p>
                    </div>

                  </div>

                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D4A72C]">
                      ✓
                    </div>

                    <div>
                      <h4 className="mb-1 font-semibold">
                        Complaints and Feedback
                      </h4>

                      <p className="text-sm leading-relaxed text-white/60">
                        Share concerns, feedback, and
                        complaints related to city services.
                      </p>
                    </div>

                  </div>

                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D4A72C]">
                      ✓
                    </div>

                    <div>
                      <h4 className="mb-1 font-semibold">
                        Request Number
                      </h4>

                      <p className="text-sm leading-relaxed text-white/60">
                        Keep your request number so that
                        you can track your request later.
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* Form */}

            <div className="p-8 lg:col-span-3 lg:p-10">

              <div className="mb-7">

                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                  Official Request
                </p>

                <h3 className="text-2xl font-bold text-[#123B5D]">
                  Request Information
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  Fields marked with an asterisk are
                  required.
                </p>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                {/* Requester Information */}

                <div>

                  <h4 className="mb-4 border-b border-gray-200 pb-2 text-sm font-bold uppercase tracking-wide text-[#123B5D]">
                    Requester Information
                  </h4>

                  <div className="grid gap-5 md:grid-cols-2">

                    {/* Full Name */}

                    <div>

                      <label
                        htmlFor="request-name"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Full Name
                        <span className="ml-1 text-red-500">
                          *
                        </span>
                      </label>

                      <input
                        id="request-name"
                        type="text"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) =>
                          setName(
                            e.target.value
                          )
                        }
                        maxLength={100}
                        required
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                      />

                    </div>

                    {/* Organization Type */}

                    <div>

                      <label
                        htmlFor="request-organization-type"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Organization Type
                        <span className="ml-1 text-red-500">
                          *
                        </span>
                      </label>

                      <select
                        id="request-organization-type"
                        value={
                          organizationType
                        }
                        onChange={(e) =>
                          setOrganizationType(
                            e.target.value
                          )
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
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
                      <div className="md:col-span-2">

                        <label
                          htmlFor="request-organization-name"
                          className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                          Organization Name
                          <span className="ml-1 text-red-500">
                            *
                          </span>
                        </label>

                        <input
                          id="request-organization-name"
                          type="text"
                          placeholder="Enter organization or institution name"
                          value={
                            organizationName
                          }
                          onChange={(e) =>
                            setOrganizationName(
                              e.target.value
                            )
                          }
                          maxLength={200}
                          required={
                            isInstitutional
                          }
                          className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                        />

                      </div>
                    )}

                    {/* Email */}

                    <div>

                      <label
                        htmlFor="request-email"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Email Address
                        <span className="ml-1 text-red-500">
                          *
                        </span>
                      </label>

                      <input
                        id="request-email"
                        type="email"
                        placeholder="Your email address"
                        value={email}
                        onChange={(e) =>
                          setEmail(
                            e.target.value
                          )
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                      />

                    </div>

                    {/* Phone */}

                    <div>

                      <label
                        htmlFor="request-phone"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Phone Number
                      </label>

                      <input
                        id="request-phone"
                        type="tel"
                        placeholder="+251 ..."
                        value={phone}
                        onChange={(e) =>
                          setPhone(
                            e.target.value
                          )
                        }
                        maxLength={30}
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                      />

                    </div>

                  </div>

                </div>

                {/* Request Information */}

                <div>

                  <h4 className="mb-4 border-b border-gray-200 pb-2 text-sm font-bold uppercase tracking-wide text-[#123B5D]">
                    Request Information
                  </h4>

                  <div className="grid gap-5 md:grid-cols-2">

                    {/* Request Type */}

                    <div>

                      <label
                        htmlFor="request-type"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Request Type
                        <span className="ml-1 text-red-500">
                          *
                        </span>
                      </label>

                      <select
                        id="request-type"
                        value={requestType}
                        onChange={(e) =>
                          setRequestType(
                            e.target.value
                          )
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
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

                    {/* Priority */}

                    <div>

                      <label
                        htmlFor="request-priority"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Priority
                        <span className="ml-1 text-red-500">
                          *
                        </span>
                      </label>

                      <select
                        id="request-priority"
                        value={priority}
                        onChange={(e) =>
                          setPriority(
                            e.target.value
                          )
                        }
                        required
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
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

                    {/* Service */}

                    {isServiceRequest && (
                      <div className="md:col-span-2">

                        <label
                          htmlFor="request-service"
                          className="mb-2 block text-sm font-semibold text-gray-700"
                        >
                          City Service
                          <span className="ml-1 text-red-500">
                            *
                          </span>
                        </label>

                        <select
                          id="request-service"
                          value={service}
                          onChange={(e) =>
                            setService(
                              e.target.value
                            )
                          }
                          required={
                            isServiceRequest
                          }
                          className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                        >

                          <option value="">
                            {servicesLoading
                              ? "Loading services..."
                              : "Select a city service"}
                          </option>

                          {services.map(
                            (item) => (
                              <option
                                key={item.id}
                                value={
                                  item.title
                                }
                              >
                                {item.title}
                              </option>
                            )
                          )}

                          <option value="Other">
                            Other Service
                          </option>

                        </select>

                        {!servicesLoading &&
                          services.length ===
                            0 && (
                            <p className="mt-2 text-xs text-gray-500">
                              No active services are
                              currently available.
                              You may select Other
                              Service.
                            </p>
                          )}

                      </div>
                    )}

                    {/* Official Communication */}

                    {isOfficialCommunication && (
                      <div className="md:col-span-2 rounded-lg border border-blue-100 bg-blue-50 p-4">

                        <p className="text-sm leading-relaxed text-blue-800">
                          For official communication,
                          please provide your
                          organization name and describe
                          the purpose and required
                          administrative action in the
                          request details.
                        </p>

                      </div>
                    )}

                    {/* Meeting Request */}

                    {isMeetingRequest && (
                      <div className="md:col-span-2 rounded-lg border border-amber-100 bg-amber-50 p-4">

                        <p className="text-sm leading-relaxed text-amber-800">
                          For meeting requests, please
                          provide the purpose of the
                          meeting, proposed participants,
                          and relevant information in the
                          request details.
                        </p>

                      </div>
                    )}

                    {/* Complaint */}

                    {isComplaint && (
                      <div className="md:col-span-2 rounded-lg border border-red-100 bg-red-50 p-4">

                        <p className="text-sm leading-relaxed text-red-800">
                          For complaints, please provide
                          clear details about the issue,
                          relevant service or department,
                          date of the incident where
                          applicable, and information that
                          may help the administration review
                          the matter.
                        </p>

                      </div>
                    )}

                    {/* Subject */}

                    <div className="md:col-span-2">

                      <label
                        htmlFor="request-subject"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Subject
                        <span className="ml-1 text-red-500">
                          *
                        </span>
                      </label>

                      <input
                        id="request-subject"
                        type="text"
                        placeholder="Enter the subject of your request"
                        value={subject}
                        onChange={(e) =>
                          setSubject(
                            e.target.value
                          )
                        }
                        maxLength={200}
                        required
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                      />

                    </div>

                    {/* Preferred Response */}

                    <div className="md:col-span-2">

                      <label
                        htmlFor="preferred-response"
                        className="mb-2 block text-sm font-semibold text-gray-700"
                      >
                        Preferred Response Method
                      </label>

                      <select
                        id="preferred-response"
                        value={
                          preferredResponseMethod
                        }
                        onChange={(e) =>
                          setPreferredResponseMethod(
                            e.target.value
                          )
                        }
                        className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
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

                  </div>

                </div>

                {/* Request Details */}

                <div>

                  <h4 className="mb-4 border-b border-gray-200 pb-2 text-sm font-bold uppercase tracking-wide text-[#123B5D]">
                    Request Details
                  </h4>

                  <label
                    htmlFor="request-message"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Request Details
                    <span className="ml-1 text-red-500">
                      *
                    </span>
                  </label>

                  <textarea
                    id="request-message"
                    rows={7}
                    placeholder="Describe your request, inquiry, complaint, feedback, communication, meeting request, or partnership proposal in detail..."
                    value={message}
                    onChange={(e) =>
                      setMessage(
                        e.target.value
                      )
                    }
                    maxLength={5000}
                    required
                    className="w-full resize-none rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                  />

                  <p className="mt-1 text-right text-xs text-gray-400">
                    {message.length}/5000
                  </p>

                </div>

                {/* Success */}

                {successMessage && (
                  <div
                    role="status"
                    className="rounded-lg border border-green-200 bg-green-50 px-5 py-5 text-sm font-medium text-green-700"
                  >

                    <div className="flex gap-3">

                      <span className="text-lg">
                        ✓
                      </span>

                      <div>

                        <p className="font-bold">
                          {successMessage}
                        </p>

                        {requestNumber && (
                          <p className="mt-2">
                            Request Number:{" "}
                            <span className="font-bold">
                              {requestNumber}
                            </span>
                          </p>
                        )}

                        {submittedAt && (
                          <p className="mt-1 text-xs text-green-600">
                            Submitted on:{" "}
                            {submittedAt}
                          </p>
                        )}

                        <p className="mt-2 text-xs text-green-600">
                          Please keep your request
                          number for future reference.
                        </p>

                        {requestNumber && (
                          <Link
                            href={`/track-request?request=${encodeURIComponent(
                              requestNumber
                            )}`}
                            className="mt-4 inline-block rounded-lg bg-[#123B5D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#D4A72C]"
                          >
                            Track Your Request
                          </Link>
                        )}

                      </div>

                    </div>

                  </div>
                )}

                {/* Error */}

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-5 py-4 text-sm font-medium text-red-700"
                  >

                    <div className="flex gap-3">

                      <span className="text-lg">
                        !
                      </span>

                      <span>
                        {errorMessage}
                      </span>

                    </div>

                  </div>
                )}

                {/* Submit */}

                <div className="flex flex-col gap-4 border-t border-gray-100 pt-5 sm:flex-row sm:items-center sm:justify-between">

                  <p className="text-xs leading-relaxed text-gray-500">
                    Fields marked with{" "}
                    <span className="font-bold text-red-500">
                      *
                    </span>{" "}
                    are required.
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-[#123B5D] px-8 py-3.5 font-semibold text-white shadow-md transition duration-200 hover:bg-[#D4A72C] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading
                      ? "Submitting..."
                      : "Submit Request"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>
      </section>

      {/* Important Information */}

      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6">

          <div className="rounded-2xl border border-[#D4A72C]/30 bg-[#FFFDF5] p-8">

            <div className="flex flex-col gap-5 md:flex-row md:items-start">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4A72C] text-xl text-white">
                !
              </div>

              <div>

                <h3 className="text-xl font-bold text-[#123B5D]">
                  Keep Your Request Number
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  After successfully submitting your request,
                  the system will generate a unique request
                  number. Please keep this number because it
                  will be used to identify and track your
                  request.
                </p>

                <div className="mt-4">

                  <Link
                    href="/track-request"
                    className="inline-flex rounded-lg border border-[#123B5D] px-5 py-2.5 text-sm font-semibold text-[#123B5D] transition hover:bg-[#123B5D] hover:text-white"
                  >
                    Track an Existing Request
                  </Link>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}