"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Section } from "@/components/section";
import { site } from "@/content/site";


const projects = site.work;
const count = projects.length;
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Work showcase cut like a film. The section pins while you scroll; each next
 * film wipes up over the last one (which sinks back and fades), the title
 * rolls like a slot reel, and the story wipes in to the left of the frame.
 */
export function OurWork() {
  return (
    <Section tone="ink" id="work" className="relative z-10 bg-ink text-paper">
      <Reel />
      <MobileList />
    </Section>
  );
}

function Reel() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scroll → position along the reel (0 … count-1), with a short hold on each film.
    const target = () => {
      const total = track.offsetHeight - window.innerHeight;
      const t = total > 0 ? clamp(-track.getBoundingClientRect().top / total) * (count - 1) : 0;
      const segment = Math.min(Math.floor(t), count - 2);
      return segment + smooth(clamp((t - segment - 0.18) / 0.64));
    };

    const render = (pos: number) => {
      projects.forEach((_, i) => {
        const card = cardRefs.current[i];
        const image = imageRefs.current[i];
        const shade = shadeRefs.current[i];
        if (!card || !image || !shade) return;
        const reveal = i === 0 ? 1 : clamp(pos - (i - 1)); // wipes up over the previous film
        const covered = clamp(pos - i); // sinks back under the next film
        card.style.clipPath = `inset(${(1 - reveal) * 100}% 0 0 0 round 22px)`;
        card.style.transform = `translateY(${-covered * 4}%) scale(${1 - covered * 0.08})`;
        image.style.transform = `scale(${1.18 - 0.18 * reveal})`;
        shade.style.opacity = String(covered * 0.7);
      });
      setActive(Math.round(pos));
    };

    // Runs only while the reel is on screen and still easing; sleeps once settled.
    let current = -1;
    let frame = 0;
    let last = performance.now();
    let visible = false;

    const tick = (now: number) => {
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      const goal = target();
      current =
        current < 0 || reduceMotion ? goal : current + (goal - current) * (1 - Math.exp(-dt * 6));
      const settled = Math.abs(goal - current) < 0.0005;
      if (settled) current = goal;
      render(current);
      frame = visible && !settled ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    observer.observe(track);
    window.addEventListener("scroll", start, { passive: true });
    render(target());

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", start);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={trackRef} className="relative hidden md:block" style={{ height: `${count * 100 + 40}vh` }}>
      <div className="sticky top-0 flex h-dvh items-center px-[1.6vw] pt-[6vh]">
        <div className="grid w-full grid-cols-[minmax(300px,1fr)_auto] items-stretch gap-[clamp(2rem,4vw,5rem)]">
          {/* Story column */}
          <div className="flex min-w-0 flex-col pb-10">
            <h2 className="text-[clamp(1.6rem,2vw,2.2rem)] leading-none font-light tracking-[-0.02em]">
              Our work
            </h2>

            <Roller
              active={active}
              items={projects.map((project) => project.client)}
              className="mt-2 text-[clamp(1.6rem,2vw,2.2rem)] font-light tracking-[-0.02em] whitespace-nowrap text-paper/55"
            />

            <div className="mt-auto grid">
              {projects.map((project, i) => (
                <Wipe key={project.client} shown={i === active}>
                  {project.description ? (
                    <p className="max-w-[460px] text-[clamp(13px,min(1vw,1.9vh),16px)] leading-[1.45] text-paper/60">
                      {project.description}
                    </p>
                  ) : null}
                </Wipe>
              ))}
            </div>
          </div>
          {/* Frame */}
          <div style={{ width: "min(62vw, calc(68vh * 16 / 9))" }}>
            <div className="relative aspect-video">
              {projects.map((project, i) => (
                <div
                  key={project.client}
                  ref={(node) => {
                    cardRefs.current[i] = node;
                  }}
                  className="absolute inset-0 origin-top overflow-hidden rounded-[22px] bg-graphite will-change-transform"
                  style={{ zIndex: i }}
                >
                  <div
                    ref={(node) => {
                      imageRefs.current[i] = node;
                    }}
                    className="absolute inset-0 will-change-transform"
                  >
                    {project.images.length > 0 ? (
                      <Flicker
                        images={project.images}
                        alt={`${project.client} — ${project.title}`}
                        playing={i === active}
                        priority={i === 0}
                      />
                    ) : (
                      <Image
                        src={project.image}
                        alt={`${project.client} — ${project.title}`}
                        fill
                        sizes="62vw"
                        className="object-cover"
                        priority={i === 0}
                      />
                    )}
                  </div>
                  <span
                    ref={(node) => {
                      shadeRefs.current[i] = node;
                    }}
                    aria-hidden
                    className="absolute inset-0 bg-ink opacity-0"
                  />
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/**
 * A stack of stills that hard-cuts from one to the next, like a flipbook,
 * while its project is the one on screen (A24 cats-in-cinema style).
 */
function Flicker({
  images,
  alt,
  playing,
  priority,
}: {
  images: readonly string[];
  alt: string;
  playing: boolean;
  priority: boolean;
}) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setShown((n) => (n + 1) % images.length), 450);
    return () => window.clearInterval(timer);
  }, [playing, images.length]);

  return images.map((src, n) => (
    <Image
      key={src}
      src={src}
      alt={n === shown ? alt : ""}
      fill
      sizes="62vw"
      className="object-cover"
      style={{ opacity: n === shown ? 1 : 0 }}
      priority={priority && n === 0}
    />
  ));
}

