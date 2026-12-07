import type { MetadataRoute } from "next";
import { projects, site } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    { url: `${site.url}/servicios`, lastModified: now, priority: 0.9 },
    { url: `${site.url}/projects`, lastModified: now, priority: 0.8 },
    { url: `${site.url}/cv`, lastModified: now, priority: 0.8 },
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
