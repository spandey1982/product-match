import type { Metadata } from "next";
import { Caveat } from "next/font/google";
import { MotionRoot } from "@/components/mentis-home/MotionRoot";
import { SITE } from "@/lib/mentis-home/content";
import "./mentis-home.css";

// Handwriting accent only. Body copy reuses the root layout's Poppins and
// headlines reuse its Cormorant Garamond (both already loaded site-wide).
const hand = Caveat({ variable: "--mh-hand", subsets: ["latin"], weight: ["600"] });

// Overrides the root layout's fashion-platform title/description/OpenGraph so
// this page carries only its own metadata.
//
// noindex while this lives beside the live fashion-retail homepage at "/":
// the page describes a service that is not yet operating, and indexing it
// under the same domain would contradict the site-wide Organization JSON-LD.
// Remove `robots` (and set a canonical) when this is promoted to the homepage.
export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    title: SITE.title,
    description: SITE.description,
    images: [
      {
        url: "/mentis/og-mentis-home.jpg",
        width: 1200,
        height: 630,
        alt: "Mentis: Your time back. Their time well spent. A child building a robot rover with a guide at home.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/mentis/og-mentis-home.jpg"],
  },
  // Browser-tab icon: the Mentis gear "M" on paper (public/mentis/favicon.svg, cropped from logo.svg).
  icons: { icon: "/mentis/favicon.svg", shortcut: "/mentis/favicon.svg" },
};

export default function MentisHomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionRoot className={`mh ${hand.variable}`}>
      {children}
    </MotionRoot>
  );
}
