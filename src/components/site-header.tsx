import Link from "next/link";
import { HeaderShell } from "@/components/header-shell";
import { Logo } from "@/components/logo";
import { ReserveButton } from "@/components/reserve-button";
import { site } from "@/content/site";

/** Shared look of the floating header panels; colours come from HeaderShell. */
const headerPanel =
  "pointer-events-auto bg-(--hdr-bg) text-(--hdr-fg) backdrop-blur-md transition-colors duration-500 ease-out";

export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="flex items-start justify-between gap-6 p-2.5 md:p-3">
        <div className={`flex h-12 items-center gap-10 rounded-md pr-6 pl-4 ${headerPanel}`}>
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <Logo className="h-[18px] w-auto md:h-5" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-[clamp(1.25rem,2.4vw,2.75rem)] font-mono text-[12px] tracking-[0.04em] uppercase">
              {site.nav.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="opacity-70 transition-opacity hover:opacity-100">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ReserveButton className={headerPanel} />
      </div>
    </HeaderShell>
  );
}
