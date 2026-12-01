import { Indented, Section } from "@/components/section";
import { site } from "@/content/site";

const pad = (n: number) => String(n).padStart(2, "0");

/** Statement and a quiet two-column list of benefits. */
export function MinuteMatter() {
  return (
    <Section tone="mist" id="services" className="relative z-10 bg-mist py-[clamp(5rem,12vh,8.5rem)] text-ink">
      <Indented>
        <p className="max-w-[20em] text-[clamp(1.6rem,2.9vw,3.4rem)] leading-[1.12] tracking-[-0.025em] text-balance">
          {site.minute.text}
        </p>

        <ol className="mt-[clamp(3rem,8vh,5rem)] grid gap-x-8 sm:grid-cols-2">
          {site.minute.benefits.map((benefit, i) => (
            <li key={benefit} className="flex items-baseline gap-4 border-t border-line py-4 md:py-5">
              <span className="text-[13px] text-ash">{pad(i + 1)}</span>
              <span className="text-[clamp(1.05rem,1.3vw,1.35rem)]">{benefit}</span>
            </li>
          ))}
        </ol>
      </Indented>
    </Section>
  );
}
