
"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [submittedAt, setSubmittedAt] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setSuccessMessage("");
    setSubmittedAt("");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setErrorMessage(
          data.message || "Unable to send your message. Please try again."
        );
        return;
      }

      const currentDateTime = new Date().toLocaleString("en-US", {
        dateStyle: "long",
        timeStyle: "short",
      });

      setSuccessMessage(
        "Your message has been sent successfully. Thank you for contacting us."
      );

      setSubmittedAt(currentDateTime);

      // Clear form after successful submission
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (error) {
      console.error("CONTACT FORM ERROR:", error);

      setErrorMessage(
        "Unable to connect to the server. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">

      <Header />

      {/* Hero */}
      <section className="relative h-[560px] w-full overflow-hidden">

        <Image
          src="/images/addis-ababa-city.jpg"
          alt="Addis Ababa City"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Professional overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071F33]/90 via-[#123B5D]/65 to-[#123B5D]/20"></div>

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
                Contact Us
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
                Connect with the Addis Ababa City Administration for
                information, assistance, feedback, suggestions, and
                inquiries related to city services.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                <a
                  href="#contact-form"
                  className="rounded-md bg-[#D4A72C] px-6 py-3 font-semibold text-white shadow-lg transition duration-200 hover:bg-[#B98F20]"
                >
                  Send a Message
                </a>

                <a
                  href="#contact-information"
                  className="rounded-md border border-white/70 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition duration-200 hover:bg-white hover:text-[#123B5D]"
                >
                  Contact Information
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom visual transition */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#123B5D]/35 to-transparent"></div>

      </section>

      {/* Introduction */}
      <section className="border-b border-gray-100 bg-[#F4F7F9] py-14">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-4 flex items-center justify-center gap-3">

              <div className="h-[2px] w-10 bg-[#D4A72C]"></div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
                Citizen Communication
              </p>

              <div className="h-[2px] w-10 bg-[#D4A72C]"></div>

            </div>

            <h2 className="mb-5 text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              We Are Here to Help
            </h2>

            <p className="text-base leading-relaxed text-gray-600 md:text-lg">
              The Addis Ababa City Administration is committed to
              maintaining effective communication with citizens and
              providing accessible information about city services,
              programs, and administration.
            </p>

          </div>

        </div>

      </section>

      {/* Contact Information */}
      <section
        id="contact-information"
        className="py-16"
      >

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 text-center">

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Get In Touch
            </p>

            <h2 className="text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              Contact Information
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#D4A72C]"></div>

          </div>

          <div className="grid gap-7 md:grid-cols-3">

            {/* Phone */}
            <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="absolute left-0 top-0 h-1 w-full bg-[#123B5D] transition-colors duration-300 group-hover:bg-[#D4A72C]"></div>

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123B5D] text-2xl text-white shadow-md transition-all duration-300 group-hover:rounded-full group-hover:bg-[#D4A72C]">
                ☎
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#123B5D]">
                Phone
              </h3>

              <p className="mb-4 text-sm text-gray-500">
                Main Contact Line
              </p>

              <p className="font-semibold text-[#123B5D]">
                +251 XXX XXX XXX
              </p>

            </div>

            {/* Email */}
            <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="absolute left-0 top-0 h-1 w-full bg-[#D4A72C]"></div>

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123B5D] text-2xl text-white shadow-md transition-all duration-300 group-hover:rounded-full group-hover:bg-[#D4A72C]">
                ✉
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#123B5D]">
                Email
              </h3>

              <p className="mb-4 text-sm text-gray-500">
                General Inquiries
              </p>

              <a
                href="mailto:info@addisababa.gov.et"
                className="break-all font-semibold text-[#123B5D] transition hover:text-[#D4A72C]"
              >
                info@addisababa.gov.et
              </a>

            </div>

            {/* Office */}
            <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="absolute left-0 top-0 h-1 w-full bg-[#123B5D] transition-colors duration-300 group-hover:bg-[#D4A72C]"></div>

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#123B5D] text-2xl text-white shadow-md transition-all duration-300 group-hover:rounded-full group-hover:bg-[#D4A72C]">
                🏢
              </div>

              <h3 className="mb-2 text-xl font-bold text-[#123B5D]">
                City Administration
              </h3>

              <p className="mb-4 text-sm text-gray-500">
                Main Administrative Office
              </p>

              <p className="font-semibold text-[#123B5D]">
                Addis Ababa, Ethiopia
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Contact Form */}
      <section
        id="contact-form"
        className="bg-[#F4F7F9] py-16"
      >

        <div className="mx-auto max-w-6xl px-6">

          <div className="mb-10 text-center">

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Citizen Support
            </p>

            <h2 className="text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              How Can We Assist You?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Send us your inquiry, feedback, suggestion, or request
              for information using the form below.
            </p>

          </div>

          <div className="grid overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl lg:grid-cols-5">

            {/* Information Panel */}
            <div className="relative overflow-hidden bg-[#123B5D] p-8 text-white lg:col-span-2 lg:p-10">

              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full border-[25px] border-white/5"></div>

              <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full border-[30px] border-[#D4A72C]/10"></div>

              <div className="relative z-10">

                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-[#D4A72C] text-2xl shadow-lg">
                  ✉
                </div>

                <h3 className="mb-4 text-3xl font-bold">
                  Send Us a Message
                </h3>

                <p className="mb-8 text-sm leading-relaxed text-white/75">
                  We value your communication. Use this form to contact
                  the Addis Ababa City Administration.
                </p>

                <div className="space-y-6">

                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D4A72C]">
                      ✓
                    </div>

                    <div>
                      <h4 className="mb-1 font-semibold">
                        Service Inquiries
                      </h4>

                      <p className="text-sm leading-relaxed text-white/60">
                        Ask about municipal services, procedures,
                        requirements, and service access.
                      </p>
                    </div>

                  </div>

                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D4A72C]">
                      ✓
                    </div>

                    <div>
                      <h4 className="mb-1 font-semibold">
                        Feedback and Suggestions
                      </h4>

                      <p className="text-sm leading-relaxed text-white/60">
                        Share your experience and suggestions for
                        improving city services.
                      </p>
                    </div>

                  </div>

                  <div className="flex gap-4">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#D4A72C]">
                      ✓
                    </div>

                    <div>
                      <h4 className="mb-1 font-semibold">
                        General Information
                      </h4>

                      <p className="text-sm leading-relaxed text-white/60">
                        Request general information about city
                        administration activities.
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
                  Contact Form
                </p>

                <h3 className="text-2xl font-bold text-[#123B5D]">
                  Write to the City Administration
                </h3>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                <div className="grid gap-5 md:grid-cols-2">

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Full Name
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      maxLength={100}
                      required
                      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Email Address
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      placeholder="Your email address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                    />
                  </div>

                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Subject
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Message subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    maxLength={200}
                    required
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Write your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={5000}
                    required
                    className="w-full resize-none rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-[#123B5D] focus:bg-white focus:ring-2 focus:ring-[#123B5D]/15"
                  ></textarea>

                  <p className="mt-1 text-right text-xs text-gray-400">
                    {message.length}/5000
                  </p>
                </div>

                {/* Success Message */}
                {successMessage && (
                  <div
                    role="status"
                    className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700"
                  >
                    <p>✓ {successMessage}</p>

                    {submittedAt && (
                      <p className="mt-1 text-xs font-medium text-green-600">
                        Submitted on: {submittedAt}
                      </p>
                    )}
                  </div>
                )}

                {/* Error Message */}
                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="pt-2">

                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-lg bg-[#123B5D] px-8 py-3.5 font-semibold text-white shadow-md transition duration-200 hover:bg-[#D4A72C] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>

                </div>

              </form>

            </div>

          </div>

        </div>

      </section>

      {/* Location */}
      <section className="py-16">

        <div className="mx-auto max-w-7xl px-6">

          <div className="mb-10 text-center">

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Our Location
            </p>

            <h2 className="text-3xl font-extrabold text-[#123B5D] md:text-4xl">
              Addis Ababa City Administration
            </h2>

            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#D4A72C]"></div>

          </div>

          <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-[#F4F7F9] shadow-lg">

            <div className="absolute inset-0 opacity-10">
              <div className="h-full w-full bg-[radial-gradient(circle_at_center,#123B5D_1px,transparent_1px)] [background-size:24px_24px]"></div>
            </div>

            <div className="relative flex min-h-[260px] items-center justify-center">

              <div className="text-center">

                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#123B5D] text-4xl text-white shadow-xl">
                  📍
                </div>

                <h3 className="mb-2 text-2xl font-bold text-[#123B5D]">
                  Addis Ababa, Ethiopia
                </h3>

                <p className="text-sm text-gray-600">
                  Official location information will be provided here.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />

    </main>
  );
}

