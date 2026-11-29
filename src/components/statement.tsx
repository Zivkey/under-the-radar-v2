import { Section } from "@/components/section";
import { site } from "@/content/site";

export function Statement() {
  return (
    <Section
      tone="paper"
      id="about"
      // Starts below the hero's last screen, so the finished headline holds the
      // screen on its own and the statement only arrives on further scroll.
      className="relative z-10 bg-paper pt-[clamp(5rem,12vh,8.5rem)] pb-[clamp(11rem,36vh,20rem)] text-ink"
    >
      <div className="mx-auto max-w-[1120px] px-5">
        <p className="mx-auto max-w-[20em] text-center text-[clamp(1.6rem,2.9vw,3.4rem)] leading-[1.12] tracking-[-0.025em] text-balance">
          {site.statement.text}
        </p>
      </div>
    </Section>
  );
}
