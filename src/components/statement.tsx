import { Indented, Section } from "@/components/section";
import { BracketCaption } from "@/components/bracket-caption";
import { site } from "@/content/site";

export function Statement() {
  return (
    <Section
      tone="paper"
      id="about"
      // Pull up over the empty half-screen under the centred hero headline (two
      // lines of the hero's type size), so the statement follows it closely.
      className="relative z-10 mt-[calc((2.04*clamp(2.4rem,9.6vw,12rem)_-_100dvh)/2_+_clamp(2.5rem,6vh,4rem))] bg-paper pt-[clamp(5rem,12vh,8.5rem)] pb-[clamp(6.5rem,16vh,11rem)] text-ink"
    >
      <Indented>
        <p className="max-w-[20em] text-[clamp(1.6rem,2.9vw,3.4rem)] leading-[1.12] tracking-[-0.025em]">
          {site.statement.text}
        </p>
        <BracketCaption
          from={site.statement.from}
          span={site.statement.span}
          to={site.statement.to}
          className="mt-[clamp(3rem,8vh,5rem)]"
        />
      </Indented>
    </Section>
  );
}
