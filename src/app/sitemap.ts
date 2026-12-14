import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/seo";

/* Sitemap URLs must match the origin actually serving the site (unified
   audit §4.2): NEXT_PUBLIC_SITE_URL when the verified production domain
   is configured, otherwise the current request origin — never a stale
   or invented domain. */
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await getBaseUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about/story`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/about/mission`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/about/goals`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/services/web-development`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/seo`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/mobile-app-development`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/digital-systems`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/graphic-design`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/services/social-media-management`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/marketing`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/marketing/digital-marketing`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/marketing/marketing-strategy`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/marketing/media-production`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/packages`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  return staticRoutes;
}
