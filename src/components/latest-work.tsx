"use client";

import { useEffect, useRef } from "react";
import { CurvedReel } from "@/components/curved-reel";
import { Section } from "@/components/section";
import { site } from "@/content/site";

const items = site.latest.map((project) => ({
  src: project.image,
  alt: project.alt,
  title: project.title,
  subtitle: `${project.client} · ${project.year}`,
}));

const clamp = (v: number, min = -1, max = 1) => Math.min(max, Math.max(min, v));

/**
 * Latest work on a slowly turning curved wall, filling the screen. As the
 * section scrolls past, the label, wall and caption move at different speeds
 * and the wall swells to full size at the centre of the screen (parallax).
 */
export function LatestWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const reelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const label = labelRef.current;
    const reel = reelRef.current;
    if (!section || !label || !reel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const paint = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 when the section's centre is a screen below, 0 when centred, 1 a screen above.
      const p = clamp((vh / 2 - (rect.top + rect.height / 2)) / vh);
      const ease = 1 - Math.abs(p);
      label.style.transform = `translate3d(0, ${p * -60}px, 0)`;
      label.style.opacity = String(0.35 + 0.65 * ease);
      reel.style.transform = `translate3d(0, ${p * 90}px, 0) scale(${0.86 + 0.14 * ease})`;
      reel.style.opacity = String(0.4 + 0.6 * ease);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    let listening = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) {
        window.addEventListener("scroll", onScroll, { passive: true });
        listening = true;
        paint();
      } else if (!entry.isIntersecting && listening) {
        window.removeEventListener("scroll", onScroll);
        listening = false;
      }
    });
    observer.observe(section);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <Section tone="ink" id="latest" className="relative z-10 overflow-hidden bg-ink text-paper">
      <div ref={sectionRef} className="flex min-h-dvh flex-col justify-center py-[clamp(3rem,7vh,5rem)]">
        <p
          ref={labelRef}
          className="text-center text-[15px] text-paper/55 will-change-transform md:text-[17px]"
        >
          [ Latest ]
        </p>
        <div ref={reelRef} className="origin-center will-change-transform">
          <CurvedReel items={items} className="mt-4" />
        </div>
      </div>
    </Section>
  );
}
