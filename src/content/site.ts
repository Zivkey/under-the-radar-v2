// Single source for site copy and settings.
// Values marked TODO are placeholders until the real content is ready.

export const site = {
  name: "Under the Radar",
  shortName: "UTR",
  description:
    "Cinema-quality video, produced in four weeks. We're bringing Netflix to YouTube.",

  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Latest", href: "/#latest" },
    { label: "Contact", href: "/contact" },
  ],

  // Top-right call to action in the header.
  cta: { label: "Book a call", href: "/contact" },

  // Cal.com booking link (cal.com/utr/call); NEXT_PUBLIC_CAL_LINK overrides it.
  calLink: process.env.NEXT_PUBLIC_CAL_LINK || "utr/call",
  email: "ilija@undertheradar.agency",

  socials: [
    { label: "YouTube", href: "#" }, // TODO: real profile links
    { label: "X", href: "#" },
    { label: "Instagram", href: "#" },
  ],

  // The footage lands between lineTwoBefore and lineTwoAfter.
  hero: {
    lineOne: "We’re Bringing",
    lineTwoBefore: "Netflix to",
    lineTwoAfter: "YouTube",
    image: "/images/hero.jpg",
    // TODO: set to "/videos/hero.mp4" once the showreel is in public/videos.
    video: undefined as string | undefined,
  },

  statement: {
    text: "At UnderTheRadar, we believe unforgettable video shouldn’t take months. Which is why we produce your video in just four weeks.",
  },

  work: [
    {
      client: "SuperPower",
      title: "Post-production partner",
      year: "2026",
      category: "Health",
      href: "https://www.youtube.com/@superpowerpresents",
      description:
        "Superpower set out to change how people take care of their health, with 100+ biomarkers from a single blood draw and a plan built around the results. Trusted by more than 64,000 members, they brought us in as their post-production partner while the channel grows. Our focus is on films that match the quality of the science behind them. Easy for anyone to follow, impossible to forget.",
      image: "/images/work/superpower/01.webp",
      // Stills that flick through while the project is on screen.
      images: [
        "/images/work/superpower/01.webp",
        "/images/work/superpower/02.webp",
        "/images/work/superpower/03.webp",
        "/images/work/superpower/04.webp",
        "/images/work/superpower/05.webp",
        "/images/work/superpower/06.webp",
      ] as readonly string[],
      thumb: undefined,
    },
    {
      client: "Flow Ninja",
      title: "Their story on YouTube",
      year: "2026",
      category: "Web studio",
      href: "https://www.youtube.com/watch?v=qmybSF8KqBM" as string | undefined,
      description:
        "After a decade of building websites for companies like Upwork and Checkout.com, Flow Ninja sets out to tell its story on YouTube. Together we go through every step, from the strategy behind it to the day it launches.",
      image: "/images/work/flow-ninja.webp",
      images: [] as readonly string[],
      thumb: "/images/work/amazon-thumb.jpg",
    },
    {
      client: "The Stronger Human",
      title: "A movement channel",
      year: "2026",
      category: "Fitness",
      href: "https://www.youtube.com/watch?v=Cl-ZxESkEEA&t=44s" as string | undefined,
      description:
        "The Stronger Human, a movement channel in a crowded fitness world, sets out to stand for something different. We help shape what that is, then take every video through post-production, launch and growth.",
      image: "/images/work/stronger-human.webp",
      images: [] as readonly string[],
      thumb: "/images/work/microsoft-thumb.jpg" as string | undefined,
    },
  ],

  minute: {
    text: "Make ten minutes of someone’s time worth remembering, and they’ll pay you back in ways nothing else can.",
    benefits: [
      "Earn customer trust",
      "Spend less to grow",
      "Stand out from the crowd",
      "Win new markets",
      "Look 10x bigger",
      "Build investor confidence",
    ],
  },

  remarkable: {
    title: ["Remarkable ideas for", "remarkable companies."],
    text: "A creative space for creative people whose quality isn’t driven by luck. It is shaped by working with talent behind Netflix productions and household-name brands producing the best work humanly possible.",
    // SVG logos; width/height are the viewBox, `size` the display height in px (optically balanced).
    // `logo` entries are image files (width/height = intrinsic size, `size` = display height in px,
    // optically balanced); `wordmark` entries are set in type in the named face.
    clients: [
      { name: "SuperPower", logo: "/images/clients/superpower.svg", width: 163, height: 21, size: 24 },
      { name: "Flow Ninja", logo: "/images/clients/flow-ninja.svg", width: 135, height: 22, size: 26 },
      { name: "Consulting.com", wordmark: "Consulting", suffix: ".com", face: "tiempos", size: 32 },
      { name: "The Stronger Human", logo: "/images/clients/the-stronger-human.webp", width: 600, height: 540, size: 68 },
      { name: "Propaganda", wordmark: "Propaganda", face: "forbes", size: 30 },
    ] as readonly ({ name: string; size: number } & (
      | { logo: string; width: number; height: number; wordmark?: undefined }
      | {
          wordmark: string;
          suffix?: string;
          face: "tiempos" | "forbes";
          logo?: undefined;
        }
    ))[],
  },

  ticket: {
    title: ["Your ticket to", "cinema-quality."],
    text: "UnderTheRadar clients earn trust faster, spend less to grow, stand out from the crowd, win new markets and look 10x bigger, all in four weeks.",
    cta: "Book a call",
  },

  contact: {
    title: ["Your ticket to", "cinema-quality"],
    text: "Check availability below",
  },
} as const;
