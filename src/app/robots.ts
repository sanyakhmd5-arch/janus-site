import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/seo";

/* Sitemap reference follows the origin actually serving the site.
 * /admin and the APIs are disallowed — the dashboard is no-index in
 * both robots.txt and the X-Robots-Tag response header (spec §3). */
export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = await getBaseUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin", "/admin/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
