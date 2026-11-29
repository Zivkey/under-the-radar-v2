import { CurvedReel } from "@/components/curved-reel";
import { Section } from "@/components/section";
import { site } from "@/content/site";

const items = site.latest.map((project) => ({
  src: project.image,
  alt: project.alt,
  title: project.title,
  subtitle: `${project.client} · ${project.year}`,
}));

/** Latest work on a slowly turning curved wall, filling the screen. */
export function LatestWork() {
  return (
    <Section tone="ink" id="latest" className="relative z-10 overflow-hidden bg-ink text-paper">
      <div className="flex min-h-dvh flex-col justify-center py-[clamp(3rem,7vh,5rem)]">
        <p className="text-center text-[15px] text-paper/55 md:text-[17px]">[ Latest ]</p>
        <CurvedReel items={items} className="mt-4" />
      </div>
    </Section>
  );
}
