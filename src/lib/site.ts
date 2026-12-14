/** Centralized site config (Task 47 §3 — recovered 2026-11-23).
 *
 * SITE_URL: `NEXT_PUBLIC_SITE_URL` when configured (production must set the
 * final domain); normalized to no trailing slash. Fallback = the verified
 * production origin (https://janus-xiai.zai-ai.site, live since 2026-12-14)
 * so every generated URL resolves — never a placeholder, never a stale
 * preview domain (round-two §6.10). */
const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (
  envUrl && envUrl.length > 0 ? envUrl : "https://janus-xiai.zai-ai.site"
).replace(/\/+$/, "");

export const SITE = {
  name: "JANUS",
  tagline: { ar: "منظورانِ. اتجاهٌ واحد.", en: "Two perspectives. One direction." },
  url: SITE_URL,
  description: {
    ar: "JANUS شركة عالمية تجمع الاستراتيجية والإبداع والتقنية والتسويق الرقمي — نبني العلامات التجارية والتجارب الرقمية وحلول النمو المصممة لما هو قادم.",
    en: "JANUS is a global creative technology and marketing company. We build brands, digital experiences and growth solutions designed for what comes next.",
  },
} as const;

export type Locale = "ar" | "en";

export const LOCALE_COOKIE = "janus-lang";

export const SERVICE_OPTIONS = [
  "web-development",
  "seo",
  "mobile-app-development",
  "digital-systems",
  "graphic-design",
  "social-media-management",
  "digital-marketing",
  "marketing-strategy",
  "media-production",
  "other",
  /* janus-contact-v2 form categories (2026-12-14): the six-option
     contact select stores these slugs; registered here so
     /api/contact validation and the admin leads module accept them. */
  "web-and-apps",
  "brand-identity",
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];
