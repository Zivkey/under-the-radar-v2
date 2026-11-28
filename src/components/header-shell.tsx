"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Mode = "light" | "dark";

// Type and button flip to contrast with the page underneath.
const modeClass: Record<Mode, string> = {
  light: "[--hdr-fg:var(--color-ink)] [--hdr-inv:var(--color-paper)]",
  dark: "[--hdr-fg:var(--color-paper)] [--hdr-inv:var(--color-ink)]",
};

type RGB = [number, number, number];

const parse = (color: string) => {
  const m = color.match(/[\d.]+/g);
  if (!m) return null;
  const [r, g, b, a = 1] = m.map(Number);
  return { rgb: [r, g, b] as RGB, a };
};

/** Opacity of an element including its ancestors. */
function opacityOf(el: Element | null) {
  let o = 1;
  for (; el && el !== document.body; el = el.parentElement) o *= Number(getComputedStyle(el).opacity);
  return o;
}

/**
 * The colour of the page itself at a point, skipping the header: only
 * full-width backgrounds count (cards and images are looked through), blended
 * front to back, then any tint overlay
 * marked with data-tint (e.g. the curtain's shade, which ignores the pointer)
 * is laid on top of the section it belongs to.
 */
function colourAt(x: number, y: number, header: HTMLElement): RGB {
  const out: RGB = [0, 0, 0];
  let cover = 0;
  let first: Element | null = null;
  for (const el of document.elementsFromPoint(x, y)) {
    if (header.contains(el)) continue;
    if (el.getBoundingClientRect().width < window.innerWidth * 0.9) continue;
    const bg = parse(getComputedStyle(el).backgroundColor);
    if (!bg || bg.a === 0) continue;
    const a = bg.a * opacityOf(el);
    if (a === 0) continue;
    first ??= el;
    for (let i = 0; i < 3; i++) out[i] += (1 - cover) * a * bg.rgb[i];
    cover += (1 - cover) * a;
    if (cover > 0.995) break;
  }
  for (let i = 0; i < 3; i++) out[i] += (1 - cover) * 255; // white page underneath

  for (const tint of document.querySelectorAll("[data-tint]")) {
    const r = tint.getBoundingClientRect();
    if (x < r.left || x > r.right || y < r.top || y > r.bottom) continue;
    if (!first || !tint.parentElement?.contains(first)) continue;
    const bg = parse(getComputedStyle(tint).backgroundColor);
    if (!bg) continue;
    const a = bg.a * opacityOf(tint);
    for (let i = 0; i < 3; i++) out[i] = out[i] * (1 - a) + bg.rgb[i] * a;
  }
  return out;
}

/**
 * A24-style header: no bar at all, just the menu, mark and button floating
 * over the page. Type turns white over dark backgrounds and black over light
 * ones, read from the page colour underneath. Scrolling down tucks it away and
 * scrolling up brings it back, with A24's staggered item animation (see the
 * [data-anim] rules in globals.css); the header itself never moves.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("light");
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    let travel = 0; // distance scrolled in the current direction

    const update = () => {
      frame = 0;
      const header = ref.current;
      if (!header) return;
      const h = header.offsetHeight;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      travel = Math.sign(dy) === Math.sign(travel) ? travel + dy : dy;
      if (y < h) setHidden(false);
      else if (travel > 10) setHidden(true);
      else if (travel < -10) setHidden(false);

      const [r, g, b] = colourAt(window.innerWidth / 2, h / 2, header);
      setMode((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.5 ? "dark" : "light");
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
      data-hidden={hidden || undefined}
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 ${modeClass[mode]}`}
    >
      {children}
    </header>
  );
}
