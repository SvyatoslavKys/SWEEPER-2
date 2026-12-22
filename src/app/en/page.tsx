import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { siteConfig } from "@/lib/site";

const title = "Professional cleaning in Kyiv";
const description = "Professional home, office and post-renovation cleaning in Kyiv and the Kyiv region. Upholstery cleaning and additional services.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/en",
    languages: { "uk-UA": "/", "en-US": "/en" },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "uk_UA",
    url: "/en",
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.name}`,
    description,
    images: [{ url: "/opengraph-image.jpg", width: 1536, height: 1024, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.name}`,
    description,
    images: ["/opengraph-image.jpg"],
  },
};

export default function EnglishHomePage() {
  return <div lang="en"><LandingPage locale="en" /></div>;
}
