import { Indented, Section } from "@/components/section";
import { site } from "@/content/site";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Statement and a quiet grid of benefits. The opening sentence carries the
 * weight and the rest steps back to grey; the list is held to the exact width
 * of the statement so both edges line up.
 */
export function MinuteMatter() {
  const [lead, ...rest] = site.minute.text.split(/(?<=\.)\s+/);

  return (
    <Section tone="mist" id="services" className="relative z-10 bg-mist py-[clamp(5rem,12vh,8.5rem)] text-ink">
      <Indented>
        {/* Sized in the statement's ems so the list below matches its width. */}
        <div className="max-w-[20em] text-[clamp(1.6rem,2.9vw,3.4rem)]">
          <p className="leading-[1.12] tracking-[-0.025em]">
            {lead} <span className="text-ash">{rest.join(" ")}</span>
          </p>

          <ol className="mt-[clamp(3rem,8vh,5rem)] grid gap-x-8 text-base sm:grid-cols-2 lg:grid-cols-3">
            {site.minute.benefits.map((benefit, i) => (
              <li key={benefit} className="flex flex-col gap-3 border-t border-ink/15 pt-4 pb-6 md:pb-8">
                <span className="text-[13px] text-ash">[ {pad(i + 1)} ]</span>
                <span className="text-[clamp(1.05rem,1.3vw,1.35rem)] leading-[1.2] tracking-[-0.01em]">{benefit}</span>
              </li>
            ))}
          </ol>
        </div>
      </Indented>
    </Section>
  );
}
