import Link from "next/link";
import { site } from "@/content/site";

/**
 * Top-right call to action, built like the nav panel beside it (same height,
 * corners and mono caps) but inverted, so it reads as the one thing to press.
 * The fill is frosted like the panels, letting the page show through. On hover
 * the label rolls over and the arrow straightens.
 */
export function HeaderCta() {
  return (
    <Link
      href={site.cta.href}
      className="group pointer-events-auto flex h-12 shrink-0 items-center gap-3 rounded-md bg-(--hdr-fg)/85 px-4 font-mono text-[12px] tracking-[0.04em] text-(--hdr-inv) uppercase backdrop-blur-md transition-colors duration-500 ease-out hover:bg-(--hdr-fg) md:px-5"
    >
      <span className="relative block h-[1.25em] overflow-hidden leading-[1.25em]">
        <span className="block transition-transform duration-500 ease-(--ease-cinema) group-hover:-translate-y-1/2">
          <span className="block">{site.cta.label}</span>
          <span aria-hidden className="block">
            {site.cta.label}
          </span>
        </span>
      </span>

      <svg
        aria-hidden
        viewBox="0 0 12 12"
        className="size-2.5 -rotate-45 transition-transform duration-500 ease-(--ease-cinema) group-hover:rotate-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M1 6h10M6.5 1.5 11 6l-4.5 4.5" />
      </svg>
    </Link>
  );
}
