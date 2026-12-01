"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/**
 * Cinetic-style intro, driven by scroll: the full-screen footage shrinks into
 * a gap in the middle of the headline while the words close in around it,
 * then the gap closes and the sentence reads on its own.
 */
export function Hero() {
  const { lineOne, lineTwoBefore, lineTwoAfter, image, video } = site.hero;

  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    const text = textRef.current;
    const slot = slotRef.current;
    const media = mediaRef.current;
    if (!section || !sticky || !text || !slot || !media) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Size of the gap the footage lands in, in px at the headline's final size.
    let slotW = 0;
    let slotH = 0;
    let gap = 0;
    let space = 0;
    let kern = 0;
    let closedKern = 0;
    let fit = 1; // shrinks the headline on narrow screens so the row with the footage fits
    // Once the headline has formed it rises towards the top, and the next
    // section is pulled up by `pull` px so it arrives right underneath it.
    let finalTop = 0;
    let pull = 0;
    const STATEMENT_GAP = 24; // between the risen headline and the top of the next section
    const measure = () => {
      const fontSize = parseFloat(getComputedStyle(text).fontSize);
      const aspect = clamp(sticky.clientWidth / sticky.clientHeight, 0.9, 1.9);
      slotH = fontSize * 0.74;
      slotW = slotH * aspect;
      gap = fontSize * 0.22;
      space = fontSize * 0.12; // half a word space, so the words don't fuse when the gap closes
      kern = fontSize * 0.07; // the Y of "YouTube" opens away from the gap, so its side sits tighter
      closedKern = fontSize * 0.05; // and tighter still once the gap has closed
      slot.style.width = `${slotW}px`;
      slot.style.marginLeft = `${gap}px`;
      slot.style.marginRight = `${gap - kern}px`;
      fit = Math.min(1, (sticky.clientWidth * 0.92) / text.offsetWidth);

      const vh = sticky.clientHeight;
      finalTop = Math.max(96, vh * 0.14);
      pull = Math.max(0, vh - finalTop - text.offsetHeight * fit - STATEMENT_GAP);
      section.style.marginBottom = `${-pull}px`;
    };

    // The header steps aside while the finished headline holds the screen.
    let headerHidden = false;
    const setHeaderHidden = (hide: boolean) => {
      if (hide === headerHidden) return;
      headerHidden = hide;
      document.documentElement.toggleAttribute("data-hide-header", hide);
    };

    // Rise progress follows the real scroll position (not the eased one), in
    // step with the next section sliding up, so the two never overlap.
    const riseAt = () => {
      const total = section.offsetHeight - sticky.clientHeight;
      if (total <= 0 || pull <= 0) return 1;
      const goal = clamp(-section.getBoundingClientRect().top / total);
      const start = 1 - pull / total;
      return clamp((goal - start) / (1 - start));
    };

    const render = (p: number) => {
      const rise = riseAt();
      // The header steps aside while the headline forms and rises, and again
      // whenever the headline scrolls up underneath it.
      const box = text.getBoundingClientRect();
      setHeaderHidden((p > 0.8 && rise < 1) || (box.top < 72 && box.bottom > 0));
      const vw = sticky.clientWidth;
      const vh = sticky.clientHeight;
      const zoom = smooth(clamp(p / 0.72)); // full screen → word-sized
      const close = smooth(clamp((p - 0.74) / 0.22)); // word-sized → gone

      const k = 1 - close;
      slot.style.width = `${slotW * k}px`;
      // Once closed, "to" and "YouTube" read one word space apart like "Netflix" and "to".
      const margin = space + (gap - space) * k;
      slot.style.marginLeft = `${margin}px`;
      slot.style.marginRight = `${margin - kern - closedKern * (1 - k)}px`;

      // Slot centre inside the headline (layout coordinates, unaffected by transforms).
      const cx = slot.offsetLeft + slot.offsetWidth / 2;
      const cy = slot.offsetTop + slotH / 2;
      const originX = text.offsetLeft + cx;
      const originY = text.offsetTop + cy;

      // Start: the slot, blown up, covers the screen and sits at its centre.
      const startScale = Math.max(vw / (slotW * fit), vh / (slotH * fit)) * 1.02;
      const scale = fit * Math.pow(startScale, 1 - zoom);
      const dx = (vw / 2 - originX) * (1 - zoom);
      // Where the finished headline's top edge sits before rising, then lift it to finalTop.
      const restingTop = text.offsetTop + cy * (1 - fit);
      const dy = (vh / 2 - originY) * (1 - zoom) + (finalTop - restingTop) * rise;

      text.style.transformOrigin = `${cx}px ${cy}px`;
      text.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;

      const w = slotW * k * scale;
      const h = slotH * scale * (1 - 0.25 * close);
      media.style.width = `${w}px`;
      media.style.height = `${h}px`;
      media.style.transform = `translate3d(${originX + dx - w / 2}px, ${originY + dy - h / 2}px, 0)`;
      media.style.opacity = String(1 - smooth(clamp((close - 0.55) / 0.45)));
    };

    measure();

    if (reduceMotion) {
      render(1);
      return;
    }

    // Ease toward the scroll position so the motion stays buttery even with
    // coarse mouse-wheel steps. The loop only runs while the hero is on screen
    // and still catching up; it sleeps once settled and wakes on scroll.
    let current = -1;
    let frame = 0;
    let last = performance.now();
    let visible = false;

    const target = () => {
      const total = section.offsetHeight - sticky.clientHeight;
      return total > 0 ? clamp(-section.getBoundingClientRect().top / total) : 1;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      const goal = target();
      current = current < 0 ? goal : current + (goal - current) * (1 - Math.exp(-dt * 7));
      const settled = Math.abs(goal - current) < 0.0004;
      if (settled) current = goal;
      render(current);
      frame = visible && !settled ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    visibility.observe(section);
    window.addEventListener("scroll", start, { passive: true });

    const resize = new ResizeObserver(() => {
      measure();
      render(current < 0 ? target() : current);
    });
    resize.observe(sticky);

    document.fonts?.ready.then(() => {
      measure();
      render(current < 0 ? target() : current);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", start);
      setHeaderHidden(false);
      visibility.disconnect();
      resize.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-tone="paper"
      className="relative h-[280vh] bg-paper text-ink motion-reduce:h-dvh"
    >
      <div ref={stickyRef} className="sticky top-0 flex h-dvh items-center justify-center overflow-hidden">
        <h1
          ref={textRef}
          className="relative w-max text-center text-[clamp(2.4rem,9.6vw,12rem)] leading-[1.02] font-bold tracking-[-0.04em] whitespace-nowrap"
        >
          <span className="block">{lineOne}</span>
          <span className="block">
            {lineTwoBefore}
            <span
              ref={slotRef}
              aria-hidden
              className="inline-block h-[0.74em] w-[1.3em] align-[-0.08em]"
            />
            {lineTwoAfter}
          </span>
        </h1>

        <div ref={mediaRef} aria-hidden className="absolute top-0 left-0 size-full overflow-hidden">
          {video ? (
            <video
              className="size-full object-cover"
              src={video}
              poster={image}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- resized every frame; a plain img keeps it sharp without layout shims
            <img src={image} alt="" className="size-full object-cover" fetchPriority="high" />
          )}
        </div>
      </div>
    </section>
  );
}
