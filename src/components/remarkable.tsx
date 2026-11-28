import Image from "next/image";
import { Indented, Section } from "@/components/section";
import { site } from "@/content/site";

export function Remarkable() {
  const { title, text, clients } = site.remarkable;

  return (
    <Section tone="paper" className="relative z-10 bg-paper py-[clamp(7rem,18vh,12.5rem)] text-ink">
      <Indented>
        <h2 className="max-w-[20em] text-[clamp(1.6rem,2.9vw,3.4rem)] leading-[1.12] tracking-[-0.025em]">
          {title[0]}
          <br />
          {title[1]}
        </h2>
        <p className="mt-6 max-w-[760px] text-[clamp(1rem,1.25vw,1.3rem)] leading-[1.45] text-[#4a4a4b]">
          {text}
        </p>

        <ul className="mt-[clamp(3rem,8vh,5rem)] flex flex-wrap items-center gap-x-[clamp(2.5rem,5vw,5.5rem)] gap-y-8">
          {clients.map((client) => (
            <li key={client.name} className="flex h-14 items-center">
              <Image
                src={client.logo}
                alt={client.name}
                width={client.width}
                height={client.height}
                className="w-auto max-w-full"
                style={{ height: `clamp(${client.size * 0.6}px, ${client.size * 0.06}vw, ${client.size * 0.85}px)` }}
              />
            </li>
          ))}
        </ul>
      </Indented>
    </Section>
  );
}
