import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      alternates: { languages: { uk: siteConfig.url, en: `${siteConfig.url}/en` } },
      images: Array.from({ length: 6 }, (_, index) => `${siteConfig.url}/images/work/work-${index + 1}.jpg`),
    },
    {
      url: `${siteConfig.url}/en`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: .8,
      alternates: { languages: { uk: siteConfig.url, en: `${siteConfig.url}/en` } },
    },
  ];
}
