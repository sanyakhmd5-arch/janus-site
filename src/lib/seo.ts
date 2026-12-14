import type { Metadata } from "next";
import { headers } from "next/headers";

/* ============================================================
   JANUS — centralized SEO metadata (unified audit §4 / Priority 1-B).

   Rules implemented here:
   · og:title / og:description / twitter:* are ARABIC on every page,
     using each page's current approved title/description.
   · og:locale = ar_AR, og:locale:alternate = en_US (the site serves
     a real English version of every route via the language switch).
   · og:type = website, og:site_name = JANUS,
     twitter:card = summary_large_image.
   · og:image is versioned (?v=2) so Telegram/WhatsApp/WhatsApp caches
     refresh once the new artwork is deployed.
   · Base URL: NEXT_PUBLIC_SITE_URL when the owner sets the verified
     production domain; otherwise the CURRENT serving origin is
     resolved from request headers — never the stale preview domain,
     and never an invented production domain (audit §4.2).
   ============================================================ */

const OG_IMAGE_DEFAULT = "/og.png?v=2";

/** Resolve the public base URL for the current request.
 *
 * 1. NEXT_PUBLIC_SITE_URL (owner-verified production domain — the
 *    single source of truth once provided at deploy time).
 * 2. The request's own host + protocol (x-forwarded-host / host) —
 *    so og:url / og:image / canonical always match the origin that
 *    actually serves the page, on every deployment target.
 *    Known production hosts are forced to https: the ZCode edge
 *    proxy terminates TLS upstream and forwards x-forwarded-proto
 *    as http, which would otherwise leak http:// URLs into the
 *    sitemap, robots, canonical and JSON-LD (round-two §6.10).
 * 3. Last-resort https fallback.
 */
const HTTPS_HOSTS = ["janus-xiai.zai-ai.site"];

export async function getBaseUrl(): Promise<string> {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (envUrl && envUrl.length > 0) {
    return envUrl.replace(/\/+$/, "");
  }
  try {
    const h = await headers();
    const host =
      h.get("x-forwarded-host")?.split(",")[0]?.trim() ||
      h.get("host")?.trim();
    if (host) {
      const isLocal = host.startsWith("localhost") || host.startsWith("127.");
      const forcedHttps = HTTPS_HOSTS.some(
        (d) => host === d || host.endsWith("." + d),
      );
      const proto = forcedHttps
        ? "https"
        : h.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
          (isLocal ? "http" : "https");
      return `${proto}://${host}`;
    }
  } catch {
    /* headers() unavailable (e.g. build-time static generation) */
  }
  /* No verified production domain configured and no request host —
     return an empty base so URLs stay relative rather than pointing
     at a wrong or invented domain (audit §4.2: never guess). */
  return "";
}

export interface PageMetaInput {
  /** Arabic page title (approved wording — used for og/twitter). */
  titleAr: string;
  /** Arabic page description (approved wording — used for og/twitter). */
  descAr: string;
  /** Canonical path of the page, e.g. "/services/seo". */
  path: string;
  /** Optional dedicated OG image path (defaults to the versioned /og.png). */
  image?: string;
  /** Arabic alt text for the OG image. */
  imageAlt?: string;
  /** Optional already-resolved browser-tab title (language-aware,
      possibly an absolute title object). */
  pageTitle?: string | { absolute: string };
  /** Optional already-resolved browser-tab description (language-aware). */
  pageDescription?: string;
}

/** Build the standard Arabic OG/Twitter metadata for a public page.
 *
 * og:title / og:description / twitter:* are always the approved ARABIC
 * wording (audit §4.3); the browser-tab <title>/<meta description> can
 * stay language-aware via pageTitle/pageDescription. */
export async function pageMetadata({
  titleAr,
  descAr,
  path,
  image = OG_IMAGE_DEFAULT,
  imageAlt,
  pageTitle,
  pageDescription,
}: PageMetaInput): Promise<Metadata> {
  const base = await getBaseUrl();
  const url = `${base}${path}`;
  const alt = imageAlt ?? `${titleAr} — JANUS`;
  return {
    title: pageTitle ?? titleAr,
    description: pageDescription ?? descAr,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "JANUS",
      locale: "ar_AR",
      alternateLocale: ["en_US"],
      url,
      title: titleAr,
      description: descAr,
      images: [{ url: image, width: 1200, height: 630, alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: titleAr,
      description: descAr,
      images: [image],
    },
  };
}
