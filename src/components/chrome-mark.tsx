"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Pre-rendered chrome UTR (three.js, bevelled extrusion of the logo, studio
 * reflections). Slides in from the left the first time the footer comes into view.
 */
export function ChromeMark() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="transition-[translate,opacity] duration-[1600ms] ease-(--ease-cinema)"
      style={{ translate: shown ? "0 0" : "-45% 0", opacity: shown ? 1 : 0 }}
    >
      <Image
        src="/images/utr-chrome.webp"
        alt=""
        width={1491}
        height={670}
        sizes="(min-width: 768px) 55vw, 95vw"
        className="block h-auto w-full"
      />
    </div>
  );
}
