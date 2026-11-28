import { CurtainReveal } from "@/components/curtain-reveal";
import { Hero } from "@/components/hero";
import { MinuteMatter } from "@/components/minute-matter";
import { OurWork } from "@/components/our-work";
import { Remarkable } from "@/components/remarkable";
import { SiteFooter } from "@/components/site-footer";
import { Statement } from "@/components/statement";
import { LatestWork } from "@/components/latest-work";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Statement />
        <OurWork />
        {/* The black Latest section slides up over the pinned Services section. */}
        <CurtainReveal under={<MinuteMatter />} underBg="bg-mist" over={<LatestWork />} />
        <Remarkable />
      </main>
      <SiteFooter />
    </>
  );
}
