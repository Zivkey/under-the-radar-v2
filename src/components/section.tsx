import type { ReactNode } from "react";

type Tone = "paper" | "mist" | "ink";

/** Page section that sets the page tone while in view. */
export function Section({
  tone,
  id,
  className = "",
  children,
}: {
  tone: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} data-tone={tone} className={`scroll-mt-16 ${className}`}>
      {children}
    </section>
  );
}

/** Shared text-section layout: content starts one indent in from the page edge. */
export function Indented({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid w-full max-w-[1680px] px-5 md:grid-cols-[clamp(140px,14vw,220px)_1fr] md:px-[5vw]">
      <div aria-hidden className="hidden md:block" />
      <div className="min-w-0 max-w-[1120px]">{children}</div>
    </div>
  );
}
