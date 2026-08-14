import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GoogleAds } from "@/components/google-ads";
import { siteConfig } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "SWEEPER Detail clean — професійний клінінг у Києві",
    template: "%s | SWEEPER Detail clean",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "клінінг Київ",
    "прибирання квартир Київ",
    "генеральне прибирання",
    "прибирання після ремонту",
    "хімчистка меблів",
    "cleaning Kyiv",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "uk_UA",
    alternateLocale: "en_US",
    url: "/",
    siteName: siteConfig.name,
    title: "SWEEPER Detail clean — чистота в деталях",
    description: siteConfig.description,
    images: [{ url: "/opengraph-image.jpg", width: 1536, height: 1024, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SWEEPER Detail clean",
    description: siteConfig.description,
    images: ["/opengraph-image.jpg"],
  },
  alternates: {
    canonical: "/",
    languages: { "uk-UA": "/", "en-US": "/en" },
  },
  category: "cleaning service",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uk">
      <body>{children}<GoogleAds /></body>
    </html>
  );
}
