"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export type SiteLanguage = "en" | "am" | "om";

type LanguageContextValue = {
  language: SiteLanguage;
  setLanguage: (language: SiteLanguage) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<SiteLanguage>("en");

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("aacw-language");
    if (savedLanguage === "am" || savedLanguage === "en" || savedLanguage === "om") {
      setLanguageState(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (nextLanguage: SiteLanguage) => {
    window.localStorage.setItem("aacw-language", nextLanguage);
    setLanguageState(nextLanguage);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useSiteLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useSiteLanguage must be used within LanguageProvider");
  }
  return context;
}

export function getLocalizedTitle(
  item: { title: string; titleAmharic?: string | null; titleOromo?: string | null },
  language: SiteLanguage,
) {
  const usableTranslation = (translation?: string | null) =>
    translation && !/[?\uFFFD]{2,}/u.test(translation) ? translation : item.title;

  if (language === "om") return usableTranslation(item.titleOromo);
  if (language === "am") return usableTranslation(item.titleAmharic);
  return item.title;
}
