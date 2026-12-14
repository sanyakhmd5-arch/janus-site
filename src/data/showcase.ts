import type { L } from "@/lib/i18n";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  JANUS — Homepage Services Showcase configuration
 *  Used by <JanusServicesShowcase /> — the full-width visual gallery that
 *  sits directly under the homepage hero.
 *
 *  (Named showcase.ts instead of services.ts because /src/data/services/
 *  already exists as the content directory for the service pages.)
 *
 *  HOW TO EDIT
 *  ───────────
 *  • The array order IS the gallery order — add, remove or reorder entries
 *    and the showcase adapts automatically (snapping, chevrons and swipe
 *    all follow this array).
 *  • `image`   → file inside /public/services/ (already WebP-optimised).
 *                Drop a new "<slug>.webp" there and reference it below.
 *  • `name`    → service name shown on the panel (Arabic + English).
 *                It is the ONLY label on the panel — no numbers, no tags.
 *  • `href`    → destination when the panel is clicked / tapped.
 *  • `accent`  → per-service accent colour. It is used ONLY for subtle
 *                details: the aura behind the artwork, the active glow
 *                and the small dot beside the title. It must never
 *                dominate the visual — the JANUS navy stage stays the
 *                foundation.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface ShowcaseService {
  /** unique id — also the React key */
  slug: string;
  /** image under /public/services/ */
  image: string;
  /** service display name — the single label on the panel */
  name: L<string>;
  /** destination URL — the whole panel links here */
  href: string;
  /** per-service accent colour (glow / details only, never dominant) */
  accent: string;
}

export const SHOWCASE_SERVICES: ShowcaseService[] = [
  {
    slug: "digital-systems",
    image: "/services/digital-systems.webp",
    name: { ar: "تطوير الأنظمة الرقمية", en: "Digital Systems Development" },
    href: "/services/digital-systems",
    accent: "#5FB4C9",
  },
  {
    slug: "graphic-design",
    image: "/services/graphic-design.webp",
    name: { ar: "التصميم الجرافيكي", en: "Graphic Design" },
    href: "/services/graphic-design",
    accent: "#D8836B",
  },
  {
    slug: "mobile-app-development",
    image: "/services/mobile-app-development.webp",
    name: { ar: "تطوير تطبيقات الهاتف", en: "Mobile App Development" },
    href: "/services/mobile-app-development",
    accent: "#8B7BD8",
  },
  {
    slug: "seo",
    image: "/services/seo.webp",
    name: { ar: "تحسين محركات البحث", en: "SEO" },
    href: "/services/seo",
    accent: "#7FB069",
  },
  {
    slug: "web-development",
    image: "/services/web-development.webp",
    name: { ar: "تطوير المواقع", en: "Web Development" },
    href: "/services/web-development",
    accent: "#5E8FE8",
  },
  {
    slug: "social-media-management",
    image: "/services/social-media-management.webp",
    name: { ar: "إدارة المنصات الاجتماعية", en: "Social Media Management" },
    href: "/services/social-media-management",
    accent: "#E0914C",
  },
  {
    slug: "paid-advertising",
    image: "/services/paid-advertising.webp",
    name: { ar: "الحملات الإعلانية المدفوعة", en: "Paid Advertising" },
    href: "/marketing/digital-marketing",
    accent: "#D9A94F",
  },
  {
    slug: "marketing-strategy",
    image: "/services/marketing-strategy.webp",
    name: { ar: "الاستراتيجية التسويقية", en: "Marketing Strategy" },
    href: "/marketing/marketing-strategy",
    accent: "#C98A5E",
  },
  {
    slug: "media-production",
    image: "/services/media-production.webp",
    name: { ar: "الإنتاج الإعلامي", en: "Media Production" },
    href: "/marketing/media-production",
    accent: "#A884C9",
  },
  {
    slug: "digital-marketing",
    image: "/services/digital-marketing.webp",
    name: { ar: "التسويق الرقمي", en: "Digital Marketing" },
    href: "/marketing/digital-marketing",
    accent: "#54B4A0",
  },
];

/** Section copy — kept next to the data so the whole section is editable here. */
export const SHOWCASE_SECTION = {
  kicker: { ar: "خدماتنا", en: "SERVICES" },
  headline: { ar: "نبني. نطوّر. ننمّي.", en: "We build. We develop. We grow." },
  copy: {
    ar: "استكشف قدرات JANUS من خلال حلول رقمية وتسويقية صُممت لتبني حضورك وتدعم نموك.",
    en: "Explore JANUS capabilities through digital and marketing solutions crafted to build your presence and power your growth.",
  },
};
