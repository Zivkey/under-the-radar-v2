import Link from "next/link";
import { HeaderCta } from "@/components/header-cta";
import { HeaderShell } from "@/components/header-shell";
import { Logo } from "@/components/logo";
import { site } from "@/content/site";

/**
 * A24-style header: no bar or panels, just type on top of the page. Menu on
 * the left, the mark in the middle, the call to action on the right. Colours
 * come from HeaderShell, which flips them to suit the background underneath.
 */
export function SiteHeader() {
  return (
    <HeaderShell>
      <div className="flex h-14 items-center justify-between gap-6 px-5 text-(--hdr-fg) transition-colors duration-500 ease-out md:h-[60px] md:px-9 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-[clamp(0.875rem,1.25vw,1.5rem)] text-[12px] tracking-[0.01em] uppercase">
            {/* Contact lives in the call to action on the right. */}
            {site.nav.filter((item) => item.href !== "/contact").map((item, i) => (
              <li key={item.label} data-anim={i + 1}>
                <Link href={item.href} className="pointer-events-auto transition-opacity hover:opacity-55">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/"
          aria-label={`${site.name} home`}
          data-anim="logo"
          className="pointer-events-auto shrink-0 [--logo-h:16px] md:[--logo-h:19px]"
        >
          <Logo className="h-(--logo-h) w-auto" />
        </Link>

        <div data-anim="3" className="flex justify-end">
          <HeaderCta />
        </div>
      </div>
    </HeaderShell>
  );
}
