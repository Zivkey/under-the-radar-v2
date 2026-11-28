import Link from "next/link";
import { ChromeMark } from "@/components/chrome-mark";
import { site } from "@/content/site";

/**
 * Footer: the ticket pitch, a solid 3D UTR in the spirit of a studio ident,
 * then one compact row of links.
 */
export function SiteFooter({
  cta = { label: site.ticket.cta, href: "/contact" },
}: {
  /** Where the ticket's button leads; the contact page points it at its own calendar. */
  cta?: { label: string; href: string };
}) {
  return (
    <footer
      data-tone="ink"
      className="relative overflow-hidden bg-ink text-paper"
    >
      {/* Stage: ticket pitch on the left, the UTR block on the right */}
      <div className="relative mx-auto grid max-w-[1680px] items-end gap-12 px-5 pt-[clamp(4rem,9vh,6.5rem)] md:grid-cols-[1fr_1.15fr] md:gap-16 md:px-[5vw]">
        <div className="relative z-10 self-center">
          <p className="text-[clamp(1.6rem,2.9vw,3.4rem)] leading-[1.08] tracking-[-0.03em]">
            {site.ticket.title[0]}
            <br />
            {site.ticket.title[1]}
          </p>
          <p className="mt-4 max-w-[360px] text-[15px] leading-[1.4] text-paper/65">{site.ticket.text}</p>
          <Link
            href={cta.href}
            className="mt-8 inline-block rounded-full bg-paper px-6 py-3 text-[15px] text-ink transition-opacity hover:opacity-85"
          >
            {cta.label}
          </Link>
        </div>

        {/* Sits on the divider below and runs off the right edge, like a set piece on a stage */}
        <div aria-hidden className="relative -mr-[12vw] -mb-[2px] md:-mr-[11vw]">
          <ChromeMark />
        </div>
      </div>

      {/* Links */}
      <div className="relative mx-auto max-w-[1680px] px-5 md:px-[5vw]">
        <div className="flex flex-col gap-10 border-t border-paper/15 py-10 lg:flex-row lg:items-end lg:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8 gap-y-2 text-[clamp(1.1rem,1.4vw,1.45rem)] tracking-[-0.01em]">
              {site.nav.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition-opacity hover:opacity-60">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.08em] text-paper/55 uppercase">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} className="transition-colors hover:text-paper">
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* TODO: connect to a newsletter provider. */}
          <form className="w-full max-w-[420px]">
            <label htmlFor="footer-email" className="block font-mono text-[10px] tracking-[0.08em] text-paper/55 uppercase">
              Subscribe for more UTR.
            </label>
            <div className="mt-3 flex rounded-full border border-paper/25 p-1">
              <input
                id="footer-email"
                name="email"
                type="email"
                required
                placeholder="Email"
                className="min-w-0 flex-1 bg-transparent px-4 text-[14px] placeholder:text-paper/40 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-paper px-5 py-2 text-[13px] text-ink transition-opacity hover:opacity-85"
              >
                Sign up
              </button>
            </div>
          </form>
        </div>

        <div className="flex flex-col gap-2 border-t border-paper/15 py-5 font-mono text-[10px] tracking-[0.06em] text-paper/55 uppercase sm:flex-row sm:justify-between">
          <p>©2026 {site.name}. All rights reserved.</p>
          <p className="flex gap-6">
            <Link href="#" className="hover:text-paper">Terms of use</Link>
            <Link href="#" className="hover:text-paper">Privacy policy</Link>
            <a href={`mailto:${site.email}`} className="hover:text-paper">{site.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

