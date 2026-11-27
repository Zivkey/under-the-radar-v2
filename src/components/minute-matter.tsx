import { Section } from "@/components/section";
import { site } from "@/content/site";

export function MinuteMatter() {
  return (
    <Section tone="mist" id="services" className="relative z-10 bg-mist py-32 text-ink md:py-44">
      <div className="mx-auto w-full max-w-[1680px] px-5 md:px-[5vw]">
        <div className="md:mr-[6vw]">
          <p className="max-w-[24em] text-[clamp(1.75rem,3.5vw,4.25rem)] leading-[1.12] tracking-[-0.025em]">
            {site.minute.text}
          </p>

          {/* Their attention on one side, you on the other. */}
          <div aria-hidden className="mt-16 text-[13px] uppercase md:mt-20 md:text-[15px]">
            <span className="inline-block bg-lime px-6 pt-3 pb-2">Them</span>
            <div className="flex h-11 items-center justify-end bg-lime px-3">You</div>
          </div>

          <ul className="mt-20 grid gap-x-6 sm:grid-cols-2 md:mt-24">
            {site.minute.benefits.map((benefit) => (
              <li
                key={benefit}
                className="border-b border-[#888889] py-6 text-[clamp(1.05rem,1.45vw,1.55rem)] first:border-t sm:nth-2:border-t"
              >
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
