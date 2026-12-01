"use client";

import { useEffect } from "react";

export default function DashboardSessionGuard() {
  useEffect(() => {
    const handlePageShow = async (event: PageTransitionEvent) => {
      if (!event.persisted) return;

      document.documentElement.style.visibility = "hidden";

      try {
        const response = await fetch("/api/me", {
          cache: "no-store",
          credentials: "same-origin",
        });

        if (!response.ok) {
          window.location.replace("/login");
          return;
        }

        document.documentElement.style.visibility = "";
      } catch {
        window.location.replace("/login");
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  return null;
}
