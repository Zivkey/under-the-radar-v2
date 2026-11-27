import Link from "next/link";
import { site } from "@/content/site";

/** Top-right call to action: book a slot, with current availability underneath. */
export function ReserveButton({ className = "" }: { className?: string }) {
  return (
    <Link
      href={site.reserve.href}
      className={`group flex h-12 items-center gap-2.5 rounded-full py-1 pr-5 pl-1.5 ${className}`}
    >
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-full bg-current/10 transition-colors duration-300 group-hover:bg-current/20"
      >
        <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor">
          <path d="M9.2 1 3 9.2h4.3L6.4 15l6.6-8.4H8.6L9.2 1Z" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[15px]">{site.reserve.label}</span>
        <span className="hidden text-[11px] opacity-60 sm:block">{site.reserve.note}</span>
      </span>
    </Link>
  );
}
