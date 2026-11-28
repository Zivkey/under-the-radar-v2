"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Stacking-section effect: the first section scrolls normally until its bottom
 * reaches the bottom of the screen, then stays pinned while the second slides
 * up over it. The pinned section recedes and darkens as it is covered.
 */
export function CurtainReveal({
  under,
  over,
  underBg = "bg-ink",
}: {
  under: ReactNode;
  over: ReactNode;
  /** Colour behind the receding section: match its own background so the edges stay seamless. */
  underBg?: string;
}) {
  const underRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const overRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const underEl = underRef.current;
    const inner = innerRef.current;
    const shade = shadeRef.current;
    const overEl = overRef.current;
    if (!underEl || !inner || !shade || !overEl) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Pin once the whole first section has been seen, even if it is taller than the screen.
    const place = () => {
      underEl.style.top = `${Math.min(0, window.innerHeight - underEl.offsetHeight)}px`;
    };

    let frame = 0;
    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      // 0 while the cover is below the screen, 1 once it reaches the top.
      const p = Math.min(1, Math.max(0, 1 - overEl.getBoundingClientRect().top / vh));
      if (!reduceMotion) inner.style.transform = `scale(${1 - 0.06 * p})`;
      shade.style.opacity = String(0.65 * p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    place();
    paint();
    const resize = new ResizeObserver(() => {
      place();
      paint();
    });
    resize.observe(underEl);
    window.addEventListener("resize", place);

    let listening = false;
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) {
        window.addEventListener("scroll", onScroll, { passive: true });
        listening = true;
        paint();
      } else if (!entry.isIntersecting && listening) {
        window.removeEventListener("scroll", onScroll);
        listening = false;
      }
    });
    visibility.observe(overEl);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="relative">
      <div ref={underRef} className={`sticky z-0 overflow-hidden ${underBg}`}>
        <div ref={innerRef} className="origin-[50%_80%] will-change-transform">
          {under}
        </div>
        <div ref={shadeRef} aria-hidden data-tint className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
      </div>
      <div ref={overRef} className="relative z-10 overflow-hidden rounded-t-[clamp(20px,2.5vw,36px)] shadow-[0_-40px_80px_-30px_rgb(0_0_0/0.45)]">
        {over}
      </div>
    </div>
  );
}
