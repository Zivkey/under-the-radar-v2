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
        <Section tone="paper" className="px-5 pt-40 pb-32 md:px-10 md:pt-48">
          <div className="mx-auto max-w-[1100px]">
            <h1 className="mx-auto max-w-[900px] text-center text-[clamp(2.75rem,7vw,7rem)] leading-[0.98] tracking-[-0.045em] text-balance">
              {site.contact.title[0]} <span className="whitespace-nowrap">{site.contact.title[1]}</span>
            </h1>
            <p className="mx-auto mt-8 max-w-[560px] text-center text-[clamp(1.05rem,1.4vw,1.3rem)] leading-[1.45] text-ash">
              {site.contact.text}
            </p>

            <div className="mt-16 overflow-hidden rounded-md border border-line bg-white md:mt-20">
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
          </div>
        </Section>
      </main>
      <SiteFooter showTicket={false} />
    </>
  );
}
