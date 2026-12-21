import type { MetadataRoute } from "next";
import { localServiceAreas } from "@/lib/local-service-areas";

const SITE_URL = "https://granvilledigital-cyan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/host-partner`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/website-design`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/local-advertising`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const localPages: MetadataRoute.Sitemap = localServiceAreas.map((area) => ({
    url: `${SITE_URL}/local-advertising/${area.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticPages, ...localPages];
}
