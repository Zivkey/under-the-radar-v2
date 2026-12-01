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
  email: "hello@example.com", // TODO: real contact email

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

  // "Latest" carousel. TODO: real projects and stills.
  latest: [
    { title: "Brand Film", client: "Apple", year: "2026", length: "2:40", image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1000&h=620&fit=crop&q=70&auto=format", alt: "Photographer on a cliff above a sea of clouds" },
    { title: "Launch Day", client: "Peloton", year: "2026", length: "1:30", image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1000&h=620&fit=crop&q=70&auto=format", alt: "Clapperboard held up against an open sky" },
    { title: "Founder Story", client: "Calendly", year: "2025", length: "6:12", image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1000&h=620&fit=crop&q=70&auto=format", alt: "Projector throwing a beam of light through haze" },
    { title: "Product Demo", client: "Asana", year: "2025", length: "0:45", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1000&h=620&fit=crop&q=70&auto=format", alt: "Cinema entrance lit in red neon at night" },
    { title: "Docu Ep. 01", client: "Expo", year: "2025", length: "12:08", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1000&h=620&fit=crop&q=70&auto=format", alt: "Audience watching a film in a dark theatre" },
    { title: "Showreel", client: "Under the Radar", year: "2026", length: "1:58", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1000&h=620&fit=crop&q=70&auto=format", alt: "Vintage film reels and projector equipment" },
    { title: "Season Opener", client: "Brooklyn Brewery", year: "2025", length: "3:20", image: "/images/hero.jpg", alt: "Skier carving down a bright snowy slope" },
    { title: "Rebrand Film", client: "Instagram", year: "2024", length: "2:05", image: "/images/work/instagram.jpg", alt: "Instagram wordmark over a snowboarder on a slope" },
  ],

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
