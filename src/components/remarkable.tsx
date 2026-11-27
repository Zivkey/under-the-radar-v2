import Image from "next/image";
import { Section } from "@/components/section";
import { Timeline } from "@/components/timeline";
import { site } from "@/content/site";

export function Remarkable() {
  const { title, text, clients, from, to } = site.remarkable;

  return (
    <Section tone="paper" className="relative z-10 bg-paper py-32 text-ink md:py-44">
      <div className="mx-auto max-w-[1240px] px-5 text-center md:px-10">
        <h2 className="text-[clamp(2.25rem,4.2vw,4.75rem)] leading-[1.05] tracking-[-0.03em]">
          {title[0]}
          <br />
          {title[1]}
        </h2>
        <p className="mx-auto mt-10 max-w-[900px] text-[clamp(1.05rem,1.45vw,1.55rem)] leading-[1.45] text-[#4a4a4b]">
          {text}
        </p>

        <ul className="mt-20 grid grid-cols-3 place-items-center gap-x-6 gap-y-12 lg:grid-cols-6">
          {clients.map((client) => (
            <li key={client.name} className="flex h-16 items-center justify-center">
              <Image
                src={client.logo}
                alt={client.name}
                width={client.width}
                height={client.height}
                className="w-auto max-w-full"
                style={{ height: `clamp(${client.size * 0.65}px, ${client.size * 0.07}vw, ${client.size}px)` }}
              />
            </li>
          ))}
        </ul>

        <Timeline from={from} to={to} className="mt-24 text-left" />
      </div>
    </Section>
  );
}
