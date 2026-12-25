import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";
import { SITE_PROFILE } from "@/data/profile";
import { getCanonicalSiteUrl } from "@/lib/schema";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getCanonicalSiteUrl(SITE_PROFILE.domain);
  const now = new Date();

  const dossierEntries: MetadataRoute.Sitemap = PROJECTS.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: project.featuredTier === "flagship" ? 0.9 : 0.75,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...dossierEntries,
  ];
}
