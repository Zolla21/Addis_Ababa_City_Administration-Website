
"use client";

import Link from "next/link";

const menuItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About Us",
    href: "/about#about-content",
    dropdown: [
      {
        label: "About Addis Ababa",
        href: "/about#about-content",
      },
      {
        label: "City Administration",
        href: "/about/administration#administration-content",
      },
      {
        label: "Vision",
        href: "/about/vision#vision-content",
      },
      {
        label: "Mission",
        href: "/about/mission#mission-content",
      },
      {
        label: "Leadership",
        href: "/about/leadership#leadership-content",
      },
    ],
  },
  {
    label: "Services",
    href: "/services#services-content",
    dropdown: [
      {
        label: "Citizen Services",
        href: "/services#services-content",
      },
      {
        label: "Online Services",
        href: "/services/online#online-services",
      },
      {
        label: "Service Centers",
        href: "/services/centers#service-centers",
      },
    ],
  },
  {
    label: "News",
    href: "/news",
    dropdown: [
      {
        label: "Latest News",
        href: "/news#latest-news",
      },
      {
        label: "Announcements",
        href: "/news/announcements#announcements",
      },
      {
        label: "Events",
        href: "/news/events#events",
      },
      {
        label: "Projects & Achievements",
        href: "/news/projects-achievements#projects",
      },
      {
        label: "Media",
        href: "/news/media#media",
      },
    ],
  },
  {
    label: "Notice",
    href: "/notice",
    dropdown: [
      {
        label: "Public Notices",
        href: "/notice",
      },
      {
        label: "Tenders",
        href: "/notice/tenders#tenders-content",
      },
      {
        label: "Vacancies",
        href: "/notice/vacancies#vacancies-content",
      },
      {
        label: "Official Announcements",
        href: "/notice/announcements",
      },
    ],
  },
  {
    label: "Contact",
    href: "/contact#contact-information",
  },
  {
    label: "Language",
    href: "#",
    dropdown: [
      {
        label: "English",
        href: "#",
      },
      {
        label: "Amharic",
        href: "#",
      },
      {
        label: "Afaan Oromoo",
        href: "#",
      },
    ],
  },
];

export default function Navigation() {
  return (
    <nav className="flex flex-wrap items-center gap-1 md:pl-25">
      {menuItems.map((item) => (
        <div key={item.label} className="group relative">

          <Link
            href={item.href}
            className={`block rounded-sm px-5 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-white/10 hover:text-[#D4A72C] ${
              item.label === "Home"
                ? "border-b-4 border-[#D4A72C] bg-white/5 font-bold"
                : ""
            }`}
          >
            {item.label}
          </Link>

          {item.dropdown && (
            <div className="invisible absolute left-0 top-full z-50 min-w-[245px] translate-y-2 overflow-hidden rounded-b-lg border border-gray-100 bg-white opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

              <div className="border-t-2 border-[#D4A72C]">

                {item.dropdown.map((dropdownItem) => (
                  <Link
                    key={dropdownItem.label}
                    href={dropdownItem.href}
                    className="group/item flex items-center justify-between border-b border-gray-100 px-5 py-3.5 text-sm font-medium text-gray-700 transition-all duration-200 last:border-b-0 hover:bg-[#F4F7F9] hover:pl-6 hover:text-[#123B5D]"
                  >
                    <span>{dropdownItem.label}</span>

                    <span className="text-xs text-[#D4A72C] opacity-0 transition-opacity duration-200 group-hover/item:opacity-100">
                      →
                    </span>
                  </Link>
                ))}

              </div>

            </div>
          )}

        </div>
      ))}
    </nav>
  );
}
