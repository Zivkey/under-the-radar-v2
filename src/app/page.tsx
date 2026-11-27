import { Hero } from "@/components/hero";
import { MinuteMatter } from "@/components/minute-matter";
import { OurWork } from "@/components/our-work";
import { Remarkable } from "@/components/remarkable";
import { SiteFooter } from "@/components/site-footer";
import { Statement } from "@/components/statement";
import { VhsCollection } from "@/components/vhs-collection";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Statement />
        <OurWork />
        <MinuteMatter />
        <VhsCollection />
        <Remarkable />
      </main>
      <SiteFooter />
    </>
  );
}
