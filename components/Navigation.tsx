"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { getLocalizedTitle, useSiteLanguage } from "./LanguageProvider";

type SearchResult = {
  id: number;
  title: string;
  titleAmharic: string | null;
  titleOromo: string | null;
  type: "service" | "project" | "news";
  href: string;
};

type MenuItem = {
  label: string;
  href: string;
  dropdown?: [string, string][];
};

const menuItems: MenuItem[] = [
  { label: "Home", href: "/#home" },
  {
    label: "About",
    href: "/#about",
    dropdown: [
      ["About Addis Ababa", "/about#about-content"],
      ["City Administration", "/about/administration#administration-content"],
      ["Vision", "/about/vision#vision-content"],
      ["Mission", "/about/mission#mission-content"],
      ["Leadership", "/about/leadership#leadership-content"],
    ],
  },
  {
    label: "Services",
    href: "/#services",
    dropdown: [
      ["Citizen Services", "/services#services-content"],
      ["Online Services", "/services/online#online-services"],
      ["Service Centers", "/services/centers#service-centers"],
      ["Service Request", "/contact/request"],
    ],
  },
  {
    label: "News",
    href: "/#news",
    dropdown: [
      ["Latest News", "/news#latest-news"],
      ["Announcements", "/news/announcements#announcements"],
      ["Events", "/news/events#events"],
      ["Projects & Achievements", "/news/projects-achievements#projects"],
      ["Media", "/news/media#media"],
    ],
  },
  {
    label: "Notices",
    href: "/#notices",
    dropdown: [
      ["Public Notices", "/notice"],
      ["Tenders", "/notice/tenders#tenders-content"],
      ["Vacancies", "/notice/vacancies#vacancies-content"],
      ["Official Announcements", "/notice/announcements"],
    ],
  },
  {
    label: "Language",
    href: "#",
    dropdown: [
      ["English", "en"],
      ["Amharic", "am"],
      ["Afaan Oromo", "om"],
    ],
  },
];

const amharicLabels: Record<string, string> = {
  Home: "መነሻ",
  About: "ስለ ከተማዋ",
  Services: "አገልግሎቶች",
  News: "ዜና",
  Notices: "ማስታወቂያዎች",
  Language: "ቋንቋ",
  "About Addis Ababa": "ስለ አዲስ አበባ",
  "City Administration": "የከተማ አስተዳደር",
  Vision: "ራዕይ",
  Mission: "ተልዕኮ",
  Leadership: "አመራር",
  "Citizen Services": "የዜጎች አገልግሎቶች",
  "Online Services": "የመስመር ላይ አገልግሎቶች",
  "Service Centers": "የአገልግሎት ማዕከላት",
  "Service Request": "የአገልግሎት ጥያቄ",
  "Latest News": "የቅርብ ጊዜ ዜና",
  Announcements: "ማስታወቂያዎች",
  Events: "ዝግጅቶች",
  "Projects & Achievements": "ፕሮጀክቶች እና ስኬቶች",
  Media: "ሚዲያ",
  "Public Notices": "የህዝብ ማስታወቂያዎች",
  Tenders: "ጨረታዎች",
  Vacancies: "የሥራ ዕድሎች",
  "Official Announcements": "ይፋዊ ማስታወቂያዎች",
};

const oromoLabels: Record<string, string> = {
  Home: "Fuula Jalqabaa",
  About: "Waa'ee",
  Services: "Tajaajiloota",
  News: "Oduu",
  Notices: "Beeksisota",
  Language: "Afaan",
  "About Addis Ababa": "Waa'ee Finfinnee",
  "City Administration": "Bulchiinsa Magaalaa",
  Vision: "Mul'ata",
  Mission: "Ergama",
  Leadership: "Hoggansa",
  "Citizen Services": "Tajaajiloota Lammiilee",
  "Online Services": "Tajaajiloota Intarneetii",
  "Service Centers": "Giddugaloota Tajaajilaa",
  "Service Request": "Gaaffii Tajaajilaa",
  "Latest News": "Oduu Haaraa",
  Announcements: "Beeksisota",
  Events: "Sagantaalee",
  "Projects & Achievements": "Pirojektootaa fi Bu'aawwan",
  Media: "Miidiyaa",
  "Public Notices": "Beeksisota Ummataa",
  Tenders: "Dorgommiiwwan Bittaa",
  Vacancies: "Carraawwan Hojii",
  "Official Announcements": "Beeksisota Idilee",
};

