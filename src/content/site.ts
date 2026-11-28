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

  // Cal.com booking link, e.g. "undertheradar/intro-call".
  calLink: process.env.NEXT_PUBLIC_CAL_LINK ?? "",
  email: "hello@example.com", // TODO: real contact email

  socials: [
    { label: "Instagram", href: "#" }, // TODO: real profile links
    { label: "YouTube", href: "#" },
    { label: "X", href: "#" },
    { label: "LinkedIn", href: "#" },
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
    from: "Kickoff",
    span: "4 weeks",
    to: "Full brand",
  },

  // TODO: reference projects copied from the mock-up (Koto's work). Replace with UTR projects.
  work: [
    {
      client: "Instagram",
      title: "A new mark with old memories",
      year: "2026",
      category: "Social media",
      description:
        "There are parts of Instagram that will never change. It will always remain a platform for creators to experiment, find, and share their voice. But the Instagram of today has pushed far beyond what it once was. With that growth comes the opportunity to build for the future—and double down on what matters most. The Instagram Design Team came to us to do just that: to reimagine a globally recognized wordmark, bring it in line with an evolving brand system, and ensure it stands the test of time.",
      image: "/images/work/instagram.jpg",
      thumb: "/images/work/instagram-thumb.jpg",
    },
    {
      client: "Amazon",
      title: "Global brand transformation",
      year: "2025",
      category: "Marketplaces",
      description:
        "An 18-month project across 15 markets and more than 50 sub-brands. With Amazon XCM we modernized the brand’s core assets, a warmer smile, a flexible new typeface and a unified palette, so the brand could move at Amazon speed with clarity and consistency, and put design at the heart and the forefront of the company. Our focus was on restoring clarity and confidence. A shared system linking every sub-brand back to the parent. One system, strong enough to carry across 50+ lines of business, flexible enough to stretch across global markets, audiences and teams. The goal was to make Amazon feel unified again, and recapture the magic of finding exactly what you need, exactly when you need it.",
      image: "/images/work/amazon.jpg",
      thumb: "/images/work/amazon-thumb.jpg",
    },
    {
      client: "Microsoft Copilot+PC",
      title: "A new era of PCs",
      year: "2024",
      category: "Tech",
      description:
        "Microsoft’s latest flagship is Copilot+PC, a new class of computers powered by Copilot. Pushing the technology to new heights, they asked us to create a brand identity that signals a new era in personal computing – redefining AI by showing its practical power and everyday impact.",
      image: "/images/work/microsoft.jpg",
      thumb: "/images/work/microsoft-thumb.jpg" as string | undefined,
    },
  ],

  minute: {
    text: "A person giving you ten minutes of their time is saying no to everything else they could be doing. Make the experience worth remembering, and they will pay you back in ways nothing else can.",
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
    title: ["Remarkable ideas for", "remarkable brands."],
    text: "A creative space for creative people whose quality isn’t driven by luck. It is shaped by working with talent behind Netflix productions and household-name brands producing the best work humanly possible.",
    // SVG logos; width/height are the viewBox, `size` the display height in px (optically balanced).
    clients: [
      { name: "Apple", logo: "/images/clients/apple.svg", width: 814, height: 1000, size: 44 },
      { name: "Expo", logo: "/images/clients/expo.svg", width: 71, height: 20, size: 30 },
      { name: "Asana", logo: "/images/clients/asana.svg", width: 1000, height: 198, size: 26 },
      { name: "Peloton", logo: "/images/clients/peloton.svg", width: 841, height: 257, size: 30 },
      { name: "Brooklyn Brewery", logo: "/images/clients/brooklyn-brewery.svg", width: 362, height: 362, size: 64 },
      { name: "Calendly", logo: "/images/clients/calendly.svg", width: 154, height: 32, size: 30 },
    ],
  },

  ticket: {
    title: ["Your ticket to", "cinema-quality."],
    text: "Four weeks from kickoff to a film your audience will actually finish. Book a call and we’ll show you how.",
    cta: "Book a call",
    // On the contact page the button points back up to the calendar instead.
    ctaOnContact: "Pick a time",
  },

  contact: {
    title: ["Your ticket to", "cinema-quality"],
    text: "Pick a time for a 30-minute intro call. We’ll talk about your brand, your audience and what a four-week production looks like for you.",
  },
} as const;
