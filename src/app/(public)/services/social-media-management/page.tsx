import type { Metadata } from "next";
import "./sm-page.css";
import { getServerLang } from "@/lib/server-lang";
import { SmPage } from "@/components/services/sm-page";
import { SM_PAGE } from "@/data/services/sm-page-data";
import { pageMetadata, getBaseUrl } from "@/lib/seo";

/**
 * /services/social-media-management — approved full redesign (2026-11-26 brief).
 *
 * Metadata: page-specific AR/EN title + description (the brief's suggested
 * meta copy — the approved visible copy lives untouched in sm-page-data.ts),
 * canonical URL, dedicated OG/Twitter card. The root template appends
 * " | JANUS" once — the title here deliberately omits the brand.
 *
 * JSON-LD: Service + BreadcrumbList only. The FAQPage schema is WITHHELD on
 * purpose: the five questions are approved but the answers are BLOCKED
 * pending owner approval (brief §14). Publishing a FAQPage schema without
 * approved answers would ship empty answers into structured data. Add the
 * FAQPage block when the owner approves the answers.
 *
 * NOTE: this route previously rendered the generic shared ServicePage
 * template. That template and the shared service data remain untouched for
 * every other route — this page now owns its own local component, data and
 * styles (strict page isolation, brief §01).
 */

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: SM_PAGE.meta.title.ar,
    descAr: SM_PAGE.meta.description.ar,
    path: "/services/social-media-management",
    pageTitle: lang === "ar" ? SM_PAGE.meta.title.ar : SM_PAGE.meta.title.en,
    pageDescription:
      lang === "ar"
        ? SM_PAGE.meta.description.ar
        : SM_PAGE.meta.description.en,
  });
}

async function smJsonLd() {
  const SITE_URL = await getBaseUrl();
  const url = `${SITE_URL}/services/social-media-management`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Social Media Management",
      alternateName: "إدارة صفحات التواصل الاجتماعي",
      description: SM_PAGE.meta.description.en,
      provider: { "@type": "Organization", name: "JANUS", url: SITE_URL },
      url,
      serviceType: "Social Media Management",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: "Social Media Management", item: url },
      ],
    },
  ];
}

export default async function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(await smJsonLd()) }}
      />
      <SmPage />
    </>
  );
}
