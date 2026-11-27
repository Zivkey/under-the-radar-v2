import Link from "next/link";
import { Logo } from "@/components/logo";
import { site } from "@/content/site";

/** A24-style footer: link columns, newsletter, ticket pitch and a giant chrome UTR. */
export function SiteFooter({ showTicket = true }: { showTicket?: boolean }) {
  const year = 2026;

  return (
    <footer data-tone="ink" className="relative overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10 md:pt-16">
        <div className="grid grid-cols-2 gap-y-12 border-b border-paper/60 pb-5 md:grid-cols-[1fr_1fr_2fr_1.9fr]">
          <FooterLinks items={site.nav.slice(0, 4)} />
          <FooterLinks items={site.nav.slice(4)} />
          <div className="hidden md:block md:border-l md:border-paper/15" />

          <div className="col-span-2 md:col-span-1 md:border-l md:border-paper/15 md:pl-6">
            <FooterLinks items={site.socials} />

          {/* TODO: connect to a newsletter provider. */}
          <form className="mt-12">
            <label
              htmlFor="footer-email"
              className="block font-mono text-[10px] tracking-[0.08em] uppercase"
            >
              Subscribe for more UTR.
            </label>
            <div className="mt-3 flex border border-paper/60">
              <input
                id="footer-email"
                name="email"
                type="email"
                required
                placeholder="Email"
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-[14px] placeholder:text-paper/50 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-paper px-4 text-[13px] text-ink uppercase transition-opacity hover:opacity-85"
              >
                Sign up
              </button>
            </div>
          </form>
          </div>
        </div>

        <div className="relative grid min-h-[420px] items-end gap-12 py-14 md:min-h-[560px] md:grid-cols-[minmax(320px,1fr)_2fr]">
          {showTicket ? (
            <div className="relative z-10">
              <p className="text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1] tracking-[-0.04em]">
                {site.ticket.title[0]}
                <br />
                {site.ticket.title[1]}
              </p>
              <p className="mt-4 max-w-[300px] text-[14px] leading-[1.35] text-paper/70">
                {site.ticket.text}
              </p>
              <Link
                href="/contact"
                className="mt-8 inline-block bg-paper px-6 py-4 text-[clamp(1.1rem,1.4vw,1.4rem)] tracking-[-0.02em] text-ink uppercase transition-opacity hover:opacity-85"
              >
                {site.ticket.cta}
              </Link>
            </div>
          ) : (
            <div />
          )}

          <ChromeMark />
        </div>

        <div className="grid gap-4 border-t border-paper/25 py-5 font-mono text-[10px] leading-[1.4] tracking-[0.06em] uppercase sm:grid-cols-3">
          <p>
            ©{year} {site.name}
            <br />
            All rights reserved.
          </p>
          <p>
            <Link href="#">Terms of use</Link>
            <br />
            <Link href="#">Privacy policy</Link>
          </p>
          <p className="sm:text-right">
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ items }: { items: readonly { label: string; href: string }[] }) {
  return (
    <ul className="text-[clamp(1.4rem,1.5vw,1.75rem)] leading-[1.2] tracking-[-0.02em]">
      {items.map((item) => (
        <li key={item.label}>
          <Link href={item.href} className="transition-opacity hover:opacity-60">
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Giant UTR in brushed chrome — our answer to A24's AAA24 letters. */
function ChromeMark() {
  return (
    <div aria-hidden className="relative self-end">
      <svg className="absolute size-0">
        <defs>
          <linearGradient id="utr-chrome" x1="0" y1="0" x2="0.35" y2="1">
            <stop offset="0" stopColor="#f6f6f4" />
            <stop offset="0.38" stopColor="#b4b4b1" />
            <stop offset="0.5" stopColor="#585855" />
            <stop offset="0.6" stopColor="#dededb" />
            <stop offset="1" stopColor="#80807d" />
          </linearGradient>
        </defs>
      </svg>
      <Logo
        title=""
        fill="url(#utr-chrome)"
        className="w-full drop-shadow-[0_30px_60px_rgb(0_0_0/0.6)]"
      />
    </div>
  );
}
