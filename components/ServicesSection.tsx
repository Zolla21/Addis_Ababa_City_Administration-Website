
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Service = {
  id: number;
  title: string;
  description: string;
  category: string;
  status: string;
};

const defaultServices: Service[] = [
  {
    id: 101,
    title: "Civil Registration",
    description:
      "Access essential civil registration services, including birth, marriage, and other official registration services.",
    category: "Citizen Services",
    status: "AVAILABLE",
  },
  {
    id: 102,
    title: "Land and Property",
    description:
      "Access information and services related to land administration, property registration, and urban land management.",
    category: "Land Services",
    status: "AVAILABLE",
  },
  {
    id: 103,
    title: "Business Services",
    description:
      "Access business registration, licensing, permits, and other services that support businesses in Addis Ababa.",
    category: "Business Services",
    status: "AVAILABLE",
  },
  {
    id: 104,
    title: "Construction Permits",
    description:
      "Find information about construction permits, approvals, requirements, and related urban development services.",
    category: "Urban Development",
    status: "AVAILABLE",
  },
  {
    id: 105,
    title: "Tax and Revenue",
    description:
      "Access tax registration, payment information, revenue services, and other related public services.",
    category: "Revenue Services",
    status: "AVAILABLE",
  },
  {
    id: 106,
    title: "Health Services",
    description:
      "Find information about public health services, health facilities, programs, and citizen support.",
    category: "Health Services",
    status: "AVAILABLE",
  },
  {
    id: 107,
    title: "Education Services",
    description:
      "Access information about education services, schools, educational programs, and related city services.",
    category: "Education Services",
    status: "AVAILABLE",
  },
  {
    id: 108,
    title: "Transport Services",
    description:
      "Access information about transportation services, mobility programs, permits, and city transport facilities.",
    category: "Transport Services",
    status: "AVAILABLE",
  },
];

export default function ServicesSection() {
  const [services, setServices] = useState<Service[]>(defaultServices);

  useEffect(() => {
    async function loadServices() {
      try {
        const response = await fetch("/api/public/services", {
          cache: "no-store",
        });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        if (
          data.success &&
          Array.isArray(data.services) &&
          data.services.length > 0
        ) {
          setServices(data.services);
        }
      } catch (error) {
        console.error("Failed to load services:", error);
      }
    }

    loadServices();
  }, []);

  return (
    <section className="bg-[#F4F7F9] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 flex items-center justify-center gap-3">
            <div className="h-px w-10 bg-[#D4A72C]" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4A72C]">
              Citizen Services
            </p>
            <div className="h-px w-10 bg-[#D4A72C]" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#123B5D] md:text-4xl">
            Services for Our Citizens
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-gray-600">
            Access essential services provided by the Addis Ababa City
            Administration through convenient and citizen-focused service
            channels.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.id}
              href="/services"
              className="group relative flex min-h-[270px] flex-col overflow-hidden rounded-lg border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute left-0 top-0 h-1 w-full bg-[#D4A72C] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-[#123B5D] text-xl text-white shadow-sm transition-all duration-300 group-hover:bg-[#D4A72C]">
                🏛️
              </div>

              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#D4A72C]">
                {service.category}
              </p>

              <h3 className="mb-3 text-lg font-bold leading-snug text-[#123B5D]">
                {service.title}
              </h3>

              <p className="flex-1 text-sm leading-relaxed text-gray-600">
                {service.description}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      service.status.toUpperCase() === "ACTIVE" ||
                      service.status.toUpperCase() === "AVAILABLE"
                        ? "bg-green-600"
                        : "bg-gray-400"
                    }`}
                  />

                  <span className="text-xs font-medium text-gray-500">
                    {service.status}
                  </span>
                </div>

                <span className="text-sm font-bold text-[#123B5D] transition-transform duration-300 group-hover:translate-x-1">
                  View →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-md border-2 border-[#123B5D] px-6 py-3 text-sm font-bold text-[#123B5D] transition-all duration-300 hover:bg-[#123B5D] hover:text-white"
          >
            View All Services
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
