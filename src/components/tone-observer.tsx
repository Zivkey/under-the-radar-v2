"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Eases the page background between tones (A24-style white → grey) by
 * watching which `[data-tone]` section sits in the middle of the viewport.
 */
export function ToneObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-tone]");
    if (sections.length === 0) {
      delete document.body.dataset.tone;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            document.body.dataset.tone = (entry.target as HTMLElement).dataset.tone;
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
