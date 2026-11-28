import type { Metadata } from "next";
import { Agentation } from "agentation";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { ToneObserver } from "@/components/tone-observer";
import { site } from "@/content/site";
import "./globals.css";

// TeX Gyre Heros: a free Helvetica clone, standing in for Neue Haas Grotesk.
const heros = localFont({
  variable: "--font-heros",
  display: "swap",
  src: [
    { path: "../fonts/heros-regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/heros-italic.woff2", weight: "400", style: "italic" },
    { path: "../fonts/heros-bold.woff2", weight: "700", style: "normal" },
  ],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — Cinema-quality video in four weeks`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${heros.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-dvh font-sans">
        <ToneObserver />
        <SiteHeader />
        {children}
        {/* Dev-only visual feedback toolbar for AI agents (bottom-right). */}
        {process.env.NODE_ENV === "development" && <Agentation appName="Under the Radar" />}
      </body>
    </html>
  );
}
