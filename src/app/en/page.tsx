import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";

export const metadata: Metadata = {
  title: "Professional cleaning in Kyiv",
  description: "Professional home, office and post-renovation cleaning in Kyiv and the Kyiv region. Upholstery cleaning and additional services.",
  alternates: {
    canonical: "/en",
    languages: { "uk-UA": "/", "en-US": "/en" },
  },
  openGraph: { locale: "en_US", url: "/en" },
};

export default function EnglishHomePage() {
  return <div lang="en"><LandingPage locale="en" /></div>;
}
