import { Section } from "@/components/section";
import { site } from "@/content/site";

export function Statement() {
  return (
    <Section
      tone="paper"
      id="about"
      // The hero pulls this section up (negative margin set in Hero) so it slides
      // in right under the headline as the headline rises to the top.
      className="relative z-10 bg-paper pt-[clamp(5rem,12vh,8.5rem)] pb-[clamp(6rem,18vh,11rem)] text-ink"
    >
      <div className="mx-auto max-w-[1120px] px-5">
        <p className="mx-auto max-w-[20em] text-center text-[clamp(1.6rem,2.9vw,3.4rem)] leading-[1.12] tracking-[-0.025em] text-balance">
          {site.statement.text}
        </p>
      </div>
    </Section>
  );
}
