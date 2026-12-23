import type { MetadataRoute } from "next";
import { localServiceAreas } from "@/lib/local-service-areas";
import { absoluteUrl } from "@/lib/site-metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl(),
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: absoluteUrl("/host-partner"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/website-design"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: absoluteUrl("/local-advertising"),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const localPages: MetadataRoute.Sitemap = localServiceAreas.map((area) => ({
    url: absoluteUrl(`/local-advertising/${area.slug}`),
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticPages, ...localPages];
}
