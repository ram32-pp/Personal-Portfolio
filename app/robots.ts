import type { MetadataRoute } from "next";
import { SITE_PROFILE } from "@/data/profile";
import { getCanonicalSiteUrl } from "@/lib/schema";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getCanonicalSiteUrl(SITE_PROFILE.domain);
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/api/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
