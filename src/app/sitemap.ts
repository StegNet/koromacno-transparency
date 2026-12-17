import type { MetadataRoute } from "next";

import { legalNav, site } from "@/config/site";
import { bodies } from "@/content/bodies";
import { documents } from "@/content/documents";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.updated);
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly") => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1),
    page("/zahtjevi", 0.9),
    page("/dokumenti", 0.9),
    ...bodies.map((b) => page(`/zahtjevi/${b.id}`, 0.8)),
    ...documents.map((d) => page(`/dokumenti/${d.slug}`, 0.7, "monthly")),
    page("/o-projektu", 0.5, "monthly"),
    ...legalNav.map((l) => page(l.href, 0.3, "yearly")),
  ];
}
