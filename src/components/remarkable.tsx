import Image from "next/image";
import { Newsreader, Playfair_Display } from "next/font/google";
import { Indented, Section } from "@/components/section";
import { site } from "@/content/site";

// Faces for clients set in type (free stand-ins for their own faces).
const forbesLike = Playfair_Display({ subsets: ["latin"], weight: "900" }); // Forbes wordmark
const tiemposLike = Newsreader({ subsets: ["latin"], weight: "400" }); // Consulting.com (Tiempos Headline)

const faces = {
  forbes: `${forbesLike.className} tracking-[-0.01em]`,
  tiempos: `${tiemposLike.className} tracking-[-0.02em]`,
} as const;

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

        {/* Logo ticker like primary.studio: an endless slow scroll, faded at both edges,
            in a window about four logos wide. */}
        <div className="mt-[clamp(3rem,8vh,5rem)] max-w-[min(880px,58vw)] overflow-hidden opacity-85 max-md:max-w-none [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <ul className="flex w-max animate-[marquee_40s_linear_infinite] motion-reduce:animate-none">
            {[0, 1, 2, 3].map((copy) =>
              clients.map((client) => (
                <li
                  key={`${copy}-${client.name}`}
                  aria-hidden={copy > 0 || undefined}
                  className="flex h-14 shrink-0 items-center pr-[clamp(3.5rem,5vw,6rem)]"
                >
                  {client.logo !== undefined ? (
                    <Image
                      src={client.logo}
                      alt={copy > 0 ? "" : client.name}
                      width={client.width}
                      height={client.height}
                      className="w-auto max-w-none"
                      style={{ height: `clamp(${client.size * 0.6}px, ${client.size * 0.06}vw, ${client.size * 0.85}px)` }}
                    />
                  ) : (
                    <span
                      className={`${faces[client.face]} leading-none whitespace-nowrap`}
                      style={{ fontSize: `clamp(${client.size * 0.6}px, ${client.size * 0.06}vw, ${client.size * 0.85}px)` }}
                    >
                      {client.wordmark}
                      {client.suffix ? <span className="text-[0.55em]">{client.suffix}</span> : null}
                    </span>
                  )}
                </li>
              )),
            )}
          </ul>
        </div>
      </Indented>
    </Section>
  );
}
