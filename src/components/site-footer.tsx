import Link from "next/link";
import { ChromeMark } from "@/components/chrome-mark";
import { site } from "@/content/site";

const pageLinks = site.nav.filter((item) => item.href !== "/contact");

// Same column rhythm as A24: two narrow columns, then two wide ones.
const columns = "grid grid-cols-2 gap-x-6 md:grid-cols-[1fr_1fr_2fr_2fr] md:gap-x-0";
// A24: links simply turn warm grey on hover.
const linkHover = "hover:text-stone";
// Content sits in a centred 1400px column like A24's (gutter = max(1.25rem, (100vw - 1400px) / 2)).

/**
 * A24-style footer: link columns and the newsletter box up top, then the
 * ticket pitch beside the chrome UTR standing on the bottom rule, then a row
 * of small print in the same columns.
 */
export function SiteFooter({
  cta = { label: site.ticket.cta, href: "/contact" },
}: {
  /** Where the ticket's button leads; the contact page points it at its own calendar. */
  cta?: { label: string; href: string };
}) {
  return (
    <footer data-tone="ink" className="relative overflow-hidden bg-ink text-paper">
      {/* Links */}
      <div className="px-[max(1.25rem,calc((100vw-1400px)/2))]">
        <div className={`${columns} gap-y-10 border-b border-paper/25 pt-10 pb-6 md:pt-12`}>
          <nav aria-label="Footer" className="col-span-2 md:col-span-3">
            <ul className="text-[clamp(1.4rem,1.7vw,2rem)] leading-[1.02] tracking-[-0.01em]">
              {pageLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={linkHover}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-2 md:col-span-1 md:border-l md:border-paper/15 md:pl-[1.8vw]">
            <ul className="text-[clamp(1.4rem,1.7vw,2rem)] leading-[1.02] tracking-[-0.01em]">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer" className={linkHover}>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* TODO: connect to a newsletter provider. */}
            <form className="mt-14">
              <label htmlFor="footer-email" className="block font-mono text-[11px] tracking-[0.04em] uppercase">
                Subscribe for more UTR.
              </label>
              <div className="mt-3 flex h-[clamp(2.75rem,3.2vw,3.25rem)] border border-paper/40 transition-colors focus-within:border-paper">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Email"
                  className="min-w-0 flex-1 bg-transparent px-3 text-[16px] placeholder:text-paper/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="border-l border-paper bg-paper px-3 text-[15px] tracking-[-0.01em] text-ink uppercase hover:bg-ink hover:text-paper"
                >
                  Sign up
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Stage: ticket pitch on the left, the chrome UTR standing on the rule and running off the right edge */}
      <div className="grid items-end gap-10 pt-10 pl-[max(1.25rem,calc((100vw-1400px)/2))] md:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] md:gap-0">
        <div className="relative z-10 pr-5 pb-10 md:pr-0 md:pb-[clamp(2rem,3vw,3.25rem)]">
          <p className="text-[clamp(2rem,2.75vw,3.25rem)] leading-[0.98] tracking-[-0.04em]">
            {site.ticket.title[0]}
            <br />
            {site.ticket.title[1]}
          </p>
          <p className="mt-4 max-w-[220px] text-[14px] leading-[1.12] text-paper/65">{site.ticket.text}</p>
          <Link
            href={cta.href}
            className="mt-6 inline-flex h-[clamp(3.25rem,3.5vw,3.75rem)] items-center border border-paper bg-paper px-[clamp(1.25rem,1.5vw,1.75rem)] text-[clamp(1.15rem,1.45vw,1.6rem)] tracking-[-0.03em] text-ink uppercase hover:bg-ink hover:text-paper"
          >
            {cta.label}
          </Link>
        </div>

        <div aria-hidden className="-mr-[8vw] -mb-px">
          <ChromeMark />
        </div>
      </div>

      {/* Small print, on a rule that runs off the right edge like A24's */}
      <div className="px-[max(1.25rem,calc((100vw-1400px)/2))]">
        <div className={`${columns} gap-y-3 border-t border-paper/40 py-5 font-mono text-[11px] leading-[1.25] tracking-[0.04em] uppercase`}>
          <p>
            ©2026 {site.name}
            <br />
            All rights reserved.
          </p>
          <p className="flex flex-col">
            <Link href="#" className={linkHover}>
              Terms of use
            </Link>
            <Link href="#" className={linkHover}>
              Privacy policy
            </Link>
          </p>
          <p className="col-span-2 md:col-span-1 md:col-start-4 md:pl-[1.8vw]">
            <a href={`mailto:${site.email}`} className={linkHover}>
              {site.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
