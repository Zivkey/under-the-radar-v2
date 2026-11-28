import type { Metadata } from "next";
import { CalEmbed } from "@/components/cal-embed";
import { Indented, Section } from "@/components/section";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: site.contact.text,
};

export default function ContactPage() {
  return (
    <>
      <main>
        <Section tone="paper" className="bg-paper pt-40 pb-32 md:pt-48">
          <div className="mx-auto flex max-w-[1120px] flex-col items-center px-5 text-center">
            <h1 className="max-w-[20em] text-[clamp(2rem,3.6vw,4.25rem)] leading-[1.05] tracking-[-0.03em] text-balance">
              {site.contact.title[0]} {site.contact.title[1]}
            </h1>
            <p className="mt-6 max-w-[560px] text-[clamp(1rem,1.25vw,1.3rem)] leading-[1.45] text-balance text-ash">
              {site.contact.text}
            </p>
          </div>

          <Indented>

            <div
              id="book"
              className="mt-16 scroll-mt-24 overflow-hidden rounded-md border border-line bg-white md:mt-20"
            >
              <CalEmbed calLink={site.calLink} />
            </div>

            <div className="mt-4 flex items-center justify-between gap-6 border-b border-line py-6">
              <p className="text-[clamp(1.2rem,1.6vw,1.5rem)] tracking-[-0.02em]">Prefer email?</p>
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-3 text-[15px]"
              >
                {site.email}
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </Indented>
        </Section>
      </main>
      <SiteFooter cta={{ label: site.ticket.ctaOnContact, href: "#book" }} />
    </>
  );
}
