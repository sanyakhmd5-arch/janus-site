import type { Metadata } from "next";
import "./mp-page.css";
import { getServerLang } from "@/lib/server-lang";
import { MpPage } from "@/components/marketing/mp-page";
import { MP_PAGE } from "@/data/marketing/mp-page-data";
import { pageMetadata, getBaseUrl } from "@/lib/seo";

/**
 * /marketing/media-production — approved full redesign (2026-11-26 brief).
 *
 * Metadata: page-specific AR/EN title + description (page-specific meta
 * copy — the approved visible copy lives untouched in mp-page-data.ts),
 * canonical URL, dedicated OG/Twitter card. The root template appends
 * " | JANUS" once — the title here deliberately omits the brand.
 *
 * JSON-LD: Service + BreadcrumbList only. The FAQPage schema is WITHHELD
 * on purpose: the five questions are approved but the answers are BLOCKED
 * pending owner approval (brief §15). Publishing a FAQPage schema without
 * approved answers would ship empty answers into structured data. Add the
 * FAQPage block when the owner approves the answers.
 */

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getServerLang();
  return pageMetadata({
    titleAr: MP_PAGE.meta.title.ar,
    descAr: MP_PAGE.meta.description.ar,
    path: "/marketing/media-production",
    pageTitle: lang === "ar" ? MP_PAGE.meta.title.ar : MP_PAGE.meta.title.en,
    pageDescription:
      lang === "ar"
        ? MP_PAGE.meta.description.ar
        : MP_PAGE.meta.description.en,
  });
}

async function mpJsonLd() {
  const SITE_URL = await getBaseUrl();
  const url = `${SITE_URL}/marketing/media-production`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Media Production",
      alternateName: "الإنتاج الإعلامي",
      description: MP_PAGE.meta.description.en,
      provider: { "@type": "Organization", name: "JANUS", url: SITE_URL },
      url,
      serviceType: "Media Production",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Marketing", item: `${SITE_URL}/marketing` },
        { "@type": "ListItem", position: 3, name: "Media Production", item: url },
      ],
    },
  ];
}

export default async function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(await mpJsonLd()) }}
      />
      <MpPage />
    </>
  );
}
