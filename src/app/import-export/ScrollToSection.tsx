"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function ScrollToSection() {
  const searchParams = useSearchParams();
  const scrollTo = searchParams.get("scroll");

  useEffect(() => {
    if (scrollTo) {
      const element = document.getElementById(scrollTo);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [scrollTo]);

  return null;
}