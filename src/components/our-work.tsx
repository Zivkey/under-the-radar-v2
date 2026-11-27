"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Section } from "@/components/section";
import { site } from "@/content/site";

type Project = (typeof site.work)[number];

const projects = site.work;
const count = projects.length;
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Work showcase cut like a film. The section pins while you scroll; each next
 * film wipes up over the last one (which sinks back and darkens), the title
 * and counter roll like a slot reel, and the story wipes in beside the frame.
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
  const fillRef = useRef<HTMLSpanElement>(null);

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
        card.style.clipPath = `inset(${(1 - reveal) * 100}% 0 0 0 round 6px)`;
        card.style.transform = `translateY(${-covered * 4}%) scale(${1 - covered * 0.08})`;
        image.style.transform = `scale(${1.18 - 0.18 * reveal})`;
        shade.style.opacity = String(covered * 0.75);
      });
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${pos / (count - 1)})`;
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

  const jumpTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const total = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (total * index) / (count - 1), behavior: "smooth" });
  };

  return (
    <div ref={trackRef} className="relative hidden md:block" style={{ height: `${count * 100 + 40}vh` }}>
      <div className="sticky top-0 flex h-dvh items-center px-[1.6vw] pt-[6vh]">
        <div className="grid w-full grid-cols-[auto_minmax(300px,1fr)] items-stretch gap-[clamp(2rem,4vw,5rem)]">
          {/* Frame + timeline */}
          <div style={{ width: "min(62vw, calc(68vh * 16 / 9))" }}>
            <div className="relative aspect-video">
              {projects.map((project, i) => (
                <div
                  key={project.client}
                  ref={(node) => {
                    cardRefs.current[i] = node;
                  }}
                  className="absolute inset-0 origin-top overflow-hidden rounded-md bg-[#151515] will-change-transform"
                  style={{ zIndex: i }}
                >
                  <div
                    ref={(node) => {
                      imageRefs.current[i] = node;
                    }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={project.image}
                      alt={`${project.client} — ${project.title}`}
                      fill
                      sizes="62vw"
                      className="object-cover"
                      priority={i === 0}
                    />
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

            <div className="mt-6">
              <div className="relative h-px bg-paper/20">
                <span ref={fillRef} className="absolute inset-0 origin-left bg-paper" style={{ transform: "scaleX(0)" }} />
              </div>
              <ol className="mt-3 flex justify-between font-mono text-[10px] tracking-[0.08em] uppercase">
                {projects.map((project, i) => (
                  <li key={project.client}>
                    <button
                      type="button"
                      onClick={() => jumpTo(i)}
                      className={`transition-colors duration-500 hover:text-paper ${
                        i === active ? "text-paper" : "text-paper/40"
                      }`}
                    >
                      {pad(i + 1)} {project.client}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Story column */}
          <div className="flex min-w-0 flex-col pb-10">
            <div className="flex items-baseline justify-between gap-6">
              <h2 className="text-[clamp(1.6rem,2vw,2.2rem)] leading-none font-light tracking-[-0.02em]">
                Our work
              </h2>
              <p className="flex items-baseline gap-1.5 font-mono text-[12px] tracking-[0.08em] text-paper/50">
                <Roller active={active} items={projects.map((_, i) => pad(i + 1))} className="text-paper" />
                / {pad(count)}
              </p>
            </div>

            <Roller
              active={active}
              items={projects.map((project) => project.client)}
              className="mt-[clamp(1.5rem,6vh,4rem)] text-[clamp(2rem,2.8vw,3.25rem)] tracking-[-0.03em] whitespace-nowrap"
            />

            <div className="mt-auto grid">
              {projects.map((project, i) => (
                <Wipe key={project.client} shown={i === active}>
                  {project.description ? (
                    <p className="max-w-[460px] text-[clamp(13px,min(1vw,1.9vh),16px)] leading-[1.45] text-[#b5b5b5]">
                      {project.description}
                    </p>
                  ) : null}
                  <ProjectMeta project={project} className="mt-[clamp(1.25rem,4vh,2.5rem)]" />
                </Wipe>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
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
            <figure className="relative aspect-video overflow-hidden rounded-md bg-[#151515]">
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
              <span className="font-mono text-[11px] text-paper/50">{pad(i + 1)}</span>
              {project.client}
            </p>
            <ProjectMeta project={project} className="mt-4" />
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProjectMeta({ project, className = "" }: { project: Project; className?: string }) {
  const meta = [project.year, project.category].filter(Boolean).join(", ");

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {project.thumb ? (
        <Image
          src={project.thumb}
          alt=""
          width={45}
          height={45}
          className="size-11 shrink-0 rounded-[3px] object-cover"
        />
      ) : (
        <span aria-hidden className="size-11 shrink-0 rounded-[3px] bg-[#1c1c1c]" />
      )}
      <div>
        <p className="text-[15px]">{project.title}</p>
        {meta ? (
          <p className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-[#a4a4a4] uppercase">
            {meta}
          </p>
        ) : null}
      </div>
    </div>
  );
}
