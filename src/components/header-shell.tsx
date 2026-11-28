"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Mode = "light" | "dark";

// Frosted-glass panels: mostly see-through, so they pick up whatever is behind them.
const modeClass: Record<Mode, string> = {
  light: "[--hdr-bg:rgb(255_255_255/0.45)] [--hdr-fg:var(--color-ink)] [--hdr-inv:var(--color-paper)]",
  dark: "[--hdr-bg:rgb(255_255_255/0.08)] [--hdr-fg:var(--color-paper)] [--hdr-inv:var(--color-ink)]",
};

/** Luminance (0–1) of the first solid background under a point, skipping the header itself. */
function backgroundAt(x: number, y: number, header: HTMLElement) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (header.contains(el)) continue;
    const match = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    if (!match) continue;
    const [r, g, b, a = 1] = match.map(Number);
    if (a < 0.5) continue;
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  }
  return null;
}

/**
 * Koto-style floating header: no bar, just small frosted panels on top of the
 * page. Type turns white over dark backgrounds and black over light ones, read
 * from the actual colour underneath. Always on screen.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("light");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const header = ref.current;
      if (!header) return;
      const y = header.offsetHeight / 2;
      const luminance = backgroundAt(window.innerWidth / 2, y, header);
      if (luminance !== null) setMode(luminance < 0.5 ? "dark" : "light");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // The page background eases between tones; re-read once it settles.
    document.body.addEventListener("transitionend", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.body.removeEventListener("transitionend", onScroll);
    };
  }, []);

  return (
    <header
      ref={ref}
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-[translate,opacity] duration-500 ease-out ${modeClass[mode]}`}
    >
      {children}
    </header>
  );
}
