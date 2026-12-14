import type { Metadata } from "next";
import "./ms-page.css";
import { getServerLang } from "@/lib/server-lang";
import { MsPage } from "@/components/marketing/ms-page";
import { MS_PAGE } from "@/data/marketing/ms-page-data";
import { pageMetadata, getBaseUrl } from "@/lib/seo";

/**
 * /marketing/marketing-strategy — approved full redesign (2026-11-26 brief).
 *
 * Metadata: page-specific AR/EN title + description (page-specific meta
 * copy — the approved visible copy lives untouched in ms-page-data.ts),
 * canonical URL, dedicated OG/Twitter card. The root template appends
 * " | JANUS" once — the title here deliberately omits the brand.
 *
 * JSON-LD: Service + BreadcrumbList only. The FAQPage schema is WITHHELD
 * on purpose: the five questions are approved but the answers are BLOCKED
 * pending owner approval (brief §10). Publishing a FAQPage schema without
 * approved answers would ship empty answers into structured data. Add the
 * FAQPage block when the owner approves the answers.
 */

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: MS_PAGE.meta.title.ar,
    descAr: MS_PAGE.meta.description.ar,
    path: "/marketing/marketing-strategy",
    pageTitle: lang === "ar" ? MS_PAGE.meta.title.ar : MS_PAGE.meta.title.en,
    pageDescription:
      lang === "ar"
        ? MS_PAGE.meta.description.ar
        : MS_PAGE.meta.description.en,
  });
}

async function msJsonLd() {
  const SITE_URL = await getBaseUrl();
  const url = `${SITE_URL}/marketing/marketing-strategy`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Marketing Strategy",
      alternateName: "التسويق الاستراتيجي",
      description: MS_PAGE.meta.description.en,
      provider: { "@type": "Organization", name: "JANUS", url: SITE_URL },
      url,
      serviceType: "Marketing Strategy",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Marketing", item: `${SITE_URL}/marketing` },
        { "@type": "ListItem", position: 3, name: "Marketing Strategy", item: url },
      ],
    },
  ];
}

export default async function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(await msJsonLd()) }}
      />
      <MsPage />
    </>
  );
}
