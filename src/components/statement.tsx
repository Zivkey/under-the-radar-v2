import { Section } from "@/components/section";
import { Timeline } from "@/components/timeline";
import { site } from "@/content/site";

export function Statement() {
  return (
    <Section
      tone="paper"
      id="about"
      className="relative z-10 flex min-h-dvh flex-col justify-center bg-paper py-28 text-ink"
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 md:px-[5vw]">
        <p className="max-w-[16.5em] text-[clamp(2rem,4.4vw,5.25rem)] leading-[1.1] tracking-[-0.025em]">
          {site.statement.text}
        </p>
        <Timeline
          from={site.statement.from}
          to={site.statement.to}
          className="mt-[clamp(5rem,14vh,10rem)] md:mr-[4vw]"
        />
      </div>
    </Section>
  );
}
