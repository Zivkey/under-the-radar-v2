"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Subtitle-style caption: "[ Kickoff ] —— 4 weeks —— [ Full brand ]".
 * The rules draw outward from the middle label when the caption comes into view.
 */
export function BracketCaption({
  from,
  span,
  to,
  className = "",
}: {
  from: string;
  span: string;
  to: string;
  className?: string;
}) {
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

  const rule = "h-px flex-1 bg-line transition-transform duration-[1400ms] ease-(--ease-cinema)";

  return (
    <div ref={ref} className={`flex items-center gap-4 text-[14px] md:gap-5 md:text-[15px] ${className}`}>
      <span className="shrink-0">[ {from} ]</span>
      <span className={`${rule} origin-right`} style={{ transform: `scaleX(${seen ? 1 : 0})` }} />
      <span className="shrink-0 text-ash">{span}</span>
      <span className={`${rule} origin-left`} style={{ transform: `scaleX(${seen ? 1 : 0})` }} />
      <span className="shrink-0">[ {to} ]</span>
    </div>
  );
}