/** One-line slot reel: the items sit in a column and roll to the active one. */
function Roller({ active, items, className = "" }: { active: number; items: string[]; className?: string }) {
  return (
    <span className={`relative block h-[1.35em] overflow-hidden leading-[1.35] ${className}`}>
      <span
        className="block transition-transform duration-900 ease-(--ease-cinema)"
        style={{ transform: `translateY(${-active * 1.35}em)` }}
      >
        {items.map((item, i) => (
          <span key={item} aria-hidden={i !== active} className="block h-[1.35em]">
            {item}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Stacked in one grid cell. The outgoing story fades out; the incoming one wipes in left → right. */
function Wipe({ shown, children }: { shown: boolean; children: ReactNode }) {
  const style: CSSProperties = shown
    ? {
        opacity: 1,
        clipPath: "inset(0 0 0 0)",
        transform: "none",
        transition:
          "opacity 400ms ease 220ms, clip-path 900ms var(--ease-cinema) 220ms, transform 900ms var(--ease-cinema) 220ms",
      }
    : {
        opacity: 0,
        clipPath: "inset(0 100% 0 0)",
        transform: "translateX(-12px)",
        pointerEvents: "none",
        transition: "opacity 200ms ease-out, clip-path 0s linear 200ms, transform 0s linear 200ms",
      };

  return (
    <div aria-hidden={!shown} className="flex flex-col justify-end [grid-area:1/1]" style={style}>
      {children}
    </div>
  );
}

function MobileList() {
  return (
    <div className="px-5 py-24 md:hidden">
      <h2 className="text-[2rem] leading-[1.12] font-light tracking-[-0.02em]">Our work</h2>
      <ol className="mt-10 flex flex-col gap-10">
        {projects.map((project, i) => (
          <li key={project.client}>
            <figure className="relative aspect-video overflow-hidden rounded-[22px] bg-graphite">
              <Image
                src={project.image}
                alt={`${project.client} — ${project.title}`}
                fill
                sizes="100vw"
                className="object-cover"
                priority={i === 0}
              />
            </figure>
            <p className="mt-5 flex items-baseline gap-3 text-[1.5rem] tracking-[-0.02em]">
              <span className="font-mono text-[11px] text-paper/45">{pad(i + 1)}</span>
              {project.client}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
