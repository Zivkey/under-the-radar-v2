"use client";

import { useState, type CSSProperties } from "react";
import { Section } from "@/components/section";
import { site } from "@/content/site";

type Tape = (typeof site.tapes)[number];

// Retro label stripes and marker inks, cycled across the shelf.
const stripes = [
  ["#f7a21b", "#ef5a24", "#d81b60"],
  ["#7c3aed", "#ec4899", "#fbbf24"],
  ["#0ea5a4", "#facc15", "#f97316"],
  ["#e11d48", "#f59e0b", "#2563eb"],
  ["#9333ea", "#f43f5e", "#f97316"],
];
const inks = ["#2e2a8f", "#c62828", "#1f1f1f", "#0f6b5c", "#6a1b9a", "#d84315"];

/*
 * Each tape is a CSS 3D box sized by custom properties on the shelf:
 * --t spine thickness, --h height, --d cover width (box depth).
 */
const face = "absolute [backface-visibility:hidden]";

/** VHS shelf: click a tape to pull it out and turn its cover to face you. */
export function VhsCollection() {
  const tapes = site.tapes;
  const [selected, setSelected] = useState(Math.floor(tapes.length / 2));

  return (
    <Section tone="ink" id="latest" className="relative z-10 overflow-hidden bg-ink pt-24 pb-20 text-paper md:pt-32">
      <div className="overflow-x-auto [scrollbar-width:none]">
        <ul
          className="mx-auto flex w-max items-end px-[8vw] pt-[calc(var(--t)*1.6)] pb-2 [--d:calc(var(--t)*3.7)] [--h:calc(var(--t)*5.7)] [--t:clamp(40px,4.3vw,72px)] [perspective:4200px]"
          style={{ perspectiveOrigin: "50% 35%" }}
        >
          {tapes.map((tape, i) => (
            <li
              key={tape.title}
              className="shrink-0 transition-[margin] duration-700 ease-(--ease-cinema) [transform-style:preserve-3d]"
              style={{
                width: "var(--t)",
                height: "var(--h)",
                marginInline:
                  i === selected
                    ? "calc((var(--d) - var(--t)) / 2 + var(--t) * 0.55)"
                    : "calc(var(--t) * 0.05)",
              }}
            >
              <TapeBox tape={tape} index={i} open={i === selected} onSelect={() => setSelected(i)} />
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-10 text-center font-mono text-[11px] tracking-[0.12em] text-paper/45 uppercase">
        Click a tape
      </p>
    </Section>
  );
}

function TapeBox({
  tape,
  index,
  open,
  onSelect,
}: {
  tape: Tape;
  index: number;
  open: boolean;
  onSelect: () => void;
}) {
  const colors = stripes[index % stripes.length];
  const ink = inks[index % inks.length];
  const stripe = `linear-gradient(${colors[0]} 0 33%, ${colors[1]} 33% 66%, ${colors[2]} 66%)`;

  const box: CSSProperties = {
    transform: open
      ? "translateZ(calc(var(--d) * 0.5 + var(--t) * 0.4)) translateY(calc(var(--t) * -0.15)) rotateZ(-2.5deg) rotateY(-90deg)"
      : undefined,
  };

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={open}
      aria-label={tape.title}
      className={`group relative block size-full cursor-pointer text-[calc(var(--t)*0.3)] transition-transform duration-800 ease-(--ease-cinema) [transform-style:preserve-3d] ${
        open ? "" : "hover:-translate-y-[6%]"
      }`}
      style={box}
    >
      {/* Spine (faces you on the shelf) */}
      <span
        className={`${face} inset-0 flex flex-col items-center rounded-[3px] bg-[#111] px-[8%] pt-[6%] pb-[5%] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]`}
        style={{ transform: "translateZ(calc(var(--d) / 2))" }}
      >
        <span className="font-mono text-[0.62em] leading-none font-bold">VHS</span>
        <span className="mt-[18%] flex w-full flex-1 flex-col overflow-hidden rounded-[2px] bg-[#efe4cc]">
          <span className="h-[9%] shrink-0" style={{ background: stripe }} />
          <span
            className="flex flex-1 items-center justify-center py-[10%] font-hand text-[0.95em] leading-[1.05] whitespace-nowrap [writing-mode:vertical-rl] rotate-180"
            style={{ color: ink }}
          >
            {tape.title}
          </span>
        </span>
        <span className="mt-[14%] rounded-[2px] bg-[#efe4cc] px-[0.35em] font-mono text-[0.48em] leading-[1.5] text-ink">
          {tape.runtime}
        </span>
      </span>

      {/* Front cover (turns to face you when pulled out) */}
      <span
        className={`${face} top-0 flex h-full flex-col rounded-[4px] bg-[#111] p-[7%] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]`}
        style={{
          left: "calc((var(--t) - var(--d)) / 2)",
          width: "var(--d)",
          transform: "rotateY(90deg) translateZ(calc(var(--t) / 2))",
        }}
      >
        <span className="w-fit rounded-[3px] border border-paper/80 px-[0.3em] font-mono text-[0.55em] leading-[1.3] font-bold">
          VHS
          <br />
          UTR
        </span>
        <span className="mt-[8%] flex flex-1 flex-col overflow-hidden rounded-[3px] bg-[#efe4cc] text-left">
          <span className="h-[12%] shrink-0" style={{ background: stripe }} />
          <span className="flex flex-1 flex-col justify-center px-[9%]">
            <span className="font-hand text-[1.55em] leading-[1.05]" style={{ color: ink }}>
              {tape.title}
            </span>
            <span className="mt-[0.5em] h-[0.18em] w-2/3 rounded-full" style={{ background: colors[2] }} />
            <span className="mt-[0.9em] font-hand text-[0.62em] leading-[1.2] text-[#3a3a3a]">
              A {site.shortName} production
            </span>
          </span>
          <span className="m-[6%] self-end rounded-[2px] border border-ink/70 px-[0.35em] font-mono text-[0.5em] leading-[1.5] text-ink">
            {tape.runtime}
          </span>
        </span>
      </span>

      {/* Top of the shell (the back and underside are never seen, so they aren't drawn) */}
      <span
        className={`${face} left-0 w-full bg-[#1a1a1a]`}
        style={{
          top: "calc((var(--h) - var(--d)) / 2)",
          height: "var(--d)",
          transform: "rotateX(90deg) translateZ(calc(var(--h) / 2))",
        }}
      />
    </button>
  );
}
