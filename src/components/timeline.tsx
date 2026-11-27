"use client";

import { useEffect, useRef, useState } from "react";

/** Thin start → end line (Kickoff → Full Brand, Idea → Film) that draws itself in when seen. */
export function Timeline({ from, to, className = "" }: { from: string; to: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`text-[#7a7a7b] ${className}`}>
      <div className="mb-3 flex justify-between text-[13px] md:text-[14px]">
        <span>{from}</span>
        <span>{to}</span>
      </div>
      <div className="relative flex items-center">
        <span className="size-1.5 shrink-0 bg-current" />
        <span className="relative h-px flex-1 bg-current/20">
          <span
            className="absolute inset-y-0 left-0 bg-current transition-[width] duration-[1800ms] ease-(--ease-cinema)"
            style={{ width: seen ? "100%" : "0%" }}
          />
        </span>
        <span
          className="size-1.5 shrink-0 bg-current transition-opacity delay-[1600ms] duration-300"
          style={{ opacity: seen ? 1 : 0.2 }}
        />
      </div>
    </div>
  );
}