export default function Navigation() {
  const navItemsRef = useRef<HTMLDivElement>(null);
  const [hoverFrame, setHoverFrame] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [searchFailed, setSearchFailed] = useState(false);
  const { language, setLanguage } = useSiteLanguage();
  const text = (value: string) => language === "am"
    ? amharicLabels[value] ?? value
    : language === "om" ? oromoLabels[value] ?? value : value;

  const moveHoverFrame = (element: HTMLElement) => {
    const container = navItemsRef.current;
    if (!container) return;
    const item = element.getBoundingClientRect();
    const bounds = container.getBoundingClientRect();
    setHoverFrame({
      left: item.left - bounds.left + 4,
      top: item.top - bounds.top + 3,
      width: item.width - 8,
      height: item.height - 6,
    });
  };

  const closeMenu = () => {
    setOpen(false);
    setExpanded(null);
  };

  useEffect(() => {
    const query = searchQuery.trim();
    if (query.length < 2) {
      setSearchResults([]);
      setSearching(false);
      setSearchFailed(false);
      return;
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(async () => {
      setSearching(true);
      setSearchFailed(false);
      try {
        const response = await fetch(`/api/public/search?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
        });
        const data = await response.json();
        setSearchResults(response.ok && data.success ? data.results : []);
        setSearchFailed(!response.ok || !data.success);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setSearchResults([]);
          setSearchFailed(true);
        }
      } finally {
        if (!controller.signal.aborted) setSearching(false);
      }
    }, 220);

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [searchQuery]);

  const searchText = {
    placeholder: language === "am"
      ? "ፈልግ..."
      : language === "om" ? "Barbaadi..." : "Search...",
    searching: language === "am"
      ? "በመፈለግ ላይ..."
      : language === "om" ? "Barbaadaa jira..." : "Searching...",
    empty: language === "am"
      ? "ውጤት አልተገኘም"
      : language === "om" ? "Bu'aan hin argamne" : "No results found",
    failed: language === "am"
      ? "ፍለጋው አልተሳካም። እንደገና ይሞክሩ።"
      : language === "om" ? "Barbaaduun hin milkoofne. Irra deebi'aa yaalaa." : "Search is temporarily unavailable. Please try again.",
    types: {
      service: language === "am" ? "አገልግሎት" : language === "om" ? "Tajaajila" : "Service",
      project: language === "am" ? "ፕሮጀክት" : language === "om" ? "Pirojektii" : "Project",
      news: language === "am" ? "ዜና" : language === "om" ? "Oduu" : "News",
    },
  };

  return (
    <nav aria-label="Main navigation" className="relative">
      <div className="flex items-center justify-between px-5 py-2 xl:hidden">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">
          {language === "am" ? "ከተማዋን ይወቁ" : language === "om" ? "Magaalaa daawwadhaa" : "Explore the city"}
        </span>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(!open)}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A72C]"
        >
          <span className="text-lg" aria-hidden="true">{open ? "×" : "☰"}</span>
          {open ? (language === "am" ? "ዝጋ" : language === "om" ? "Cufi" : "Close") : (language === "am" ? "ምናሌ" : language === "om" ? "Bani" : "Menu")}
        </button>
      </div>

      <div
        id="main-menu"
        className={`${open ? "block" : "hidden"} border-t border-white/10 px-3 pb-3 xl:block xl:border-0 xl:px-0 xl:pb-0`}
      >
        <div
          ref={navItemsRef}
          onMouseLeave={() => setHoverFrame(null)}
          className="relative flex flex-col xl:flex-row xl:items-center xl:justify-center xl:gap-1"
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute z-0 hidden transition-[left,top,width,height,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] xl:block ${hoverFrame ? "opacity-100" : "opacity-0"}`}
            style={hoverFrame ? {
              left: hoverFrame.left,
              top: hoverFrame.top,
              width: hoverFrame.width,
              height: hoverFrame.height,
            } : undefined}
          >
            <span className="absolute left-0 top-0 h-3 w-3 border-l-[3px] border-t-[3px] border-[#D4A72C]" />
            <span className="absolute right-0 top-0 h-3 w-3 border-r-[3px] border-t-[3px] border-[#D4A72C]" />
            <span className="absolute bottom-0 left-0 h-3 w-3 border-b-[3px] border-l-[3px] border-[#D4A72C]" />
            <span className="absolute bottom-0 right-0 h-3 w-3 border-b-[3px] border-r-[3px] border-[#D4A72C]" />
          </div>
          {menuItems.map((item) => (
            <div key={item.label} className="group relative">
              <div className="flex items-center">
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  onMouseEnter={(event) => moveHoverFrame(event.currentTarget)}
                  onFocus={(event) => moveHoverFrame(event.currentTarget)}
                  className="group/navlink relative z-10 block flex-1 rounded-lg px-4 py-3 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:text-[#F0C95E] focus-visible:outline-2 focus-visible:outline-[#D4A72C] xl:flex-none xl:py-4"
                >
                  <span className="relative inline-flex items-center gap-2">
                    {text(item.label)}
                    {item.dropdown && <span className="text-white/60 transition-transform duration-300 group-hover/navlink:translate-y-0.5 group-hover/navlink:text-[#F0C95E]" aria-hidden="true">⌄</span>}
                  </span>
                </Link>
                {item.dropdown && (
                  <button
                    type="button"
                    aria-label={`${expanded === item.label ? "Hide" : "Show"} ${item.label} pages`}
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    className="mr-1 rounded-md px-3 py-2 text-white/70 hover:bg-white/10 xl:hidden"
                  >
                    <span aria-hidden="true">{expanded === item.label ? "−" : "+"}</span>
                  </button>
                )}
              </div>

              {item.dropdown && (
                <>
                  <div className={`${expanded === item.label ? "block" : "hidden"} pl-4 xl:hidden`}>
                    {item.dropdown.map(([label, href]) => (
                      item.label === "Language" && (href === "en" || href === "am" || href === "om") ? (
                        <button
                          key={label}
                          type="button"
                          onClick={() => { setLanguage(href); closeMenu(); }}
                          className="flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm text-white/75 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-[#F0C95E] focus-visible:outline-2 focus-visible:outline-[#D4A72C]"
                        >
                          {label === "Amharic" && language === "am" ? "አማርኛ" : label === "Afaan Oromo" && language === "om" ? "Afaan Oromoo" : label}{language === href && <span aria-label="Selected">✓</span>}
                        </button>
                      ) : (
                        <Link key={label} href={href} onClick={closeMenu} className="block rounded-lg px-4 py-2.5 text-sm text-white/75 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-[#F0C95E] focus-visible:outline-2 focus-visible:outline-[#D4A72C]">
                        {text(label)}
                        </Link>
                      )
                    ))}
                  </div>
                  <div className="hidden min-w-56 overflow-hidden rounded-xl border border-slate-100 bg-white py-2 shadow-xl xl:invisible xl:absolute xl:left-0 xl:top-full xl:z-50 xl:block xl:translate-y-2 xl:opacity-0 xl:transition xl:group-hover:visible xl:group-hover:translate-y-0 xl:group-hover:opacity-100 xl:group-focus-within:visible xl:group-focus-within:translate-y-0 xl:group-focus-within:opacity-100">
                    {item.dropdown.map(([label, href]) => (
                      item.label === "Language" && (href === "en" || href === "am" || href === "om") ? (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setLanguage(href)}
                          className="group/dropdown flex w-full items-center justify-between px-5 py-2.5 text-left text-sm text-slate-700 transition-all duration-200 hover:translate-x-1 hover:bg-slate-50 hover:text-[#123B5D] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D4A72C]"
                        >
                          {label === "Amharic" && language === "am" ? "አማርኛ" : label === "Afaan Oromo" && language === "om" ? "Afaan Oromoo" : label}{language === href && <span aria-label="Selected">✓</span>}
                        </button>
                      ) : (
                        <Link key={label} href={href} className="block px-5 py-2.5 text-sm text-slate-700 transition-all duration-200 hover:translate-x-1 hover:bg-slate-50 hover:text-[#123B5D] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D4A72C]">
                        {text(label)}
                        </Link>
                      )
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
          <form
            role="search"
            onSubmit={(event: FormEvent<HTMLFormElement>) => {
              event.preventDefault();
              setSearchOpen(true);
            }}
            className="relative mt-2 px-4 xl:mt-0 xl:px-1"
          >
            <div className="flex h-10 w-full items-center overflow-hidden rounded-lg border border-white/20 bg-white/10 transition focus-within:border-[#D4A72C] focus-within:ring-2 focus-within:ring-[#D4A72C]/30 xl:w-56">
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setSearchOpen(true);
                }}
                onFocus={() => setSearchOpen(true)}
                placeholder={searchText.placeholder}
                aria-label={searchText.placeholder}
                className="min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-white/55"
              />
              <button
                type="submit"
                aria-label={language === "am" ? "ፈልግ" : language === "om" ? "Barbaadi" : "Search"}
                className="flex h-full w-10 shrink-0 items-center justify-center text-white/80 transition hover:bg-white/10 hover:text-[#F0C95E]"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2">
                  <circle cx="10.8" cy="10.8" r="6.8" />
                  <path strokeLinecap="round" d="m16 16 4.5 4.5" />
                </svg>
              </button>
            </div>
            {searchOpen && searchQuery.trim().length >= 2 && (
              <div className="absolute left-4 right-4 top-full z-[60] mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 text-slate-800 shadow-xl xl:left-auto xl:right-1 xl:w-80">
                {searching ? (
                  <p className="px-4 py-3 text-sm text-slate-500">{searchText.searching}</p>
                ) : searchFailed ? (
                  <p className="px-4 py-3 text-sm text-rose-700">{searchText.failed}</p>
                ) : searchResults.length === 0 ? (
                  <p className="px-4 py-3 text-sm text-slate-500">{searchText.empty}</p>
                ) : (
                  searchResults.map((result) => (
                    <Link
                      key={`${result.type}-${result.id}`}
                      href={result.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                        closeMenu();
                      }}
                      className="block px-4 py-2.5 transition hover:bg-slate-50"
                    >
                      <span className="block line-clamp-1 text-sm font-semibold text-[#123B5D]">
                        {getLocalizedTitle(result, language)}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">{searchText.types[result.type]}</span>
                    </Link>
                  ))
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </nav>
  );
}
