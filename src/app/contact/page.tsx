import type { Metadata } from "next";
import { CalEmbed } from "@/components/cal-embed";
import { Section } from "@/components/section";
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
            <h1 className="max-w-[20em] text-[clamp(2.25rem,4.2vw,4.75rem)] leading-[1] font-bold tracking-[-0.035em] text-balance text-ink">
              {site.contact.title[0]} {site.contact.title[1]}
            </h1>
            <p className="mt-5 max-w-[640px] text-[clamp(1.15rem,1.45vw,1.6rem)] leading-[1.35] tracking-[-0.01em] text-balance text-ink">
              {site.contact.text}
            </p>
          </div>

          {/* Centred on the page like the heading; cal.com pads the top of its frame, so pull it up a touch. */}
          <div id="book" className="mx-auto mt-2 max-w-[1120px] scroll-mt-24 px-5 md:-mt-3">
            {/* cal.com draws the calendar at a fixed size inside its frame; zoom shrinks it as a whole. */}
            <div className="md:[zoom:0.9]">
              <CalEmbed calLink={site.calLink} />
            </div>
          </div>
        </Section>
      </main>
      <SiteFooter cta={{ label: site.ticket.cta, href: "#book" }} />
    </>
  );
}
