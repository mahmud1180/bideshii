import type { MetadataRoute } from "next";
import { countries } from "@/lib/countries";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const countryPages = countries.map((c) => ({
    url: `${SITE_URL}/country/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...countryPages,
  ];
}
