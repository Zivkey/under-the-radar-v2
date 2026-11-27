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
