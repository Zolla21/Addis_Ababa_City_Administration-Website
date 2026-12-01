import { NextResponse } from "next/server";

import { prisma } from "@/src/lib/prisma";

const ORGANIZATION_TYPES = [
  "Government Office",
  "NGO",
  "Private Organization",
  "Academic Institution",
  "Citizen",
  "Business",
  "Other",
];

const REQUEST_TYPE_MAP: Record<string, string> = {
  "Service Request": "SERVICE_REQUEST",
  "Information Request": "INFORMATION_REQUEST",
  "Official Communication": "OFFICIAL_COMMUNICATION",
  "Meeting Request": "MEETING_REQUEST",
  Complaint: "COMPLAINT",
  Feedback: "FEEDBACK",
  "Partnership Request": "PARTNERSHIP_REQUEST",
  "General Inquiry": "GENERAL_INQUIRY",
  Other: "OTHER",
};

const PRIORITIES = [
  "LOW",
  "MEDIUM",
  "HIGH",
  "URGENT",
];

const RESPONSE_METHODS = [
  "Email",
  "Phone",
  "Official Letter",
  "Meeting",
];

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name =
      typeof body.name === "string"
        ? body.name.trim()
        : "";

    const organizationName =
      typeof body.organizationName === "string"
        ? body.organizationName.trim() || null
        : null;

    const organizationType =
      typeof body.organizationType === "string"
        ? body.organizationType.trim() || null
        : null;

    const email =
      typeof body.email === "string"
        ? body.email.trim().toLowerCase()
        : "";

    const phone =
      typeof body.phone === "string"
        ? body.phone.trim() || null
        : null;

    const submittedRequestType =
      typeof body.requestType === "string"
        ? body.requestType.trim()
        : "";

    const service =
      typeof body.service === "string"
        ? body.service.trim() || null
        : null;

    const subject =
      typeof body.subject === "string"
        ? body.subject.trim()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    const priority =
      typeof body.priority === "string"
        ? body.priority.trim().toUpperCase()
        : "MEDIUM";

    const preferredResponseMethod =
      typeof body.preferredResponseMethod === "string"
        ? body.preferredResponseMethod.trim() || null
        : null;

    /* =========================
       Required fields
    ========================= */

    if (
      !name ||
      !email ||
      !submittedRequestType ||
      !subject ||
      !message
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Name, email, request type, subject, and message are required.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Email validation
    ========================= */

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Please provide a valid email address.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Name validation
    ========================= */

    if (name.length > 100) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Name must not exceed 100 characters.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Organization validation
    ========================= */

    if (
      organizationName &&
      organizationName.length > 200
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Organization name must not exceed 200 characters.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Phone validation
    ========================= */

    if (phone && phone.length > 30) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Phone number must not exceed 30 characters.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Organization type validation
    ========================= */

    if (
      organizationType &&
      !ORGANIZATION_TYPES.includes(
        organizationType
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid organization type.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Request type validation
    ========================= */

    const requestType =
      REQUEST_TYPE_MAP[submittedRequestType];

    if (!requestType) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid request type.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Priority validation
    ========================= */

    if (!PRIORITIES.includes(priority)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid priority.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Preferred response validation
    ========================= */

    if (
      preferredResponseMethod &&
      !RESPONSE_METHODS.includes(
        preferredResponseMethod
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Invalid preferred response method.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Subject validation
    ========================= */

    if (subject.length > 200) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Subject must not exceed 200 characters.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Message validation
    ========================= */

    if (message.length > 5000) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Message must not exceed 5000 characters.",
        },
        { status: 400 }
      );
    }

    /* =========================
       Create contact request
    ========================= */

    const contactMessage =
      await prisma.contactMessage.create({
        data: {
          name,
          organizationName,
          organizationType,
          email,
          phone,
          requestType,
          service,
          subject,
          message,
          priority,
          preferredResponseMethod,
          status: "NEW",
        },
      });

    /* =========================
       Generate request number
    ========================= */

    const requestNumber =
      `REQ-${new Date().getFullYear()}-${String(
        contactMessage.id
      ).padStart(6, "0")}`;

    return NextResponse.json(
      {
        success: true,
        message:
          "Your request has been submitted successfully.",
        requestNumber,
        contactMessage: {
          id: contactMessage.id,
          requestType:
            contactMessage.requestType,
          status:
            contactMessage.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "CONTACT API ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to submit your request. Please try again later.",
      },
      { status: 500 }
    );
  }
}